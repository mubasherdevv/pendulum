"use client";

import { useState } from "react";
import { SITE, type Site as SiteData } from "@/data/site";
import { FONTS } from "@/data/fonts";
import { PendulumHero } from "@/components/PendulumHero";
import { DemoTools } from "@/components/DemoTools";

/** The page: a header over the swinging hero. Your words and colours are in src/data/site.ts. */
export function Site() {
  const [site, setSite] = useState<SiteData>(SITE);
  const { brand, brandSub, cta, tagline, link, font, questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase } = site;
  const hero = { questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase };

  const c = hero.colors;
  // the header takes the hero's colours
  const vars = { "--bg": c.bg, "--ink": c.ink, "--paper": c.paper, "--tile": c.tile, "--pd-font": FONTS[font].css } as React.CSSProperties;

  return (
    <div className={`page${hero.wipe ? " wipe-on" : ""}`} style={vars}>
      <header className="top">
        <a className="mark" href="#">
          <span className="dot" aria-hidden="true" />
          <span>{brand}</span>
          {brandSub ? <b>{brandSub}</b> : null}
        </a>
        <a className="talk" href={cta.href}>{cta.label}</a>
      </header>
      <main>
        <PendulumHero {...hero} font={FONTS[font].css} tracking={FONTS[font].track}>
          <span className="tagline">{tagline}</span>
          <a className="site-link" href={link.href}>{link.label}</a>
        </PendulumHero>
      </main>
      {/* only on the hosted demo: try it for other businesses, and change everything live */}
      <DemoTools site={site} setSite={setSite} />
    </div>
  );
}
