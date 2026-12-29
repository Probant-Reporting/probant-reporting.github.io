// La lune des statuts : vide (à saisir), en quartier (brouillon), pleine (validé). La part éclairée a exactement l'aire
// p (0 à 1), éclairée par la gauche comme le signe ◐ de l'outil. Sert aux pages (Lune.astro, Reseau.astro) et aux scripts.
export const phase = (cx, cy, r, p) =>
  p <= 0.005 ? ""
  : p >= 0.995 ? `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
  : `M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}A${Math.abs(1 - 2 * p) * r} ${r} 0 0 ${p > 0.5 ? 0 : 1} ${cx} ${cy - r}Z`;
