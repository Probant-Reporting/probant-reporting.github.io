// Les lunes qui suivent la lecture : celle du titre et celle de la rubrique dans le menu (toute la page), celles des
// onglets de l'accueil (leur partie), celles du menu d'un guide ou de la documentation (une par partie).
import { phase } from "../lib/lunes.mjs";
const racine = document.documentElement;
const course = () => racine.scrollHeight - innerHeight;
const lu = () => (course() > 4 ? Math.min(1, scrollY / course()) : 1);
// position de lecture : juste sous le menu ; sur le dernier écran elle descend jusqu'en bas, pour que tout soit plein à la fin
const lecture = (longueur = 0.8) => {
  const haut = 150, fin = Math.min(innerHeight * longueur, course() || 1);
  return haut + (innerHeight - haut) * Math.max(0, 1 - Math.max(0, course() - scrollY) / fin);
};
const suivi = [];
for (const l of document.querySelectorAll("[data-suit]")) {
  if (l.dataset.suit === "page") suivi.push([l, lu]);
  else if (l.dataset.suit === "rubrique") suivi.push([l, () => Math.max(0.14, lu())]);
  else { const s = l.closest("section"); suivi.push([l, () => { const r = s.getBoundingClientRect(); return (lecture() - r.top) / Math.max(1, r.height); }]); }
}
const article = document.querySelector(".docs-suivi .docs-article");
if (article) {
  const titres = [...article.querySelectorAll("h2[id]")];
  for (const a of document.querySelectorAll('.docs-suivi .docs-menu a[href^="#"]')) {
    const l = a.querySelector(".lune"), i = titres.findIndex((h) => h.id === decodeURIComponent(a.getAttribute("href").slice(1)));
    if (!l || i < 0) continue;
    suivi.push([l, () => {
      const debut = titres[i].getBoundingClientRect().top, fin = titres[i + 1] ? titres[i + 1].getBoundingClientRect().top : article.getBoundingClientRect().bottom;
      return lu() >= 0.999 ? 1 : (lecture(0.35) - 36 - debut) / Math.max(1, fin - debut);
    }]);
  }
}
let attente = 0;
const avancer = () => {
  attente = 0;
  const parts = suivi.map(([, f]) => Math.round(Math.max(0, Math.min(1, f())) * 50) / 50);
  suivi.forEach(([l], i) => { if (l.part !== parts[i]) { l.part = parts[i]; l.lastElementChild.setAttribute("d", phase(50, 50, 43, parts[i])); } });
};
const demander = () => { attente ||= requestAnimationFrame(avancer); };
addEventListener("scroll", demander, { passive: true });
addEventListener("resize", demander);
addEventListener("load", demander);
avancer();
