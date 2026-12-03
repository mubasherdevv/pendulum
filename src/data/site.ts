import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

/**
 * Your hero. Change the words, links and colours here; everything on the page follows.
 *
 * questions: each one can link somewhere while it's showing (a page, a product, a booking form).
 *            Keep them short: two to four words fit best.
 * answer:    what the cord turns every question into. answerLink is where the headline goes then.
 * colors:    bg = the page, ink = the question, paper = the answer, tile = the tile,
 *            bg2 = the second background the cord reveals when wipe is true.
 * letters / logo: the tile shows your logo (a square PNG or SVG with a see-through background,
 *            put it in public/) or up to three letters. With neither, a simple orbit mark.
 */
export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

export const SITE: Site = {
  title: "Orbit Studio — we got you",
  description: "Branding, websites, apps and growth for ambitious companies.",

  brand: "orbit",
  brandSub: "studio",
  cta: { label: "Let's talk", href: "#contact" },

  questions: [
    { text: "Need branding?", link: "#branding" },
    { text: "Need a website?", link: "#websites" },
    { text: "Need an app?", link: "#apps" },
    { text: "Need to grow?", link: "#growth" },
    { text: "Need SEO?", link: "#seo" },
  ],
  answer: "We got you.",
  answerLink: "#contact",

  tagline: "Design · Development · Growth",
  link: { label: "orbitstudio.co", href: "#" },

  colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  wipe: false,
  font: "archivo",
  uppercase: true,
  letters: "",
  logo: "",
  speed: 1,
  tileScale: 1,
};
