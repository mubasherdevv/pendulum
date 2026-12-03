"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEMOS } from "@/data/demos";

/* ---------- a small Three.js tile, spinning in the How-it-works section ---------- */
function ThreeTile() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff6a2b, 1.4);
    rim.position.set(-4, -2, -3);
    scene.add(rim);

    const shape = new THREE.Shape(), h = 0.5, r = 0.24;
    shape.moveTo(-h + r, -h); shape.lineTo(h - r, -h); shape.quadraticCurveTo(h, -h, h, -h + r);
    shape.lineTo(h, h - r); shape.quadraticCurveTo(h, h, h - r, h); shape.lineTo(-h + r, h);
    shape.quadraticCurveTo(-h, h, -h, h - r); shape.lineTo(-h, -h + r); shape.quadraticCurveTo(-h, -h, -h + r, -h);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 6, curveSegments: 24 });
    geo.translate(0, 0, -0.08);
    const tile = new THREE.Group();
    tile.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xff6a2b, roughness: 0.25, metalness: 0.15 })));
    const loop = new THREE.Mesh(
      new THREE.TorusGeometry(0.07, 0.022, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0x2a0c03, roughness: 0.3, metalness: 0.6 }),
    );
    loop.position.set(0, 0.6, 0);
    tile.add(loop);
    scene.add(tile);

    let mx = 0, my = 0;
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      mx = ((e.clientX - b.left) / b.width - 0.5) * 0.9;
      my = ((e.clientY - b.top) / b.height - 0.5) * 0.9;
    };
    canvas.addEventListener("pointermove", onMove);
    const size = () => {
      const w = canvas.clientWidth, hgt = canvas.clientHeight;
      renderer.setSize(w, hgt, false);
      camera.aspect = w / Math.max(1, hgt);
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    let raf = 0, alive = true;
    const t0 = performance.now();
    const frame = () => {
      if (!alive) return;
      const t = (performance.now() - t0) / 1000;
      tile.rotation.y = t * 0.45 + mx;
      tile.rotation.x = 0.25 + my * 0.6 + Math.sin(t * 0.6) * 0.08;
      tile.position.y = Math.sin(t * 0.9) * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      geo.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="three-tile" aria-hidden="true" />;
}

const FEATURES = [
  { title: "Questions that link", body: "Every question can point somewhere different — a service page, a product, a booking form. The headline is a link to whatever is showing.", bg: "#ffe9d6" },
  { title: "One file to change", body: "Words, links, colours and font all live in src/data/site.ts. Change them there and the whole page follows — hero, header and sections.", bg: "#e6f4d7" },
  { title: "Grab it. Throw it.", body: "The tile is draggable. Flick it and it swings from there on a soft spring, then settles back into its steady 3.4-second rhythm.", bg: "#dbe7ff" },
  { title: "Eight ready looks", body: "Agency, coffee, fashion, gifts, fitness, bakery, software and pets — each with its own colours, words and font. Copy one into site.ts and go.", bg: "#ffe3ef" },
  { title: "Real heading, real SEO", body: "The questions and the answer are a real <h1> in the markup, so search engines and screen readers get the words even before the 3D loads.", bg: "#fff3bf" },
  { title: "Still reads without WebGL", body: "No WebGL, no problem: the answer simply shows. The hero never leaves a visitor staring at a blank screen.", bg: "#e3f6f5" },
];

const FORMATS = [
  { title: "Next.js component", tag: "This site", body: "PendulumHero.tsx drops into any page. Pass questions, colours and font as props and every change updates live.", code: "<PendulumHero questions={…} />" },
  { title: "Plain HTML page", tag: "No framework", body: "The same engine.js with a little markup: one <section>, one script. Works on any static host, no build step.", code: "createPendulum(el, { … })" },
  { title: "Shopify section", tag: "For stores", body: "The hero as a theme section, so a shop owner changes the words and colours from the theme editor — no code at all.", code: "sections/pendulum.liquid" },
];

/**
 * Everything below the hero: About, marquee, How it works (with a second
 * Three.js tile), Features, the eight Looks, Formats and the closing CTA.
 * Every section has its own design and its own scroll animation.
 */
export function Sections() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // About: lines rise one after another
      gsap.utils.toArray<HTMLElement>(".about-line").forEach((el, i) => {
        gsap.from(el, { y: 44, opacity: 0, duration: 0.9, delay: i * 0.08, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      // giant background word drifts slower than the scroll (parallax)
      gsap.to(".about-giant", { yPercent: 34, ease: "none",
        scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });
      // marquee: endless loop
      gsap.to(".marquee-track", { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
      // How: step cards slide in from alternating sides, tile scales in
      gsap.utils.toArray<HTMLElement>(".step-card").forEach((el, i) => {
        gsap.from(el, { x: i % 2 ? 70 : -70, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" } });
      });
      gsap.from(".three-wrap", { scale: 0.82, opacity: 0, duration: 1.1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".three-wrap", start: "top 85%" } });
      // Features: cards pop in with a stagger
      gsap.from(".feature-card", { y: 56, scale: 0.92, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: ".features-grid", start: "top 84%" } });
      // Looks: cards fan in with a slight tilt
      gsap.from(".demo-card", { y: 70, rotation: -4, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
        scrollTrigger: { trigger: ".demos-grid", start: "top 84%" } });
      // Formats: wipe open with a clip-path
      gsap.utils.toArray<HTMLElement>(".format-card").forEach((el, i) => {
        gsap.from(el, { clipPath: "inset(0 100% 0 0)", duration: 0.9, delay: i * 0.1, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 86%" } });
      });
      // CTA: the giant line grows as you scroll into it
      gsap.from(".cta-big", { scale: 0.72, opacity: 0, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-sec", start: "top 78%", end: "top 30%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="sections">
      {/* ---------- About ---------- */}
      <section id="about" className="sec about">
        <p className="about-giant" aria-hidden="true">PENDULUM</p>
        <p className="kicker">What is this?</p>
        <h2 className="about-line">A hero that swings.</h2>
        <h2 className="about-line">A cord that talks.</h2>
        <div className="about-cols">
          <p className="about-line">Pendulum is a hero section for businesses that get asked the same questions
            over and over — <em>need a website? need a cake? need a gift?</em> A glossy 3D tile
            with your logo hangs on a cord below a giant headline and swings like a pendulum.</p>
          <p className="about-line">The cord is the trick: it wipes across the words, so on one side your
            visitor&rsquo;s question shows, and on the other your answer. Every swing brings
            the next question — and every question can link to its own page.</p>
        </div>
        <div className="about-stats">
          <div><b>3.4s</b><span>one full swing</span></div>
          <div><b>8</b><span>ready-made looks</span></div>
          <div><b>3</b><span>ways to ship it</span></div>
          <div><b>1</b><span>file to change</span></div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>Need a website? — We got you. — Need branding? — We got you. — Need an app? — We got you. —&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ---------- How it works ---------- */}
      <section id="how" className="sec how">
        <p className="kicker light">How it works</p>
        <h2 className="sec-title light">Three moves.<br />That&rsquo;s the whole trick.</h2>
        <div className="how-grid">
          <div className="how-steps">
            <article className="step-card"><b>01</b><h3>The swing</h3>
              <p>The tile hangs below the headline on a cord tied high above the page, so it stays
                nearly upright while it swings — a steady rhythm, about one full swing every 3.4 seconds.</p></article>
            <article className="step-card"><b>02</b><h3>The wipe</h3>
              <p>The cord splits the headline in two. On one side the question, on the other the answer.
                A new question only swaps in while it is fully hidden behind the cord — so you never see a change happen.</p></article>
            <article className="step-card"><b>03</b><h3>The throw</h3>
              <p>Grab the tile and throw it. It swings from where you left it on a soft spring and
                settles back into its rhythm. The page still scrolls — only the tile itself takes the pointer.</p></article>
          </div>
          <div className="three-wrap">
            <ThreeTile />
            <p>Move your mouse over it —<br />a second tile, live in Three.js.</p>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="sec features">
        <p className="kicker">Why it works</p>
        <h2 className="sec-title">Small hero.<br />A lot going on.</h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card" style={{ background: f.bg }}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Looks / demos ---------- */}
      <section id="demos" className="sec demos-sec">
        <p className="kicker light">Eight ready-made looks</p>
        <h2 className="sec-title light">Pick a business.<br />Steal its look.</h2>
        <p className="sec-sub light">Tap one — the whole hero above changes to match it.</p>
        <div className="demos-grid">
          {DEMOS.map((d) => (
            <a key={d.id} className="demo-card" href={`?demo=${d.id}`}
              style={{ background: d.site.colors?.bg ?? "#ff6a2b", color: d.site.colors?.paper ?? "#fff" }}>
              <b>{d.name}</b>
              <span>{d.site.title ?? "Orbit Studio"}</span>
              <i>{d.site.answer ?? "We got you."}</i>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- Formats ---------- */}
      <section id="formats" className="sec formats">
        <p className="kicker">Ship it your way</p>
        <h2 className="sec-title">Three formats.<br />Same swing.</h2>
        <div className="formats-grid">
          {FORMATS.map((f) => (
            <article key={f.title} className="format-card">
              <span>{f.tag}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              <code>{f.code}</code>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- CTA + footer ---------- */}
      <section className="sec cta-sec">
        <p className="kicker light">Your turn</p>
        <h2 className="cta-big">We got you.</h2>
        <p className="cta-sub">Change the words in one file, and the hero is yours.</p>
        <a className="cta-btn" href="#top">Back to the top ↑</a>
        <footer className="foot">
          <span>Pendulum — a swinging hero</span>
          <span>Next.js · Three.js · GSAP · Lenis</span>
        </footer>
      </section>
    </div>
  );
}
