import type { Brique, Difficulte, Enigme, MotEnigme } from "../engine/types";
import { assoc, contraire, inc, syn } from "./briques";

/**
 * Lot 8 : 25 énigmes de niveau moyen (e-576 à e-600) et 25 de niveau difficile (e-451 à e-475), rédigées par
 * Claude, à relire (version 2026-11-16). Rédaction selon docs/brief-redaction.md, règles A à L comprises.
 */
const VERSION = "2026-11-16";

function m(rang: number, reponse: string, briques: Brique[], options: { variantes?: string[]; famille?: string[]; mise?: number } = {}): MotEnigme {
  const { mise = briques.length, ...reste } = options;
  return { rang, reponse, mise, briques, ...reste };
}

const fabrique =
  (difficulte: Difficulte) =>
  (id: string, titre: string, texte: string, solution: string, solutionVariantes: string[], mots: MotEnigme[]): Enigme => ({
    id,
    version: VERSION,
    difficulte,
    titre,
    texte,
    solution,
    solutionVariantes,
    mots,
  });
const moyen = fabrique("moyen");
const difficile = fabrique("difficile");

export const LOT8_ENIGMES_MOYEN: Enigme[] = [
  moyen("e-576", "Maison de glace", "Avec un {1}, l'Inuit taille des {2} de neige tassée ; il les monte en {3} ; un {4} étroit sert d'entrée, et l'on dort sur des {5}.", "l'igloo", ["igloo", "un igloo"], [
    m(1, "couteau", [syn("lame"), inc("nuque", "cou", "cou")], { famille: ["coutelier", "coutellerie"] }),
    m(2, "blocs", [syn("moellons"), assoc("béton"), inc("méthylène", "bleu", "bl", "bl")], { variantes: ["bloc"], famille: ["bloquer", "blocage"] }),
    m(3, "spirale", [syn("hélice"), assoc("escargot"), inc("Fantasio", "Spirou", "spir", "spir")], { famille: ["spiral", "spiralé"] }),
    m(4, "tunnel", [syn("souterrain"), inc("je", "tu", "tu")], { famille: ["tunnelier"] }),
    m(5, "peaux", [syn("fourrures"), assoc("phoque")], { variantes: ["peau"], famille: ["peaussier"] }),
  ]),
  moyen("e-577", "Un océan sous verre", "Dans le {1}, les {2} rouges tournent entre les {3} ; des {4} d'air remontent sans cesse, et l'on nettoie le {5} chaque semaine.", "l'aquarium", ["aquarium", "un aquarium"], [
    m(1, "bocal", [syn("pot"), inc("bière", "bock", "bo", "bock")], { variantes: ["bocaux"] }),
    m(2, "poissons", [assoc("truites", "exemple"), inc("chiche", "pois", "poi", "pois")], { variantes: ["poisson"], famille: ["poissonnier", "poissonnerie"] }),
    m(3, "algues", [assoc("varech", "exemple"), assoc("sushi"), inc("Capone", "Al", "al", "al")], { variantes: ["algue"] }),
    m(4, "bulles", [assoc("champagne", "voisin"), assoc("savon"), inc("avala", "bu", "bu")], { variantes: ["bulle"], famille: ["bullet"] }),
    m(5, "filtre", [syn("tamis"), assoc("café"), inc("fille", "fils", "fi")], { famille: ["filtrer", "filtration", "infiltrer"] }),
  ]),
  moyen("e-578", "Patience au bord de l'eau", "Assis dans sa {1}, il accroche un {2} à l'{3} ; il lance sa {4} et guette le {5} qui s'enfonce.", "la pêche", ["pêche", "peche", "la peche"], [
    m(1, "barque", [syn("canot"), inc("bistrot", "bar", "bar")], { famille: ["embarquer", "barge"] }),
    m(2, "ver", [syn("asticot"), assoc("terre"), inc("rouge", "vert", "ver")], { famille: ["vermine", "vermisseau"] }),
    m(3, "hameçon", [assoc("crochet", "genre"), inc("copain", "ami", "ham", "am")], { variantes: ["hamecon"] }),
    m(4, "ligne", [syn("trait"), inc("matelas", "lit", "li")], { famille: ["aligner", "souligner", "linéaire"] }),
    m(5, "bouchon", [syn("flotteur"), assoc("liège"), inc("chèvre", "bouc", "bou", "bouc")], { famille: ["boucher", "déboucher"] }),
  ]),
  moyen("e-579", "Le temps au mur du salon", "Le {1} oscille ; les {2} tournent sur le {3} ; chaque heure, la {4} sonne et le {5} sort de sa cachette.", "l'horloge", ["horloge", "une horloge", "la pendule", "pendule"], [
    m(1, "balancier", [assoc("funambule", "exemple"), inc("haut", "bas", "ba")], { famille: ["balancer", "balance"] }),
    m(2, "aiguilles", [assoc("couture", "voisin"), assoc("trotteuse"), inc("ou", "et", "ai", "et")], { variantes: ["aiguille"], famille: ["aiguiller", "aiguillon", "aiguillage"] }),
    m(3, "cadran", [assoc("solaire", "paire"), assoc("chiffres"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["encadrer"] }),
    m(4, "cloche", [syn("carillon"), assoc("Pâques"), inc("Soissons", "Clovis", "clo", "clo")], { famille: ["clocher", "clochette"] }),
    m(5, "coucou", [syn("salut"), inc("nuque", "cou", "cou")]),
  ]),
  moyen("e-580", "Escale", "Les {1} s'amarrent au {2} ; la {3} brise la houle ; les {4} déchargent les cargaisons ; le {5} guide les navires vers le bassin.", "le port", ["port", "un port"], [
    m(1, "bateaux", [syn("embarcations"), inc("haut", "bas", "ba")], { variantes: ["bateau"], famille: ["batelier", "batellerie"] }),
    m(2, "quai", [syn("débarcadère"), assoc("Orsay")], { variantes: ["quais"] }),
    m(3, "digue", [syn("jetée"), inc("neuf", "dix", "di")], { famille: ["endiguer"] }),
    m(4, "grues", [assoc("cigognes", "voisin"), assoc("levage")], { variantes: ["grue"] }),
    m(5, "pilote", [syn("aviateur"), inc("face", "pile", "pil")], { famille: ["piloter", "pilotage"] }),
  ]),
  moyen("e-581", "Voie 3, départ imminent", "Au {1}, on achète son {2} ; le {3} siffle ; le {4} s'ébranle ; dans le {5}, chacun cherche sa place.", "la gare", ["gare", "une gare"], [
    m(1, "guichet", [syn("comptoir"), inc("houx", "gui", "gui")], { famille: ["guichetier"] }),
    m(2, "billet", [syn("ticket"), assoc("aller-retour"), inc("Clinton", "Bill", "bi", "bill")], { famille: ["billetterie"] }),
    m(3, "contrôleur", [syn("inspecteur"), inc("pour", "contre", "contr", "contre")], { variantes: ["controleur"], famille: ["contrôler", "contrôle"] }),
    m(4, "train", [assoc("locomotive", "voisin")]),
    m(5, "wagon", [assoc("locomotive", "voisin"), assoc("restaurant"), inc("vient", "va", "wa", "va")], { famille: ["wagonnet"] }),
  ]),
  moyen("e-582", "Vers le sommet à mains nues", "Encordé par son {1}, le grimpeur cherche des {2} sur la {3} ; il plonge ses doigts dans la {4} et tente de se {5} jusqu'au relais.", "l'escalade", ["escalade", "la varappe", "varappe", "l'alpinisme"], [
    m(1, "baudrier", [syn("harnais"), inc("moche", "beau", "bau", "beau")]),
    m(2, "prises", [syn("appuis"), inc("coût", "prix", "pri", "prix")], { variantes: ["prise"] }),
    m(3, "paroi", [syn("cloison"), inc("maman", "papa", "pa")], { variantes: ["parois"] }),
    m(4, "magnésie", [assoc("talc", "voisin"), assoc("lait"), inc("papa", "maman", "ma")], { variantes: ["magnesie"] }),
    m(5, "hisser", [syn("soulever"), assoc("drapeau")], { famille: ["hissage"] }),
  ]),
  moyen("e-583", "Petit noir", "Les {1} torréfiés passent au {2} ; on obtient une fine {3} ; on boit la {4} brûlante, et son {5} embaume la cuisine.", "le café", ["café", "cafe", "un café"], [
    m(1, "grains", [syn("semences"), assoc("sablier")], { variantes: ["grain"], famille: ["granulé", "grainetier"] }),
    m(2, "moulin", [syn("broyeur"), inc("dur", "mou", "mou")], { famille: ["moudre", "moulure", "meunier"] }),
    m(3, "poudre", [syn("poussière"), assoc("canon")], { famille: ["poudrer", "poudrier", "saupoudrer"] }),
    m(4, "tasse", [assoc("soucoupe", "paire"), assoc("thé"), inc("ma", "ta", "ta", "ta")], { famille: ["tassée"] }),
    m(5, "odeur", [syn("senteur"), assoc("sainteté"), inc("fémur", "os", "o", "o")], { variantes: ["odeurs"], famille: ["odorat", "odorant"] }),
  ]),
  moyen("e-584", "Le jardin sous verre", "Sous les {1} vitrés, la {2} reste douce ; on y protège les {3} fragiles et les {4} exotiques ; une bonne {5} évite la moisissure.", "la serre", ["serre", "une serre"], [
    m(1, "châssis", [syn("cadres"), inc("Versailles", "château", "châ", "châ")], { variantes: ["chassis"] }),
    m(2, "température", [assoc("thermomètre", "voisin"), assoc("fièvre"), inc("oncle", "tante", "tem", "tante")], { variantes: ["temperature"], famille: ["tempérer", "tempéré"] }),
    m(3, "semis", [assoc("graines", "voisin"), inc("te", "se", "se")], { famille: ["semer", "semence"] }),
    m(4, "orchidées", [assoc("fleurs", "genre"), assoc("vanille"), inc("argent", "or", "or")], { variantes: ["orchidée", "orchidees"] }),
    m(5, "aération", [syn("ventilation"), assoc("fenêtre")], { variantes: ["aeration"], famille: ["aérer", "air", "aérien"] }),
  ]),
  moyen("e-585", "Croûte dorée, mie tendre", "On pétrit la {1} avec la {2} ; on laisse la pâte au {3} sous un torchon ; on enfourne et l'on obtient une {4} croustillante, qu'on coupe en {5}.", "le pain", ["pain", "du pain"], [
    m(1, "farine", [assoc("blé", "voisin"), inc("mi", "fa", "fa")], { famille: ["fariner", "farineux", "enfariner"] }),
    m(2, "levure", [syn("ferment"), assoc("chimique")], { famille: ["lever", "levain", "levée"] }),
    m(3, "repos", [syn("pause"), assoc("guerrier"), inc("encore", "re", "re")], { famille: ["reposer", "reposant"] }),
    m(4, "baguette", [assoc("ficelle", "voisin"), assoc("magique", "paire"), inc("anneau", "bague", "bag", "bague")]),
    m(5, "tranches", [syn("rondelles"), assoc("jambon")], { variantes: ["tranche"], famille: ["trancher", "tranchant", "tranchée"] }),
  ]),
  moyen("e-586", "Cocorico au lever du jour", "Le {1} chante ; on trait les {2} dans l'{3} ; on ramasse les {4} au poulailler ; le {5} retourne la terre.", "la ferme", ["ferme", "une ferme"], [
    m(1, "coq", [syn("gallinacé"), assoc("vin"), inc("poule", "coq", "coq")], { famille: ["coquelet"] }),
    m(2, "vaches", [assoc("taureaux", "paire"), inc("vient", "va", "va")], { variantes: ["vache"], famille: ["vacher", "vacherie"] }),
    m(3, "étable", [syn("écurie"), inc("hiver", "été", "ét", "ét")], { variantes: ["etable"] }),
    m(4, "œufs", [assoc("omelette", "voisin"), assoc("Pâques"), inc("elles", "eux", "œufs", "eux")], { variantes: ["oeufs", "œuf", "oeuf"] }),
    m(5, "tracteur", [assoc("charrue", "voisin"), assoc("remorque"), inc("Nelson", "Trafalgar", "tra", "tra")], { famille: ["traction", "tracter"] }),
  ]),
  moyen("e-587", "Le petit oiseau va sortir", "On règle l'{1}, on choisit l'{2} ; on presse le {3} ; autrefois, il fallait développer la {4} dans la chambre {5}.", "la photographie", ["photographie", "la photo", "photo"], [
    m(1, "objectif", [syn("but"), assoc("lentille")], { famille: ["objectivité", "objet"] }),
    m(2, "angle", [syn("coin"), assoc("grand"), inc("bissextile", "an", "an", "an")], { famille: ["angulaire", "triangle", "rectangle"] }),
    m(3, "déclencheur", [syn("détonateur"), assoc("bouton"), inc("cube", "dé", "dé")], { variantes: ["declencheur"], famille: ["déclencher", "déclenchement"] }),
    m(4, "pellicule", [syn("film"), inc("seau", "pelle", "pel", "pell")], { variantes: ["pellicules"] }),
    m(5, "noire", [syn("obscure"), assoc("marée"), inc("blanche", "noire", "noire")], { variantes: ["noir"], famille: ["noircir", "noirceur"] }),
  ]),
  moyen("e-588", "L'adresse de Robin des Bois", "Il tend la {1}, encoche la {2} tirée de son {3} ; il vise la {4} et touche le {5}.", "le tir à l'arc", ["tir à l'arc", "tir a l'arc", "l'archer", "archer", "l'archerie"], [
    m(1, "corde", [syn("ficelle"), inc("âme", "corps", "cor", "cor")], { famille: ["cordage", "cordon", "cordelette", "corder"] }),
    m(2, "flèche", [syn("trait"), assoc("Cupidon")], { variantes: ["fleche"], famille: ["fléchette", "fléchage", "flécher"] }),
    m(3, "étui", [syn("gaine"), assoc("lunettes"), inc("hiver", "été", "ét", "ét")], { variantes: ["etui"] }),
    m(4, "cible", [syn("but"), inc("cinq", "six", "ci", "si")], { famille: ["cibler", "ciblage"] }),
    m(5, "centre", [syn("milieu"), inc("avec", "sans", "cen", "sans")], { famille: ["central", "centrer", "concentrer", "centrale"] }),
  ]),
  moyen("e-589", "Le noble art", "Sur le {1}, les {2} protègent les poings ; on échange des {3} ; un {4} au menton, et le voilà au {5}.", "la boxe", ["boxe", "le boxeur", "boxeur"], [
    m(1, "ring", [assoc("cordes", "voisin"), assoc("catch"), inc("basmati", "riz", "ri", "riz")]),
    m(2, "gants", [syn("mitaines"), assoc("moufle", "voisin")], { variantes: ["gant"], famille: ["ganter", "gantier"] }),
    m(3, "coups", [syn("frappes"), inc("nuque", "cou", "cou")], { variantes: ["coup"] }),
    m(4, "crochet", [assoc("uppercut", "voisin"), assoc("tricot"), inc("canine", "croc", "cro", "croc")], { famille: ["crocheter", "croc", "accrocher"] }),
    m(5, "tapis", [syn("moquette"), assoc("volant"), inc("ma", "ta", "ta")], { famille: ["tapisser", "tapisserie", "tapissier"] }),
  ]),
  moyen("e-590", "Géante des mers", "Ce {1} rejette un {2} d'eau ; ses {3} retiennent le {4} ; jadis, la vigie la guettait du haut du {5}.", "la baleine", ["baleine", "une baleine"], [
    m(1, "mammifère", [assoc("vache", "exemple"), assoc("vertébré", "genre"), inc("papa", "maman", "ma")], { variantes: ["mammifere"], famille: ["mammaire", "mamelle"] }),
    m(2, "jet", [syn("giclée"), assoc("privé"), inc("lancer", "jeter", "jet", "jet")], { famille: ["jeter", "jetée", "projet"] }),
    m(3, "fanons", [assoc("lamelles", "voisin"), assoc("bœuf"), inc("mi", "fa", "fa")], { variantes: ["fanon"] }),
    m(4, "plancton", [assoc("krill", "exemple"), assoc("microscopique")]),
    m(5, "mât", [assoc("voile", "voisin"), assoc("cocagne")], { variantes: ["mat"], famille: ["mâture"] }),
  ]),
  moyen("e-591", "L'oiseau de Minerve", "Ce {1} chasse la {2} ; ses {3} perçants voient dans le noir ; il hulule perché sur une {4} ; on dit qu'il symbolise la {5}.", "le hibou", ["hibou", "la chouette", "chouette"], [
    m(1, "rapace", [assoc("aigle", "exemple"), assoc("serres"), inc("surmulot", "rat", "ra", "rat")], { famille: ["rapacité"] }),
    m(2, "nuit", [contraire("jour"), assoc("blanche")], { famille: ["nuitée", "nocturne", "minuit"] }),
    m(3, "yeux", [syn("prunelles"), assoc("bleus")], { variantes: ["œil", "oeil"], famille: ["oculaire", "œillade"] }),
    m(4, "branche", [syn("rameau")], { famille: ["branchage", "brancher", "embranchement"] }),
    m(5, "sagesse", [syn("raison"), assoc("dent"), inc("ta", "sa", "sa")], { famille: ["sage", "sagement"] }),
  ]),
  moyen("e-592", "Le silence des moines", "Dans le {1}, les moines chantent les {2} ; ils prient à la {3} ; ils font vœu de {4} ; la {5} de saint Benoît ordonne leur vie.", "l'abbaye", ["abbaye", "le monastère", "monastère", "monastere"], [
    m(1, "cloître", [assoc("couvent", "voisin"), assoc("arcades"), inc("serrure", "clé", "cl", "cl")], { variantes: ["cloitre"], famille: ["cloîtrer", "cloîtré"] }),
    m(2, "psaumes", [syn("cantiques"), assoc("David")], { variantes: ["psaume"], famille: ["psautier"] }),
    m(3, "chapelle", [syn("oratoire"), inc("souris", "chat", "cha", "chat")], { famille: ["chapelain"] }),
    m(4, "pauvreté", [syn("dénuement"), assoc("chasteté"), inc("derme", "peau", "pau", "peau")], { variantes: ["pauvrete"], famille: ["pauvre", "appauvrir"] }),
    m(5, "règle", [syn("loi"), assoc("équerre"), inc("manta", "raie", "rè", "raie")], { variantes: ["regle"], famille: ["régler", "règlement", "régulier"] }),
  ]),
  moyen("e-593", "Gueules noires", "Il descend au fond du {1} ; sa {2} éclaire la {3} ; il abat le {4} au pic et redoute le {5}.", "le mineur", ["mineur", "la mine", "mine"], [
    m(1, "puits", [assoc("seau", "voisin"), assoc("pétrole"), inc("ensuite", "puis", "puits", "puis")]),
    m(2, "lampe", [syn("lanterne"), assoc("Aladin"), inc("rapide", "lent", "lam", "lent")], { famille: ["lampadaire", "lampion"] }),
    m(3, "galerie", [syn("souterrain"), inc("courtois", "galant", "gal")], { famille: ["galeriste"] }),
    m(4, "charbon", [syn("houille"), inc("tank", "char", "char")], { famille: ["charbonnier", "charbonnage"] }),
    m(5, "grisou", [assoc("méthane", "genre"), assoc("coup"), inc("anthracite", "gris", "gri", "gri")]),
  ]),
  moyen("e-594", "L'atelier sous les combles", "Devant son {1}, il mélange ses {2} ; il trempe son {3} et peint un {4} ; enfin il appose sa {5}.", "le peintre", ["peintre", "la peinture", "peinture"], [
    m(1, "chevalet", [syn("tréteau"), assoc("toile"), inc("perruque", "cheveux", "chev", "chev")]),
    m(2, "pigments", [syn("colorants"), assoc("ocre"), inc("mieux", "pis", "pi", "pis")], { variantes: ["pigment"], famille: ["pigmenter", "pigmentation"] }),
    m(3, "pinceau", [syn("brosse"), inc("vin", "pain", "pin", "pain")], { variantes: ["pinceaux"] }),
    m(4, "portrait", [syn("effigie"), inc("cochon", "porc", "por")], { famille: ["portraitiste", "autoportrait"] }),
    m(5, "signature", [syn("paraphe"), assoc("contrat"), inc("la", "si", "si")], { famille: ["signer", "signataire", "signe"] }),
  ]),
  moyen("e-595", "Marches d'eau", "Sur le {1}, la {2} attend ; le gardien ferme les {3} ; le {4} de l'eau monte, et le bateau passe d'un {5} à l'autre.", "l'écluse", ["écluse", "ecluse", "une écluse"], [
    m(1, "canal", [syn("chenal"), assoc("Midi"), inc("Abel", "Caïn", "ca", "ca")], { variantes: ["canaux"], famille: ["canaliser", "canalisation"] }),
    m(2, "péniche", [syn("chaland"), assoc("Seine"), inc("mémé", "pépé", "pé", "pé")], { variantes: ["peniche"] }),
    m(3, "portes", [syn("battants"), assoc("ouvertes"), inc("cochon", "porc", "por")], { variantes: ["porte"], famille: ["portail", "portier", "portière"] }),
    m(4, "niveau", [syn("hauteur"), assoc("bulle")], { famille: ["niveler", "nivellement"] }),
    m(5, "bassin", [syn("réservoir"), inc("haut", "bas", "ba")], { famille: ["bassine"] }),
  ]),
  moyen("e-596", "Promenade sous les arbres", "Sous les {1}, la {2} tapisse le sol ; les {3} poussent au pied des {4} ; un {5} détale.", "la forêt", ["forêt", "foret", "les bois", "bois"], [
    m(1, "feuillages", [syn("frondaisons"), assoc("automne"), inc("flamme", "feu", "feu", "feu")], { variantes: ["feuillage"], famille: ["feuille", "feuillu"] }),
    m(2, "mousse", [syn("écume"), assoc("lichen"), inc("dur", "mou", "mou")], { famille: ["mousser", "mousseux"] }),
    m(3, "champignons", [assoc("cèpes", "exemple"), assoc("vénéneux"), inc("Élysées", "Champs", "champ", "champ")], { variantes: ["champignon"] }),
    m(4, "chênes", [assoc("glands", "voisin"), inc("maillon", "chaîne", "chênes", "chaîne")], { variantes: ["chêne", "chenes"], famille: ["chênaie"] }),
    m(5, "chevreuil", [assoc("cervidé", "genre"), inc("jument", "cheval", "chev", "chev")], { famille: ["chevrette"] }),
  ]),
  moyen("e-597", "Le Voile de la Mariée", "Le {1} dévale la pente ; il franchit une {2} et tombe en {3} ; l'eau écume au fond du {4} ; une fine {5} s'élève dans la lumière.", "la cascade", ["cascade", "la chute d'eau", "chute d'eau"], [
    m(1, "torrent", [syn("flot"), inc("raison", "tort", "tor")], { famille: ["torrentiel"] }),
    m(2, "falaise", [syn("escarpement"), assoc("Étretat"), inc("mi", "fa", "fa")]),
    m(3, "rideau", [syn("voile"), assoc("théâtre"), inc("pleurer", "rire", "ri")], { variantes: ["rideaux"] }),
    m(4, "gouffre", [syn("abîme"), assoc("Padirac"), inc("saveur", "goût", "gou", "goût")], { famille: ["engouffrer"] }),
    m(5, "brume", [syn("brouillard"), inc("gendre", "bru", "bru")], { famille: ["brumeux", "brumisateur"] }),
  ]),
  moyen("e-598", "Le travail du bois", "Dans son {1}, il découpe les planches à la {2} ; il les assemble avec des {3} et de la {4} ; il passe enfin une couche de {5}.", "le menuisier", ["menuisier", "l'ébéniste", "ébéniste", "la menuiserie"], [
    m(1, "atelier", [syn("échoppe"), assoc("lutins"), inc("arobase", "at", "at")]),
    m(2, "scie", [assoc("égoïne", "exemple"), assoc("musicale"), inc("la", "sci", "si")], { famille: ["scier", "scierie", "sciure"] }),
    m(3, "chevilles", [assoc("poignets", "paire"), inc("perruque", "cheveux", "chev", "chev")], { variantes: ["cheville"] }),
    m(4, "colle", [syn("glu"), assoc("question"), inc("poule", "coq", "co", "coq")], { famille: ["coller", "décoller", "collage"] }),
    m(5, "vernis", [syn("laque"), inc("rouge", "vert", "ver")], { famille: ["vernir", "vernissage"] }),
  ]),
  moyen("e-599", "Douceur du dimanche", "On bat les {1} en neige ; on ajoute le {2} et le {3} fondu ; on verse la pâte dans le {4} ; on décore de {5} confites.", "le gâteau", ["gâteau", "gateau", "la pâtisserie", "pâtisserie"], [
    m(1, "blancs", [assoc("jaunes", "paire"), assoc("meringue"), inc("noirs", "blancs", "blan")], { variantes: ["blanc"], famille: ["blanchir", "blancheur"] }),
    m(2, "sucre", [assoc("sel", "paire"), assoc("canne"), inc("connu", "su", "su")], { famille: ["sucrer", "sucrier", "sucré"] }),
    m(3, "beurre", [assoc("margarine", "voisin")], { famille: ["beurrer", "beurrier"] }),
    m(4, "moule", [syn("forme"), inc("dur", "mou", "mou")], { famille: ["mouler", "moulage"] }),
    m(5, "cerises", [assoc("griottes", "exemple")], { variantes: ["cerise"], famille: ["cerisier"] }),
  ]),
  moyen("e-600", "Balles en l'air", "Sur la {1} du cirque, il lance ses {2} ; il tient en {3} une {4} sur son nez ; le public lui fait une {5}.", "le jongleur", ["jongleur", "l'équilibriste", "équilibriste"], [
    m(1, "piste", [syn("trace"), assoc("danse"), inc("mieux", "pis", "pis")], { famille: ["pister"] }),
    m(2, "quilles", [assoc("bowling", "voisin"), assoc("navire"), inc("Marie-Ange Nardi", "qui", "qui", "qui")], { variantes: ["quille"] }),
    m(3, "équilibre", [syn("aplomb"), inc("cheval", "équidé", "équi", "équi")], { variantes: ["equilibre"], famille: ["équilibrer", "équilibriste", "déséquilibre"] }),
    m(4, "assiette", [syn("plat"), inc("debout", "assis", "assi", "assi")]),
    m(5, "ovation", [syn("acclamation"), assoc("debout"), inc("fémur", "os", "o", "o")], { famille: ["ovationner"] }),
  ]),
];

export const LOT8_ENIGMES_DIFFICILE: Enigme[] = [
  difficile("e-451", "« I have a dream »", "La {1} d'un même mot en {2} de chaque {3} : par ce {4}, l'orateur martèle son {5}. Quelle est cette figure de style ?", "l'anaphore", ["anaphore"], [
    m(1, "répétition", [syn("redite"), inc("do", "ré", "ré")], { variantes: ["repetition"], famille: ["répéter", "répétitif"] }),
    m(2, "tête", [assoc("pieds", "paire"), inc("mes", "tes", "tê", "tes")], { variantes: ["tete"], famille: ["têtu", "entêté", "entête"] }),
    m(3, "phrase", [syn("énoncé"), assoc("ponctuation")], { famille: ["phraser", "paraphrase", "phrasé"] }),
    m(4, "procédé", [syn("technique"), inc("élève", "prof", "pro", "prof")], { variantes: ["procede"], famille: ["procéder", "procédure"] }),
    m(5, "message", [syn("missive"), inc("tes", "mes", "mes")], { famille: ["messager", "messagerie"] }),
  ]),
  difficile("e-452", "L'astre du jour", "Au lieu du {1} propre, on emploie un {2} de mots : l'astre du jour pour le {3} ; ce {4} évite la {5}. Quelle est cette figure de style ?", "la périphrase", ["périphrase", "periphrase"], [
    m(1, "nom", [syn("appellation"), inc("oui", "non", "nom", "non")], { famille: ["nommer", "nominal", "prénom", "surnom"] }),
    m(2, "groupe", [syn("ensemble"), assoc("rock")], { famille: ["grouper", "regrouper", "groupement"] }),
    m(3, "soleil", [assoc("lune", "paire"), inc("fa", "sol", "sol")], { famille: ["solaire", "ensoleillé"] }),
    m(4, "détour", [syn("crochet"), inc("cube", "dé", "dé")], { variantes: ["detour"], famille: ["détourner", "tour", "tourner"] }),
    m(5, "banalité", [syn("platitude"), assoc("quotidien"), inc("haut", "bas", "ba")], { variantes: ["banalite"], famille: ["banal", "banaliser"] }),
  ]),
  difficile("e-453", "Le mal du siècle", "Contre la {1} classique, il exalte la {2} ; il chante la {3}, l'{4} et la {5} des ruines. Quel est ce mouvement ?", "le romantisme", ["romantisme", "les romantiques", "romantique"], [
    m(1, "raison", [syn("logique"), inc("tort", "raison", "raison")], { famille: ["raisonner", "raisonnable", "déraison"] }),
    m(2, "passion", [syn("ardeur"), inc("maman", "papa", "pa")], { famille: ["passionner", "passionnel", "passionné"] }),
    m(3, "nature", [syn("environnement"), assoc("morte"), inc("Kosciusko-Morizet", "Nathalie", "nat", "nat")], { famille: ["naturel", "naturaliste", "naturisme"] }),
    m(4, "amour", [syn("tendresse"), assoc("Cupidon"), inc("copain", "ami", "am", "am")], { famille: ["amoureux", "amourette", "amant"] }),
    m(5, "mélancolie", [syn("spleen"), assoc("Dürer"), inc("tes", "mes", "mé")], { variantes: ["melancolie"], famille: ["mélancolique"] }),
  ]),
  difficile("e-454", "André Breton et ses amis", "Il plonge dans l'{1}, pratique l'écriture {2}, s'inspire du {3}, se fie au {4} et cultive l'{5} noir. Quel est ce mouvement ?", "le surréalisme", ["surréalisme", "surrealisme", "les surréalistes", "surréaliste"], [
    m(1, "inconscient", [syn("refoulé"), assoc("psychanalyse", "voisin"), inc("extérieur", "intérieur", "in", "in")], { famille: ["conscience", "conscient", "inconscience"] }),
    m(2, "automatique", [syn("machinale"), inc("bas", "haut", "au", "au")], { famille: ["automate", "automatisme", "automatiser"] }),
    m(3, "rêve", [syn("songe"), assoc("américain")], { variantes: ["reve"], famille: ["rêver", "rêverie", "rêveur"] }),
    m(4, "hasard", [syn("aléa")], { famille: ["hasardeux", "hasarder"] }),
    m(5, "humour", [syn("drôlerie"), assoc("Desproges"), inc("renifle", "hume", "hum", "hum")], { famille: ["humoriste", "humoristique"] }),
  ]),
  difficile("e-455", "Les caves de Saint-Germain-des-Prés", "Dans un monde {1}, l'homme est condamné à la {2} ; il s'invente par ses {3} et forge seul son {4} ; il éprouve l'{5}. Quelle est cette philosophie ?", "l'existentialisme", ["existentialisme", "existentialiste", "les existentialistes"], [
    m(1, "absurde", [syn("insensé"), inc("curé", "abbé", "ab")], { famille: ["absurdité"] }),
    m(2, "liberté", [syn("indépendance"), inc("matelas", "lit", "li")], { variantes: ["liberte"], famille: ["libre", "libérer", "libération"] }),
    m(3, "choix", [syn("option")], { famille: ["choisir"] }),
    m(4, "destin", [syn("sort"), assoc("Parques"), inc("croquis", "dessin", "des", "des")], { famille: ["destinée", "destiner", "destination"] }),
    m(5, "angoisse", [syn("anxiété"), assoc("Munch"), inc("bissextile", "an", "an", "an")], { famille: ["angoisser", "angoissant", "angoissé"] }),
  ]),
  difficile("e-456", "Les ténèbres contre les Lumières", "Il combat la {1}, brûle les {2}, entretient l'{3} et la {4} ; il redoute l'{5} du peuple. Quelle est cette attitude ?", "l'obscurantisme", ["obscurantisme", "obscurantiste"], [
    m(1, "science", [syn("savoir"), assoc("fiction"), inc("égoïne", "scie", "sci", "scie")], { famille: ["scientifique", "scientisme"] }),
    m(2, "livres", [syn("bouquins"), assoc("sterling"), inc("matelas", "lit", "li")], { variantes: ["livre"], famille: ["livresque", "librairie", "livret"] }),
    m(3, "ignorance", [syn("inculture"), assoc("crasse")], { famille: ["ignorer", "ignorant"] }),
    m(4, "superstition", [syn("croyance"), inc("hyper", "super", "super")], { famille: ["superstitieux"] }),
    m(5, "instruction", [syn("éducation"), assoc("juge"), inc("extérieur", "intérieur", "in", "in")], { famille: ["instruire", "instruit", "instructeur"] }),
  ]),
  difficile("e-457", "Hors de l'Église point de salut", "Il tient ses {1} pour {2}, refuse le {3} et toute {4} ; il impose sa {5}. Quelle est cette attitude ?", "le dogmatisme", ["dogmatisme", "dogmatique", "le dogme", "dogme"], [
    m(1, "certitudes", [syn("convictions"), inc("biche", "cerf", "cert", "cerf")], { variantes: ["certitude"], famille: ["certain", "certifier", "incertitude"] }),
    m(2, "absolues", [syn("totales"), assoc("majorité"), inc("Caïn", "Abel", "ab", "ab")], { variantes: ["absolue", "absolus", "absolu"], famille: ["absolument", "absolutisme"] }),
    m(3, "doute", [syn("hésitation"), inc("aigre", "doux", "dou")], { variantes: ["doutes"], famille: ["douter", "douteux", "redouter"] }),
    m(4, "critique", [syn("objection"), assoc("cinéma"), inc("Munch", "cri", "cri")], { famille: ["critiquer", "criticisme"] }),
    m(5, "doctrine", [syn("théorie"), assoc("Monroe"), inc("toubib", "docteur", "doc", "doc")], { famille: ["doctrinal", "doctrinaire"] }),
  ]),
  difficile("e-458", "Le pouvoir des clercs", "Le {1} gouverne au nom de {2} ; la {3} tient lieu de {4} ; le {5} est un crime. Quel est ce régime ?", "la théocratie", ["théocratie", "theocratie"], [
    m(1, "clergé", [syn("prêtrise"), assoc("soutane"), inc("obscur", "clair", "cler", "clair")], { variantes: ["clerge"], famille: ["clerc", "clérical"] }),
    m(2, "Dieu", [syn("Seigneur"), assoc("Olympe")], { variantes: ["dieu"], famille: ["divin", "déité", "divinité"] }),
    m(3, "religion", [syn("foi"), assoc("Église"), inc("encore", "re", "re")], { famille: ["religieux", "religieuse"] }),
    m(4, "loi", [syn("décret"), assoc("Talion")], { variantes: ["lois"], famille: ["légal", "législation", "légiférer"] }),
    m(5, "blasphème", [syn("sacrilège"), assoc("juron"), inc("méthylène", "bleu", "bl", "bl")], { variantes: ["blaspheme"], famille: ["blasphémer", "blasphématoire"] }),
  ]),
  difficile("e-459", "La planche à billets", "Quand la {1} circule trop, les {2} grimpent, le {3} d'achat s'effrite, l'{4} fond et la {5} centrale relève ses taux. Quel est ce phénomène ?", "l'inflation", ["inflation"], [
    m(1, "monnaie", [syn("argent"), inc("ton", "mon", "mon")], { famille: ["monétaire", "monnayer"] }),
    m(2, "prix", [syn("tarifs"), assoc("Nobel"), inc("coût", "prix", "prix")]),
    m(3, "pouvoir", [syn("puissance"), inc("contre", "pour", "pou")], { famille: ["pouvoirs"] }),
    m(4, "épargne", [syn("économies"), assoc("livret"), inc("blé", "épi", "ép", "épi")], { variantes: ["epargne"], famille: ["épargner", "épargnant"] }),
    m(5, "banque", [assoc("caisse", "voisin"), assoc("guichet")], { famille: ["banquier", "bancaire"] }),
  ]),
  difficile("e-460", "Acheter bas, vendre haut", "L'{1} parie sur la {2} des {3} ; il rêve d'une prompte {4}, au risque du {5}. Quelle est cette pratique ?", "la spéculation", ["spéculation", "speculation", "le spéculateur", "spéculateur"], [
    m(1, "investisseur", [syn("actionnaire"), assoc("placements"), inc("extérieur", "intérieur", "in", "in")], { famille: ["investir", "investissement"] }),
    m(2, "hausse", [syn("montée"), inc("fémur", "os", "hau", "os")], { famille: ["hausser", "haussier", "rehausser"] }),
    m(3, "cours", [syn("leçons"), inc("long", "court", "cours", "court")]),
    m(4, "fortune", [syn("richesse"), inc("faible", "fort", "for")], { famille: ["fortuné", "infortune"] }),
    m(5, "krach", [syn("effondrement"), assoc("boursier"), inc("grenouille", "crapaud", "kra", "cra")]),
  ]),
  difficile("e-461", "Un seul vendeur", "Sans {1}, une seule {2} fixe les {3} ; l'État peut en être {4} ; les {5} n'ont pas le choix. Quelle est cette situation ?", "le monopole", ["monopole"], [
    m(1, "concurrence", [syn("rivalité"), inc("pour", "contre", "con")], { famille: ["concurrent", "concourir", "concurrencer"] }),
    m(2, "entreprise", [syn("société"), assoc("PME"), inc("sortir", "entrer", "entre", "entre")], { famille: ["entreprendre", "entrepreneur"] }),
    m(3, "tarifs", [syn("barèmes"), inc("tôt", "tard", "tar")], { variantes: ["tarif"], famille: ["tarifer", "tarification"] }),
    m(4, "propriétaire", [syn("possesseur"), inc("élève", "prof", "pro", "prof")], { variantes: ["proprietaire"], famille: ["propriété", "approprier"] }),
    m(5, "consommateurs", [syn("clients"), assoc("association"), inc("pour", "contre", "con")], { variantes: ["consommateur"], famille: ["consommer", "consommation"] }),
  ]),
  difficile("e-462", "De l'origine des espèces", "Par la {1} naturelle, seuls les {2} les plus {3} survivent ; les {4} s'accumulent, et l'homme partage un ancêtre avec le {5}. Quelle est cette théorie ?", "l'évolution", ["évolution", "evolution", "l'évolutionnisme", "évolutionnisme", "le darwinisme", "darwinisme"], [
    m(1, "sélection", [syn("tri"), assoc("équipe"), inc("Dion", "Céline", "sél", "cél")], { variantes: ["selection"], famille: ["sélectionner", "sélectif"] }),
    m(2, "individus", [syn("spécimens"), assoc("louche"), inc("extérieur", "intérieur", "in", "in")], { variantes: ["individu"], famille: ["individuel", "individualisme"] }),
    m(3, "aptes", [syn("capables"), assoc("service")], { variantes: ["apte"], famille: ["aptitude", "inapte"] }),
    m(4, "mutations", [syn("transformations"), assoc("génétiques"), inc("Berlin", "mur", "mu", "mu")], { variantes: ["mutation"], famille: ["muter", "mutant"] }),
    m(5, "singe", [assoc("primate", "genre"), inc("quatre", "cinq", "sin", "cinq")], { famille: ["singer", "singerie"] }),
  ]),
  difficile("e-463", "Le vin, la bière et le pain", "Des {1} transforment le {2} en {3} et en {4} carbonique ; ainsi le jus de {5} devient vin. Quel est ce processus ?", "la fermentation", ["fermentation"], [
    m(1, "levures", [assoc("champignons", "genre"), assoc("boulanger")], { variantes: ["levure"], famille: ["lever", "levain"] }),
    m(2, "sucre", [assoc("glucose", "exemple"), assoc("morceau"), inc("connu", "su", "su")], { famille: ["sucrer", "sucrier", "sucré"] }),
    m(3, "alcool", [syn("spiritueux"), assoc("degré"), inc("Capone", "Al", "al", "al")], { famille: ["alcoolique", "alcoolisé"] }),
    m(4, "gaz", [assoc("argon", "exemple")], { famille: ["gazeux", "gazer"] }),
    m(5, "raisin", [assoc("grappe", "voisin"), inc("tort", "raison", "rai", "rai")], { variantes: ["raisins"], famille: ["raisiné"] }),
  ]),
  difficile("e-464", "Les travaux de Becquerel", "Certains {1}, comme ceux de l'{2}, émettent des {3} ; on mesure leur {4} au compteur Geiger ; le {5} dure des millénaires. Quel est ce phénomène ?", "la radioactivité", ["radioactivité", "radioactivite"], [
    m(1, "atomes", [syn("particules"), assoc("crochus"), inc("arobase", "at", "at")], { variantes: ["atome"], famille: ["atomique"] }),
    m(2, "uranium", [assoc("plutonium", "voisin"), assoc("enrichi")]),
    m(3, "rayons", [syn("rais"), assoc("supermarché"), inc("manta", "raie", "ray", "raie")], { variantes: ["rayon"], famille: ["rayonner", "rayonnement"] }),
    m(4, "intensité", [syn("vigueur"), assoc("ampère"), inc("extérieur", "intérieur", "int", "int")], { variantes: ["intensite"], famille: ["intense", "intensifier"] }),
    m(5, "danger", [syn("péril"), inc("molaire", "dent", "dan", "den")], { famille: ["dangereux", "dangerosité"] }),
  ]),
  difficile("e-465", "La pierre de Magnésie", "L'{1} attire le {2} ; l'{3} de la boussole pointe vers le {4} ; la Terre a deux {5}. Quel est ce phénomène ?", "le magnétisme", ["magnétisme", "magnetisme"], [
    m(1, "aimant", [syn("affectueux"), assoc("réfrigérateur"), inc("ouest", "est", "ai", "est")], { famille: ["aimanter", "aimantation", "aimer"] }),
    m(2, "fer", [assoc("acier", "voisin"), assoc("cheval")], { famille: ["ferreux", "ferraille", "ferrer"] }),
    m(3, "aiguille", [assoc("couture", "voisin"), assoc("cadran"), inc("ou", "et", "ai", "et")], { famille: ["aiguiller", "aiguillon"] }),
    m(4, "nord", [syn("septentrion"), inc("sud", "nord", "nord")], { famille: ["nordique", "nordiste"] }),
    m(5, "pôles", [assoc("Arctique", "exemple"), assoc("emploi"), inc("derme", "peau", "pô", "peau")], { variantes: ["pôle", "poles"], famille: ["polaire", "polariser"] }),
  ]),
  difficile("e-466", "Fête de la musique", "Le {1} culmine ; le {2} est le plus long de l'année ; l'{3} commence ; on danse autour des {4} de la Saint-Jean ; puis les nuits se font plus {5}. Quel est ce moment ?", "le solstice", ["solstice", "le solstice d'été", "solstice d'été"], [
    m(1, "soleil", [assoc("lune", "paire"), inc("fa", "sol", "sol")], { famille: ["solaire", "ensoleillé"] }),
    m(2, "jour", [syn("lumière"), inc("nuit", "jour", "jour")], { famille: ["journée", "journal", "toujours"] }),
    m(3, "été", [assoc("saison", "genre"), assoc("indien"), inc("hiver", "été", "été")], { variantes: ["ete"], famille: ["estival"] }),
    m(4, "feux", [syn("flammes"), assoc("artifice"), inc("eau", "feu", "feu")], { variantes: ["feu"] }),
    m(5, "longues", [syn("interminables"), assoc("vue"), inc("court", "long", "lon", "long")], { variantes: ["longue", "long", "longs"], famille: ["longueur", "allonger", "rallonger"] }),
  ]),
  difficile("e-467", "Vos paupières sont lourdes", "Le sujet fixe un {1} qui oscille ; il plonge dans une {2} ; sensible à la {3}, il peut soulager sa {4} ; il ne garde aucun {5} de la séance. Quelle est cette pratique ?", "l'hypnose", ["hypnose", "l'hypnotiseur", "hypnotiseur"], [
    m(1, "pendule", [syn("balancier"), assoc("Foucault"), inc("Peter", "Pan", "pen", "pan")], { famille: ["pendulaire", "pendre"] }),
    m(2, "transe", [syn("extase"), assoc("chamane")]),
    m(3, "suggestion", [syn("conseil"), assoc("boîte"), inc("connu", "su", "su")], { famille: ["suggérer", "suggestif"] }),
    m(4, "douleur", [syn("souffrance"), inc("aigre", "doux", "dou")], { famille: ["douloureux", "endolori"] }),
    m(5, "souvenir", [syn("mémoire"), inc("chat", "souris", "sou")], { famille: ["souvenance", "se souvenir"] }),
  ]),
  difficile("e-468", "Huis clos", "Dans un {1} bloqué entre deux étages, il suffoque ; la {2} l'envahit ; son {3} s'emballe ; il redoute l'{4} et les lieux {5}. Quelle est cette phobie ?", "la claustrophobie", ["claustrophobie", "le claustrophobe", "claustrophobe"], [
    m(1, "ascenseur", [syn("élévateur"), assoc("renvoyer"), inc("frère", "sœur", "seur", "sœur", "fin")], { famille: ["ascension", "ascendant"] }),
    m(2, "panique", [syn("affolement"), inc("maman", "papa", "pa")], { famille: ["paniquer"] }),
    m(3, "cœur", [syn("palpitant"), assoc("artichaut"), inc("Sacré", "Cœur", "cœur", "cœur")], { variantes: ["coeur"], famille: ["cardiaque"] }),
    m(4, "isolement", [syn("réclusion"), inc("Tristan", "Isolde", "isol", "isol")], { famille: ["isoler", "isolé", "isolant"] }),
    m(5, "étroits", [syn("exigus"), assoc("couloir"), inc("hiver", "été", "ét", "ét")], { variantes: ["étroit", "etroits", "étroites"], famille: ["étroitesse", "rétrécir"] }),
  ]),
  difficile("e-469", "Mère Teresa", "Elle fait le {1} de soi, se met au {2} des autres, accepte les {3} sans se {4} ; sa {5} force l'admiration. Quelle est cette vertu ?", "l'abnégation", ["abnégation", "abnegation", "le dévouement", "dévouement"], [
    m(1, "sacrifice", [syn("offrande"), assoc("autel"), inc("ma", "sa", "sa")], { famille: ["sacrifier", "sacrificiel"] }),
    m(2, "service", [syn("assistance"), inc("biche", "cerf", "ser", "cer")], { famille: ["servir", "serviteur", "servante"] }),
    m(3, "privations", [syn("manques"), assoc("rationnement"), inc("coût", "prix", "pri")], { variantes: ["privation"], famille: ["priver", "privé"] }),
    m(4, "plaindre", [syn("geindre"), inc("vide", "plein", "plain", "plein")], { famille: ["plainte", "plaintif"] }),
    m(5, "générosité", [syn("largesse"), assoc("cœur"), inc("Depardieu", "Gérard", "gé", "gé")], { variantes: ["generosite"], famille: ["généreux", "généreusement"] }),
  ]),
  difficile("e-470", "Je ne suis rien", "Sans {1} ni {2}, il connaît ses {3} et reste {4} jusque dans le {5}. Quelle est cette vertu ?", "l'humilité", ["humilité", "humilite", "la modestie"], [
    m(1, "orgueil", [syn("fierté"), assoc("préjugés"), inc("argent", "or", "or")], { famille: ["orgueilleux"] }),
    m(2, "arrogance", [syn("morgue"), assoc("hautain"), inc("septième", "art", "ar", "art")], { famille: ["arrogant"] }),
    m(3, "limites", [syn("bornes"), assoc("vitesse"), inc("matelas", "lit", "li")], { variantes: ["limite"], famille: ["limiter", "illimité", "limitation"] }),
    m(4, "modeste", [syn("effacé"), assoc("Moussorgski")], { famille: ["modestie", "modestement"] }),
    m(5, "succès", [syn("réussite"), inc("connu", "su", "su")], { variantes: ["succes"] }),
  ]),
  difficile("e-471", "Picsou et Harpagon", "Il amasse l'{1}, convoite les {2} d'autrui ; son {3} n'a pas de {4} ; il vendrait son {5} pour un sou. Quel est ce vice ?", "la cupidité", ["cupidité", "cupidite", "le cupide", "cupide"], [
    m(1, "or", [syn("métal"), assoc("lingot"), inc("argent", "or", "or")], { famille: ["doré", "dorure", "dorer"] }),
    m(2, "biens", [syn("possessions"), assoc("immobiliers"), inc("Clinton", "Bill", "bi", "bill")], { variantes: ["bien"] }),
    m(3, "appétit", [syn("faim"), assoc("ogre")], { variantes: ["appetit"], famille: ["appétissant"] }),
    m(4, "fin", [syn("terme"), assoc("mot"), inc("début", "fin", "fin")], { famille: ["final", "finir", "finale"] }),
    m(5, "âme", [syn("esprit"), inc("corps", "âme", "âme")], { variantes: ["ame"] }),
  ]),
  difficile("e-472", "Le corbeau et le renard", "Il multiplie les {1} et les {2} ; ce {3} vit aux dépens de celui qui l'{4} ; il n'attend qu'une {5}. Quel est ce travers ?", "la flagornerie", ["flagornerie", "la flatterie", "flatterie", "le flagorneur", "flagorneur"], [
    m(1, "compliments", [syn("éloges"), inc("pour", "contre", "com", "con")], { variantes: ["compliment"], famille: ["complimenter"] }),
    m(2, "courbettes", [syn("révérences"), inc("long", "court", "cour", "court")], { variantes: ["courbette"], famille: ["courber", "courbe"] }),
    m(3, "courtisan", [syn("adulateur"), assoc("Versailles"), inc("long", "court", "cour", "court")], { famille: ["courtiser", "courtisane", "cour"] }),
    m(4, "écoute", [assoc("oreille", "voisin"), assoc("casque"), inc("Umberto", "Eco", "éc", "éco")], { variantes: ["ecoute"], famille: ["écouter", "écouteur"] }),
    m(5, "récompense", [syn("gratification"), assoc("mérite"), inc("do", "ré", "ré")], { variantes: ["recompense"], famille: ["récompenser"] }),
  ]),
  difficile("e-473", "Bof...", "Sans {1} ni {2}, il reste {3} à tout ; rien n'éveille son {4} ; on le dit {5}. Quel est cet état ?", "l'apathie", ["apathie", "l'apathique", "apathique", "l'indolence"], [
    m(1, "énergie", [syn("dynamisme"), assoc("solaire"), inc("ou", "et", "é", "et")], { variantes: ["energie"], famille: ["énergique", "énergétique"] }),
    m(2, "envie", [syn("désir"), assoc("jalousie"), inc("bissextile", "an", "en", "an")], { famille: ["envier", "envieux"] }),
    m(3, "indifférent", [syn("insensible"), assoc("froid"), inc("extérieur", "intérieur", "in", "in")], { variantes: ["indifferent"], famille: ["différence", "indifférence", "différent"] }),
    m(4, "intérêt", [syn("attrait"), inc("extérieur", "intérieur", "int", "int")], { variantes: ["interet"], famille: ["intéresser", "intéressant"] }),
    m(5, "amorphe", [syn("avachi"), inc("copain", "ami", "am", "am")]),
  ]),
  difficile("e-474", "La peur de l'autre", "Il se méfie de l'{1}, rejette les {2}, veut fermer les {3} ; nourri de {4}, il prône le {5} sur soi. Quelle est cette attitude ?", "la xénophobie", ["xénophobie", "xenophobie", "le xénophobe", "xénophobe"], [
    m(1, "étranger", [syn("inconnu"), assoc("Camus"), inc("hiver", "été", "ét", "ét")], { variantes: ["etranger"], famille: ["étrange", "étrangeté"] }),
    m(2, "immigrés", [syn("migrants"), assoc("clandestins"), inc("Brabançonne", "hymne", "im", "hym")], { variantes: ["immigré", "immigres"], famille: ["immigration", "émigré", "immigrer"] }),
    m(3, "frontières", [syn("lisières"), inc("tempe", "front", "fron", "fron")], { variantes: ["frontière", "frontieres"], famille: ["frontalier"] }),
    m(4, "préjugés", [syn("stéréotypes"), inc("champs", "prés", "pré")], { variantes: ["préjugé", "prejuges"], famille: ["juger", "jugement"] }),
    m(5, "repli", [syn("retraite"), assoc("identitaire"), inc("encore", "re", "re")], { famille: ["replier", "plier"] }),
  ]),
  difficile("e-475", "Le village global", "Le {1} traverse les {2} ; les {3} se délocalisent ; les {4} réagissent d'un bout à l'autre de la {5}. Quel est ce phénomène ?", "la mondialisation", ["mondialisation"], [
    m(1, "commerce", [syn("négoce"), assoc("équitable"), inc("ressemble", "comme", "comm", "comme")], { famille: ["commercial", "commerçant"] }),
    m(2, "océans", [syn("mers"), assoc("Pacifique"), inc("bas", "haut", "o", "au")], { variantes: ["océan", "oceans"], famille: ["océanique"] }),
    m(3, "usines", [syn("fabriques"), assoc("cheminées")], { variantes: ["usine"], famille: ["usinage", "usiner"] }),
    m(4, "marchés", [syn("foires"), inc("lundi", "mardi", "mar")], { variantes: ["marché", "marches"], famille: ["marchand", "marchander"] }),
    m(5, "planète", [assoc("astre", "genre"), assoc("bleue"), inc("assiette", "plat", "pla", "plat")], { variantes: ["planete"], famille: ["planétaire"] }),
  ]),
];
