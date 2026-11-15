/** Normalise un texte pour la comparaison : minuscules, sans accents ni ponctuation, ligatures développées. */
export function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[-'’]/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Articles et partitifs qu'un joueur ajoute naturellement devant sa réponse (« le nectar », « du miel »). */
const ARTICLE_INITIAL = /^(le|la|les|l|un|une|des|du|de|d|au|aux) /;

/** Forme de comparaison d'une réponse : normalisée, sans article initial, au singulier (s ou x final retiré). */
function formeComparable(texte: string): string {
  const sansArticle = normaliser(texte).replace(ARTICLE_INITIAL, "");
  return sansArticle.replace(/(?<=\w{2})[sx]$/, "");
}

/**
 * Vrai si la réponse du joueur correspond au mot attendu ou à l'une de ses variantes,
 * sans tenir compte de la casse, des accents, d'un article initial ni du pluriel.
 */
export function reponseCorrecte(reponse: string, attendu: string, variantes: string[] = []): boolean {
  const r = formeComparable(reponse);
  if (r === "") return false;
  return [attendu, ...variantes].some((c) => formeComparable(c) === r);
}

/**
 * Clé phonétique simplifiée du français, pour comparer des noms propres sur leur prononciation
 * plutôt que leur orthographe (Hippocrate, Hypocrate et Hyppocrate donnent la même clé).
 * Règles approchées : graphies équivalentes (ph/f, y/i, qu/k, c doux/s…), h muet, lettres doublées,
 * voyelles composées (eau, au, ai…), nasales, consonnes et « e » muets en fin de mot.
 */
export function clePhonetique(texte: string): string {
  return normaliser(texte)
    .split(" ")
    .filter((mot) => mot !== "")
    .map((mot) =>
      mot
        .replace(/sch|sh|ch/g, "%")
        .replace(/ph/g, "f")
        .replace(/th/g, "t")
        .replace(/rh/g, "r")
        .replace(/kh/g, "k")
        .replace(/ck|qu/g, "k")
        .replace(/c(?=[eiy])/g, "s")
        .replace(/c/g, "k")
        .replace(/gu(?=[eiy])/g, "G")
        .replace(/g(?=[eiy])/g, "j")
        .replace(/G/g, "g")
        .replace(/y/g, "i")
        .replace(/w/g, "v")
        .replace(/z/g, "s")
        .replace(/h/g, "")
        .replace(/eau|au/g, "o")
        .replace(/ai|ei/g, "e")
        .replace(/(an|am|en|em)(?![aeiou])/g, "1")
        .replace(/(on|om)(?![aeiou])/g, "2")
        .replace(/(in|im|un|um)(?![aeiou])/g, "3")
        .replace(/(.)\1+/g, "$1")
        // Une seule lettre muette finale : consonne (Monet → mone) ou « e » (Hippocrate → ipokrat).
        .replace(/(?<=..)[stdxpe]$/, ""),
    )
    .join(" ");
}

/**
 * Comme reponseCorrecte, mais tolère les fautes d'orthographe qui ne changent pas la prononciation.
 * Réservée aux noms propres, dont l'orthographe est souvent incertaine. Une réponse plus complète que
 * le nom attendu est acceptée : prénom ou titre ajouté devant (« Denis Diderot » pour « Diderot »),
 * nom de famille ajouté après (« Hermione Granger » pour « Hermione »).
 */
export function reponseCorrectePhonetique(reponse: string, attendu: string, variantes: string[] = []): boolean {
  if (reponseCorrecte(reponse, attendu, variantes)) return true;
  const mots = formeComparable(reponse).split(" ");
  return [attendu, ...variantes].some((c) => {
    const cle = clePhonetique(formeComparable(c));
    const n = cle.split(" ").length;
    if (cle === "" || mots.length < n) return false;
    if (clePhonetique(mots.slice(-n).join(" ")) === cle || clePhonetique(mots.slice(0, n).join(" ")) === cle) return true;
    // Une lettre oubliée, ajoutée ou changée dans un nom d'au moins 7 lettres (« Shéhérazad » pour « Shéhérazade »).
    const attendu = formeComparable(c);
    return attendu.length >= 7 && Math.abs(attendu.length - mots.join(" ").length) <= 1 && distance(attendu, mots.join(" ")) <= 1;
  });
}

/**
 * Vrai si deux mots sont probablement de la même famille (même racine) : égaux au pluriel près, ou l'un
 * contenu dans l'autre quand le plus court a au moins 5 lettres (« proche » dans « rapproche »).
 * Heuristique : sert à écarter les propositions de Syno que le règlement rend impossibles.
 */
export function memeFamille(a: string, b: string): boolean {
  const sansPluriel = (m: string) => (m.length > 3 ? m.replace(/[sx]$/, "") : m);
  const x = sansPluriel(normaliser(a).replace(/ /g, ""));
  const y = sansPluriel(normaliser(b).replace(/ /g, ""));
  if (x === "" || y === "") return false;
  if (x === y) return true;
  const [court, long] = x.length <= y.length ? [x, y] : [y, x];
  return court.length >= 5 && long.includes(court);
}

/**
 * Première brique de même famille que la réponse, ou undefined. Dico n'a pas le droit d'employer un mot de la
 * famille du mot à deviner : une telle réponse de Syno est forcément fausse (« proche » ne peut pas faire
 * deviner « rapproche »).
 */
export function briqueDeMemeFamille(reponse: string, briques: readonly string[]): string | undefined {
  const motsReponse = normaliser(reponse).split(" ").filter((m) => m.length >= 3);
  return briques.find((brique) =>
    normaliser(brique)
      .split(" ")
      .filter((m) => m.length >= 3)
      .some((mb) => motsReponse.some((mr) => memeFamille(mr, mb))),
  );
}

function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/**
 * Textes interdits comme briques pour un nom propre : la référence est le nom MARQUÉ à deviner (`reponse`).
 * Une variante n'interdit que ses mots qui sont une autre graphie d'un mot de la réponse (« Brueghel » pour
 * « Bruegel »), pas les mots en plus (le prénom « Antoine » d'« Antoine de Saint-Exupéry » reste utilisable
 * quand la réponse marquée est « Saint-Exupéry »).
 */
export function textesInterditsNom(reponse: string, variantes: readonly string[] = [], partielles: readonly string[] = []): string[] {
  const mots = (t: string) => normaliser(t).split(" ").filter(Boolean);
  const motsReponse = mots(reponse);
  const memeMotQueLaReponse = (m: string) =>
    motsReponse.some((r) => r === m || (m.length >= 4 && r.length >= 4 && (clePhonetique(m) === clePhonetique(r) || distance(m, r) <= 2)));
  const gardes = variantes.map((v) => mots(v).filter(memeMotQueLaReponse).join(" ")).filter((v) => v !== "");
  return [reponse, ...gardes, ...partielles];
}
