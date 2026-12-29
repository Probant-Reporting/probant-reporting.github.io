// Fabrique l'image de partage (public/og.png) avec le nom du produit de site.config.mjs, et les icônes en PNG du logo
// (public/apple-touch-icon.png, public/favicon-48.png) pour les appareils qui ne lisent pas le SVG. Usage : npm run og
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import config from "../site.config.mjs";
import { phase } from "../src/lib/lunes.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const police = (f) => `data:font/woff2;base64,${readFileSync(new URL(`../public/fonts/${f}`, import.meta.url)).toString("base64")}`;
const titre = JSON.parse(readFileSync(new URL(`../src/content/${config.defaultLang}/${config.homeTheme}.json`, import.meta.url))).hero.title;
const logo = `<svg viewBox="0 0 32 32"><rect x="3" y="8" width="21" height="21" rx="4" fill="none" stroke="#1B1A3D" stroke-width="2.5"/><path d="M9 18.5l5 5L29 5.5" fill="none" stroke="#0A8577" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// le réseau de l'accueil, sans texte : quatre sites, deux pays, un groupe ; la part pleine de chaque lune = ce qui est validé
const lune = (x, y, r, part) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D6"/><path d="${phase(x, y, r, part)}" fill="#1B1A3D"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1B1A3D" stroke-width="7"/>`;
const trait = (d, c, plus = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
const rejoint = (x, y, x2, y2) => { const r = Math.min(26, Math.abs(y2 - y) / 2), s = Math.sign(y2 - y) * r, m = (x + x2) / 2; return `M${x} ${y}H${m - r}Q${m} ${y} ${m} ${y + s}V${y2 - s}Q${m} ${y2} ${m + r} ${y2}H${x2}`; };
const reseau = `<svg class="r" viewBox="0 0 1200 290">${trait(rejoint(96, 36, 430, 76), "#0A8577", 'stroke-dasharray="1 24"')}${trait(rejoint(96, 116, 430, 76), "#0A8577")}${trait(rejoint(96, 178, 430, 218), "#0A8577")}${trait(rejoint(96, 258, 430, 218), "#0A8577")}${trait(rejoint(430, 76, 800, 147), "#D94A08")}${trait(rejoint(430, 218, 800, 147), "#D94A08")}${trait("M800 147H1200", "#1646D8")}${lune(96, 36, 20, 0)}${lune(96, 116, 20, 1)}${lune(96, 178, 20, 1)}${lune(96, 258, 20, 1)}${lune(430, 76, 27, .5)}${lune(430, 218, 27, 1)}${lune(800, 147, 62, .75)}</svg>`;
const html = `<style>
@font-face{font-family:S;src:url(${police("zilla-slab-latin-700-normal.woff2")})}
body{margin:0;width:1200px;height:630px;background:#FBE08A;color:#1B1A3D;font-family:S,serif;position:relative;overflow:hidden}
.m{position:absolute;left:76px;top:52px;display:flex;align-items:center;gap:16px;font-size:48px}.m svg{width:54px;height:54px}
h1{position:absolute;left:76px;top:128px;font-size:88px;line-height:1;letter-spacing:-.015em;margin:0;max-width:1050px}
.r{position:absolute;left:0;bottom:22px;width:1200px;height:290px}
</style><div class="m">${logo}${config.name}</div><h1>${titre}</h1>${reseau}`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: new URL("../public/og.png", import.meta.url).pathname });
// icônes : le logo sur le fond clair du site, avec une marge (un écran d'accueil arrondit les coins)
for (const [fichier, cote] of [["apple-touch-icon.png", 180], ["favicon-48.png", 48]]) {
  await p.setViewportSize({ width: cote, height: cote });
  await p.setContent(`<style>body{margin:0;width:${cote}px;height:${cote}px;background:#FBE08A;display:grid;place-items:center}svg{width:72%;height:72%}</style>${logo}`);
  await p.screenshot({ path: new URL(`../public/${fichier}`, import.meta.url).pathname });
}
await b.close();
console.log("public/og.png, public/apple-touch-icon.png, public/favicon-48.png");
