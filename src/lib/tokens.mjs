// Couleurs du site et de l'outil reproduit, écrites une seule fois, en clair et en sombre.
// Identité « Les chemises » (choisie par Florent le 29/12/2026) : une encre bleu nuit et cinq papiers de couleur, un par
// rubrique. Les couleurs de l'outil reproduit (noms français, comme dans static/css/outil.css) gardent ses états ; sa
// couleur principale suit l'encre du site, comme le ferait une installation avec sa propre charte.

const clair = {
  // site
  "--paper": "#FFFFFF", "--paper-2": "#F4F3F8", "--card": "#FFFFFF", "--ink": "#1B1A3D", "--ink-soft": "#474664",
  "--line": "#DBDAE6", "--line-strong": "#75738F", "--brand-hover": "#3A3870", "--brand": "#1B1A3D", "--brand-text": "#2B34A8", "--on-brand": "#FFFFFF",
  "--band": "#1B1A3D", "--band-ink": "#FFFFFF", "--band-btn": "#FBE08A", "--band-btn-hover": "#FFFFFF", "--band-btn-ink": "#1B1A3D", "--bezel": "#1B1A3D",
  "--brand-tint": "#E9E7F7", "--mark": "#0A8577",
  // chemises : le fond de chaque rubrique ; « -vif » : son onglet (et le bord du haut en sombre)
  "--beurre": "#FBE08A", "--ciel": "#A9D2F0", "--saumon": "#F9B49E", "--lilas": "#CFC3F0", "--pistache": "#CBE0A4",
  "--beurre-vif": "#FBE08A", "--ciel-vif": "#A9D2F0", "--saumon-vif": "#F9B49E", "--lilas-vif": "#CFC3F0", "--pistache-vif": "#CBE0A4",
  "--sur-vif": "#1B1A3D", "--heros": "#FBE08A", "--heros-lune": "#FFF6D6", "--total": "#1B1A3D", "--cloture-vif": "#1B1A3D", "--sur-cloture": "#FFFFFF",
  // réseau : la ligne des sites, celle des pays, celle du groupe
  "--site": "#0A8577", "--pays": "#D94A08", "--groupe": "#1646D8",
  "--ombre-cadre": "0 1px 2px rgba(27, 26, 61, .14), 0 16px 32px -20px rgba(27, 26, 61, .42)",
  // outil
  "--principale-survol": "#3A3870", "--principale": "#1B1A3D", "--principale-claire": "#B4B2D0", "--principale-teinte": "#E9E7F7",
  "--principale-pale": "#F6F5FB", "--accent-claire": "#8DC8E6", "--texte": "#0F172A", "--texte-doux": "#595F6D",
  "--fond": "#F8F7FB", "--surface": "#FFFFFF", "--entete-table": "#F8F7FB", "--bord": "#E0E3E7", "--bord-doux": "#E7EAEE",
  "--bord-fort": "#D2D5DB", "--neutre": "#E5E7EB", "--erreur": "#D92D20", "--erreur-texte": "#9B1C1C", "--erreur-teinte": "#FDECEC",
  "--principale-texte": "#2B34A8", "--principale-bord": "#1B1A3D", "--sur-principale": "#FFFFFF", "--contour": "#888C96",
  "--bandeau": "#1B1A3D", "--sur-bandeau": "#FFFFFF", "--bandeau-filet": "#1B1A3D", "--bandeau-survol": "#3A3870",
  "--bandeau-actif": "#FFFFFF", "--sur-bandeau-actif": "#1B1A3D", "--vert-pale": "#D7F3E6", "--vert-texte": "#0B6644",
  "--barre-valide": "#2E9E68", "--jaune-pale": "#FFF5C2", "--jaune-texte": "#6A5A00", "--barre-brouillon": "#E3B530",
  "--orange": "#A86F00", "--orange-pale": "#FFF1D6", "--orange-bord": "#E8C98A", "--orange-texte": "#7A4F00",
  "--bleu3": "#E2E9FD", "--bleu-texte": "#2B4596", "--surface-vive": "#FFFFFF", "--fond-logo": "#FFFFFF",
  "--ombre-flottante": "0 8px 24px rgba(20, 24, 32, .14)", "--ombre-panneau": "-8px 0 24px rgba(0, 0, 0, .12)",
  "--voile": "rgba(20, 24, 32, .32)", "--viz-1": "#2A78D6", "--viz-n1": "#7A828A",
  "--niv-groupe-fond": "#DBE0E8", "--niv-groupe": "#1D3F6E", "--niv-pays-fond": "#FAEADB", "--niv-pays": "#9D5516",
  "--niv-site-fond": "#D9EFEF", "--niv-site": "#0A6E6C", "--type-fond": "#E8ECF2", "--type": "#3D4A5C",
};

const sombre = {
  "--paper": "#13122B", "--paper-2": "#1D1C3C", "--card": "#201F42", "--ink": "#F3F2FC", "--ink-soft": "#C6C4DD",
  "--line": "#3D3B66", "--line-strong": "#918FB8", "--brand-hover": "#FFFFFF", "--brand": "#FBE08A", "--brand-text": "#BFC3FF", "--on-brand": "#1B1A3D",
  "--band": "#0B0A1C", "--band-ink": "#FFFFFF", "--band-btn": "#FBE08A", "--band-btn-hover": "#FFFFFF", "--band-btn-ink": "#1B1A3D", "--bezel": "#918FB8",
  "--brand-tint": "#35335F", "--mark": "#46CDBA",
  // chemises : le fond de chaque rubrique ; « -vif » : son onglet (et le bord du haut en sombre)
  "--beurre": "#3B3843", "--ciel": "#363D59", "--saumon": "#3F3446", "--lilas": "#3D3A59", "--pistache": "#333846",
  "--beurre-vif": "#FBE08A", "--ciel-vif": "#A9D2F0", "--saumon-vif": "#F9B49E", "--lilas-vif": "#CFC3F0", "--pistache-vif": "#CBE0A4",
  "--sur-vif": "#1B1A3D", "--heros": "#1D1C3C", "--heros-lune": "#17162F", "--total": "#FBE08A", "--cloture-vif": "#F3F2FC", "--sur-cloture": "#1B1A3D",
  // réseau : la ligne des sites, celle des pays, celle du groupe
  "--site": "#46CDBA", "--pays": "#FF9560", "--groupe": "#93A9FF",
  "--ombre-cadre": "0 1px 2px rgba(0, 0, 0, .3), 0 16px 32px -20px rgba(0, 0, 0, .7)",
  "--principale-survol": "#5E5BAC", "--principale": "#4B4892", "--principale-claire": "#4B4892", "--principale-teinte": "#35335F",
  "--principale-pale": "#26254B", "--accent-claire": "#0A537E", "--texte": "#DEE1E5", "--texte-doux": "#A9ACB2",
  "--fond": "#1A1937", "--surface": "#201F42", "--entete-table": "#2A294F", "--bord": "#353843", "--bord-doux": "#2C2F3A",
  "--bord-fort": "#4C4F59", "--neutre": "#30343E", "--erreur": "#D92D20", "--erreur-texte": "#E77D75", "--erreur-teinte": "#4C262B",
  "--principale-texte": "#BFC3FF", "--principale-bord": "#918FB8", "--sur-principale": "#FFFFFF", "--contour": "#7E8088",
  "--bandeau": "#0B0A1C", "--sur-bandeau": "#DEE1E5", "--bandeau-filet": "#0B0A1C", "--bandeau-survol": "#191F2C",
  "--bandeau-actif": "#F3F2FC", "--sur-bandeau-actif": "#1B1A3D", "--vert-pale": "#1D423D", "--vert-texte": "#0EC97E",
  "--barre-valide": "#2E9E68", "--jaune-pale": "#433E2F", "--jaune-texte": "#E3B530", "--barre-brouillon": "#E3B530",
  "--orange": "#D98E04", "--orange-pale": "#443B31", "--orange-bord": "#846334", "--orange-texte": "#E8A23A",
  "--bleu3": "#2E3752", "--bleu-texte": "#86A0F2", "--surface-vive": "#272A36", "--fond-logo": "#EEF0F2",
  "--ombre-flottante": "0 8px 24px rgba(0, 0, 0, .5)", "--ombre-panneau": "-8px 0 24px rgba(0, 0, 0, .45)",
  "--voile": "rgba(0, 0, 0, .6)", "--viz-1": "#4A8FE3", "--viz-n1": "#9AA0A6",
  "--niv-groupe-fond": "#212C3E", "--niv-groupe": "#8597B1", "--niv-pays-fond": "#573C28", "--niv-pays": "#E99F5E",
  "--niv-site-fond": "#1D464A", "--niv-site": "#5CBCBA", "--type-fond": "#303845", "--type": "#99A3B3",
};

const bloc = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");

/** CSS des couleurs : clair par défaut ; sombre si le système le demande (sauf choix « clair ») ou si choisi. */
export const cssTokens =
  `:root{color-scheme:light;${bloc(clair)}}` +
  `@media (prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;${bloc(sombre)}}}` +
  `:root[data-theme=dark]{color-scheme:dark;${bloc(sombre)}}`;

export const couleurs = { clair, sombre };
