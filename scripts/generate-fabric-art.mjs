import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "fabrics");
mkdirSync(outDir, { recursive: true });

const panelPath =
  "M118 72 C232 42 330 92 452 66 C574 40 690 88 792 128 C748 236 822 330 776 448 " +
  "C730 566 806 682 756 806 C706 924 574 1004 424 1022 C274 1040 146 984 104 884 " +
  "C158 766 92 650 142 528 C192 406 96 286 150 180 C166 142 140 96 118 72 Z";

const folds = [
  {
    kind: "light",
    d: "M250 50 C210 220 330 380 270 560 C220 720 330 880 290 1040 L410 1040 " +
       "C370 880 470 720 400 560 C470 380 350 220 400 50 Z",
  },
  {
    kind: "dark",
    d: "M470 50 C430 230 540 390 480 570 C430 740 540 890 500 1040 L600 1040 " +
       "C570 890 650 740 590 570 C650 390 550 230 590 50 Z",
  },
  {
    kind: "light",
    d: "M650 60 C620 240 720 390 670 560 C630 730 720 880 690 1020 L760 1010 " +
       "C730 860 800 730 760 560 C810 390 710 240 740 70 Z",
  },
];

const fabrics = [
  { name: "emerald-chiffon", base: "#126950", light: "#63c9a2", dark: "#073c2b", accent: "#bdebd7", texture: "sheen", sheen: 0.5 },
  { name: "blush-chiffon", base: "#e4b2ad", light: "#f9dfda", dark: "#b77c78", accent: "#fff2ef", texture: "sheen", sheen: 0.38 },
  { name: "royal-crepe", base: "#213f8d", light: "#627fcc", dark: "#10235a", accent: "#a9bdea", texture: "plain", sheen: 0.16 },
  { name: "ivory-linen", base: "#e7dcc8", light: "#fcf7ed", dark: "#b7a68c", accent: "#fffaf1", texture: "weave", sheen: 0.12 },
  { name: "gold-lace", base: "#b8872f", light: "#f2d48b", dark: "#785214", accent: "#ffe9ad", texture: "lace", sheen: 0.3 },
  { name: "indigo-denim", base: "#26426c", light: "#5d7ba1", dark: "#132740", accent: "#a8bed6", texture: "twill", sheen: 0.14 },
  { name: "champagne-silk", base: "#d7c197", light: "#f9edd4", dark: "#a68b5e", accent: "#fff8e8", texture: "sheen", sheen: 0.58 },
  { name: "wine-satin", base: "#701831", light: "#bd526c", dark: "#3c091b", accent: "#edb3c0", texture: "sheen", sheen: 0.62 },
  { name: "sage-linen", base: "#9ba98a", light: "#d7e0c8", dark: "#65725a", accent: "#f1f5e8", texture: "weave", sheen: 0.12 },
  { name: "black-crepe", base: "#202024", light: "#57575e", dark: "#08080a", accent: "#a2a2a9", texture: "plain", sheen: 0.2 },
];

function textureDefs(p, f) {
  if (f.texture === "weave") {
    return `
    <pattern id="${p}-weave" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M0 1H8M0 5H8" stroke="${f.accent}" stroke-width="0.7" opacity="0.28"/>
      <path d="M1 0V8M5 0V8" stroke="${f.dark}" stroke-width="0.6" opacity="0.18"/>
    </pattern>`;
  }
  if (f.texture === "twill") {
    return `
    <pattern id="${p}-weave" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
      <path d="M0 2H10M0 7H10" stroke="${f.accent}" stroke-width="1.3" opacity="0.2"/>
      <path d="M2 0V10M7 0V10" stroke="${f.dark}" stroke-width="0.8" opacity="0.2"/>
    </pattern>`;
  }
  if (f.texture === "lace") {
    return `
    <pattern id="${p}-weave" width="64" height="64" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="${f.accent}" stroke-width="2.2" opacity="0.55">
        <circle cx="32" cy="32" r="10"/>
        <ellipse cx="32" cy="13" rx="7" ry="11"/>
        <ellipse cx="32" cy="51" rx="7" ry="11"/>
        <ellipse cx="13" cy="32" rx="11" ry="7"/>
        <ellipse cx="51" cy="32" rx="11" ry="7"/>
        <path d="M32 0v10M32 54v10M0 32h10M54 32h10M10 10l7 7M47 47l7 7M54 10l-7 7M17 47l-7 7"/>
      </g>
      <circle cx="32" cy="32" r="3.2" fill="${f.accent}" opacity="0.6"/>
    </pattern>`;
  }
  return "";
}

function textureOverlay(p, f) {
  if (f.texture === "sheen") {
    return `
    <g opacity="${f.sheen}" filter="url(#${p}-soft)">
      <path d="M170 40 C260 300 180 560 300 820 C360 950 340 1010 330 1060 L430 1060 C400 900 470 700 390 520 C330 360 400 180 350 40 Z" fill="${f.accent}" opacity="0.45"/>
      <path d="M560 40 C520 260 620 420 560 620 C510 800 590 930 560 1040 L640 1040 C620 900 690 780 640 600 C700 400 600 240 650 40 Z" fill="#ffffff" opacity="0.32"/>
    </g>`;
  }
  if (f.texture === "plain") {
    return `<g opacity="0.16" filter="url(#${p}-soft)"><path d="M300 40 C260 300 360 520 300 780 C270 900 320 990 300 1060 L390 1060 C360 900 430 780 380 580 C440 360 340 200 380 40 Z" fill="${f.accent}"/></g>`;
  }
  return `<rect width="900" height="1100" fill="url(#${p}-weave)" opacity="${f.texture === "lace" ? 0.75 : 0.55}"/>`;
}

function defs(p, f) {
  return `<defs>
    <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#faf6f0"/>
      <stop offset="0.55" stop-color="#f1e9df"/>
      <stop offset="1" stop-color="#e4d8c9"/>
    </linearGradient>
    <linearGradient id="${p}-base" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="${f.light}"/>
      <stop offset="0.42" stop-color="${f.base}"/>
      <stop offset="1" stop-color="${f.dark}"/>
    </linearGradient>
    <linearGradient id="${p}-fold-light" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.accent}" stop-opacity="0"/>
      <stop offset="0.45" stop-color="${f.accent}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${f.accent}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-fold-dark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.dark}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${f.dark}" stop-opacity="0.5"/>
      <stop offset="1" stop-color="${f.dark}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-vignette" cx="0.5" cy="0.42" r="0.75">
      <stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#2a2118" stop-opacity="0.16"/>
    </radialGradient>
    <filter id="${p}-soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
    <filter id="${p}-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="7" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
    </filter>
    <clipPath id="${p}-clip"><path d="${panelPath}"/></clipPath>
    ${textureDefs(p, f)}
  </defs>`;
}

function panel(p, f) {
  const foldMarkup = folds
    .map((fold) => `<path d="${fold.d}" fill="url(#${p}-fold-${fold.kind})" opacity="${fold.kind === "light" ? 0.75 : 0.6}"/>`)
    .join("\n      ");

  return `${defs(p, f)}
  <rect width="900" height="1100" fill="url(#${p}-bg)"/>
  <ellipse cx="470" cy="960" rx="360" ry="90" fill="#3b2b1c" opacity="0.16" filter="url(#${p}-soft)"/>
  <g clip-path="url(#${p}-clip)">
    <rect width="900" height="1100" fill="url(#${p}-base)"/>
    ${foldMarkup}
    ${textureOverlay(p, f)}
    <rect width="900" height="1100" filter="url(#${p}-grain)" opacity="0.32"/>
    <rect width="900" height="1100" fill="url(#${p}-vignette)"/>
  </g>
  <path d="${panelPath}" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>`;
}

function swatchSvg(f) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100" width="900" height="1100" role="img">
  ${panel("sw", f)}
</svg>
`;
}

function heroSvg() {
  const picks = [fabrics[0], fabrics[6], fabrics[7], fabrics[1]];
  const groups = picks
    .map((f, i) => {
      const p = `hero${i}`;
      const x = 30 + i * 395;
      const scale = 0.92;
      return `<g transform="translate(${x} 70) scale(${scale})">${panel(p, f)}</g>`;
    })
    .join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1050" width="1600" height="1050" role="img">
  <defs>
    <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f9f4ed"/>
      <stop offset="1" stop-color="#e7dccd"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1050" fill="url(#hero-bg)"/>
  ${groups}
</svg>
`;
}

for (const f of fabrics) {
  writeFileSync(join(outDir, `${f.name}.svg`), swatchSvg(f), "utf8");
}
writeFileSync(join(outDir, "hero-fabrics.svg"), heroSvg(), "utf8");

console.log(`Generated ${fabrics.length} fabric swatches and a hero image in ${outDir}`);
