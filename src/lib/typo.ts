/**
 * Typographie du texte affiché : une ligne ne commence jamais par « · », « : »
 * ni « » », un nombre ne quitte pas son unité, une période ne se coupe pas.
 */

/**
 * Colle les séparateurs (« · », « / ») et la ponctuation haute au mot d'avant, les
 * guillemets à leur contenu, chaque nombre au mot qui suit, un mois à son année, et
 * les deux bouts d'une période (« mai 2025 — octobre 2026 ») ou d'un « & ».
 */
export function insecable(texte: string) {
  return texte
    .replace(/ ([·/]) /g, "\u00a0$1 ")
    .replace(/ — /g, "\u00a0—\u00a0")
    .replace(/ & /g, "\u00a0&\u00a0")
    .replace(/ ([:;!?»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d)/gi, "$1\u00a0$2")
    .replace(/(\d) /g, "$1\u00a0");
}

/** Une composition « a · b · c » : on ne coupe qu'après un point médian. */
export function composition(elements: string[]) {
  return elements.map((e) => e.replace(/ /g, "\u00a0")).join("\u00a0· ");
}
