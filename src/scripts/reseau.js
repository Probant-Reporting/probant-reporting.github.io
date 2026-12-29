// La carte du réseau (Reseau.astro) suit l'essai : à chaque affichage, l'essai envoie l'état de ses quatre sites
// (événement « essai », src/scripts/sandbox.js). On suit aussi un site du regard : survol, focus, ou clic pour le garder.
// La ligne du groupe sort ensuite de la carte et relie les onglets des chemises (dessin purement décoratif).
import { phase } from "../lib/lunes.mjs";
import { DEPART, SITES, nombre } from "../lib/demo.mjs";
const zone = document.querySelector("[data-reseau]");
if (zone) demarrer(zone);

function demarrer(zone) {
  const lang = document.documentElement.lang, T = JSON.parse(zone.dataset.textes), calme = matchMedia("(prefers-reduced-motion: reduce)");
  const PART = { validated: 1, draft: 0.5, todo: 0 }, parent = [0, 0, 1, 1];
  const cartes = [...zone.querySelectorAll("svg.reseau-carte")].map((svg) => ({
    svg, sites: [...svg.querySelectorAll(".n-site")], pays: [...svg.querySelectorAll(".n-pays")], groupe: svg.querySelector(".n-groupe"),
    ls: [...svg.querySelectorAll(".ligne-site")], lp: [...svg.querySelectorAll(".ligne-pays")],
  }));
  let etats = SITES.map((s) => ({ v: DEPART[s].elec.v, s: DEPART[s].elec.s }));
  // ce qui est affiché : entre l'ancien état et le nouveau pendant l'animation
  const vu = { p: etats.map((e) => PART[e.s]), v: etats.map((e) => e.v || 0) };
  const lune = (g, x) => { const e = g.querySelector(".plein"), [cx, cy, r] = e.dataset.l.split(",").map(Number); e.setAttribute("d", phase(cx, cy, r, x)); };

  function peindre() {
    const ok = vu.p.map((x) => Math.max(0, x * 2 - 1)), total = nombre(vu.v.reduce((a, b) => a + b, 0), lang), valides = etats.filter((e) => e.s === "validated").length;
    for (const c of cartes) {
      c.sites.forEach((g, i) => {
        const e = etats[i];
        lune(g, vu.p[i]);
        g.querySelector(".valeur-site").textContent = e.v == null ? T.statuts.todo : nombre(e.v, lang);
        g.setAttribute("aria-label", `${T.noms[i]} ${e.v == null ? "" : `${nombre(e.v, lang)} kWh, `}${T.statuts[e.s]}`); // commence par le texte affiché
        c.ls[i].classList.toggle("vide", e.v == null);
      });
      c.pays.forEach((g, i) => lune(g, (ok[2 * i] + ok[2 * i + 1]) / 2));
      lune(c.groupe, ok.reduce((a, b) => a + b, 0) / 4);
      c.groupe.querySelector(".total").textContent = total;
      c.groupe.querySelector(".detail").textContent = c.svg.dataset.compte.replace("{n}", valides);
    }
  }
  let image = 0;
  function animer() {
    const avant = { p: [...vu.p], v: [...vu.v] }, but = { p: etats.map((e) => PART[e.s]), v: etats.map((e) => e.v || 0) }, t0 = performance.now();
    cancelAnimationFrame(image);
    if (calme.matches) { Object.assign(vu, but); peindre(); return; }
    const pas = (t) => {
      const k = Math.min(1, Math.max(0, t - t0) / 700), e = 1 - (1 - k) ** 4, entre = (a, b) => a + (b - a) * e;
      vu.p = avant.p.map((x, i) => entre(x, but.p[i])); vu.v = avant.v.map((x, i) => entre(x, but.v[i]));
      peindre();
      if (k < 1) image = requestAnimationFrame(pas);
    };
    image = requestAnimationFrame(pas);
  }
  document.addEventListener("essai", (ev) => {
    if (ev.detail.every((e, i) => e.v === etats[i].v && e.s === etats[i].s)) return;
    etats = ev.detail; animer();
  });

  // suivre un site
  let garde = -1, survol = -1;
  const allumer = () => {
    const a = survol >= 0 ? survol : garde, eteindre = (e, oui) => e.classList.toggle("eteint", a >= 0 && oui);
    for (const c of cartes) {
      c.sites.forEach((g, i) => { eteindre(g, i !== a); g.setAttribute("aria-pressed", String(i === garde)); });
      c.ls.forEach((l, i) => eteindre(l, i !== a));
      [c.lp, c.pays].forEach((groupe) => groupe.forEach((e, i) => eteindre(e, parent[a] !== i)));
    }
  };
  const site = (e) => Number(e.target.closest?.("[data-site-carte]")?.dataset.siteCarte ?? -1);
  const garder = (s) => { garde = s === garde ? -1 : s; allumer(); };
  for (const c of cartes) c.sites.forEach((g) => { g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); });
  zone.classList.add("pret");
  zone.addEventListener("pointerover", (e) => { if (e.pointerType !== "touch") { survol = site(e); allumer(); } });
  zone.addEventListener("pointerleave", () => { survol = -1; allumer(); });
  zone.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) { survol = site(e); allumer(); } });
  zone.addEventListener("focusout", () => { survol = -1; allumer(); });
  zone.addEventListener("click", (e) => garder(site(e)));
  zone.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && site(e) >= 0) { e.preventDefault(); garder(site(e)); } });
  peindre(); allumer();

  // la ligne : de la lune du groupe au bord droit, sous l'essai jusqu'au bord gauche, puis dans chaque onglet
  const main = document.querySelector("main"), hero = document.querySelector(".hero"), cadre = hero.querySelector(".hero-essai .frame");
  const trace = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  trace.setAttribute("class", "trace"); trace.setAttribute("aria-hidden", "true"); main.append(trace);
  const tracer = () => {
    const m = main.getBoundingClientRect(), W = m.width, H = m.height, wr = hero.querySelector(".wrap"), b = wr.getBoundingClientRect(), pad = parseFloat(getComputedStyle(wr).paddingLeft);
    const gauche = b.left - m.left + pad, droite = b.right - m.left - pad, grand = innerWidth >= 960;
    const svg = cartes.find((c) => c.svg.getBoundingClientRect().width > 0)?.svg; if (!svg) return;
    const [cx, cy] = svg.querySelector(".n-groupe .plein").dataset.l.split(",").map(Number), s = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, k = s.width / vb.width;
    const x = s.left - m.left + (cx - vb.x) * k, y = s.top - m.top + cy * k, marge = (W - droite) / 2, r = Math.min(26, 20 + marge), rx = droite + Math.min(40, marge);
    const tx = gauche >= 72 ? gauche - 44 : 9, bas = cadre.getBoundingClientRect().bottom - m.top + (grand ? 30 : 18), c = 16;
    const onglets = [...document.querySelectorAll(".onglet-titre .station")].map((e) => { const o = e.getBoundingClientRect(); return [o.left - m.left + o.width / 2, o.top - m.top + o.height / 2]; });
    trace.setAttribute("viewBox", `0 0 ${W} ${H}`); trace.style.height = `${H}px`;
    trace.innerHTML = `<path d="M${x} ${y}H${rx - r}Q${rx} ${y} ${rx} ${y + r}V${bas - r}Q${rx} ${bas} ${rx - r} ${bas}H${tx + r}Q${tx} ${bas} ${tx} ${bas + r}V${onglets.at(-1)[1] - c}"/>`
      + onglets.map(([ox, oy]) => `<path d="M${tx} ${oy - c}Q${tx} ${oy} ${tx + c} ${oy}H${ox}"/>`).join("");
  };
  new ResizeObserver(tracer).observe(main);
  addEventListener("load", tracer); document.fonts?.ready.then(tracer);
}
