import type { Brique, Difficulte, Enigme, MotEnigme } from "../engine/types";
import { assoc, contraire, inc, syn } from "./briques";

/**
 * Lot 7 : 25 énigmes de niveau moyen (e-551 à e-575) et 25 de niveau difficile (e-376 à e-400), rédigées par
 * Claude, à relire (version 2026-11-15). Rédaction selon docs/brief-redaction.md, règles A à L comprises :
 * un mot par brique, 1re brique synonyme, contraire ou association forte, incitation quand plusieurs mots
 * conviennent encore, texte qui dit ce qu'on cherche.
 */
const VERSION = "2026-11-15";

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

export const LOT7_ENIGMES_MOYEN: Enigme[] = [
  moyen("e-551", "Jouet des airs", "Sur la {1}, l'enfant tient la {2} ; porté par le {3}, le losange de {4} danse au-dessus des {5}.", "le cerf-volant", ["cerf-volant", "cerf volant", "un cerf-volant"], [
    m(1, "plage", [assoc("sable", "voisin"), assoc("parasol"), inc("assiette", "plat", "pla", "plat")], { famille: ["plagiste"] }),
    m(2, "ficelle", [syn("cordelette"), inc("fille", "fils", "fi", "fi")], { famille: ["ficeler"] }),
    m(3, "vent", [syn("brise"), inc("acheter", "vendre", "ven", "ven")], { famille: ["venteux", "venter", "éventail"] }),
    m(4, "toile", [syn("tissu"), inc("moi", "toi", "toi")], { famille: ["toilette", "entoiler"] }),
    m(5, "dunes", [assoc("Pilat", "exemple"), assoc("désert"), inc("Dupont", "Dupond", "du", "du")], { variantes: ["dune"] }),
  ]),
  moyen("e-552", "Vaisseau de pierre", "Sous la {1} gothique, la {2} s'étire jusqu'au {3} ; les {4} filtrent la lumière ; la façade est flanquée de deux {5}.", "la cathédrale", ["cathédrale", "cathedrale", "une cathédrale"], [
    m(1, "voûte", [syn("coupole"), inc("nous", "vous", "vou", "vous")], { variantes: ["voute"], famille: ["voûté", "voûter"] }),
    m(2, "nef", [assoc("transept", "voisin")]),
    m(3, "chœur", [assoc("stalles", "voisin"), assoc("chant"), inc("Sacré", "Cœur", "chœur", "cœur")], { variantes: ["choeur"], famille: ["choral", "chorale", "choriste"] }),
    m(4, "vitraux", [syn("verrières"), assoc("Chartres"), inc("mort", "vie", "vi", "vie")], { variantes: ["vitrail"], famille: ["vitre", "vitrier", "vitrine"] }),
    m(5, "tours", [syn("clochers"), assoc("Babel"), inc("Eiffel", "tour", "tour")], { variantes: ["tour"], famille: ["tourelle"] }),
  ]),
  moyen("e-553", "Quarante-deux kilomètres", "Au coup de {1}, des milliers de {2} s'élancent ; il faut de l'{3} pour tenir la {4} jusqu'à la {5} finale.", "le marathon", ["marathon", "un marathon"], [
    m(1, "pistolet", [syn("revolver"), assoc("départ"), inc("mieux", "pis", "pis")], { famille: ["pistole"] }),
    m(2, "coureurs", [syn("athlètes"), inc("long", "court", "cour", "court")], { variantes: ["coureur"], famille: ["courir", "course", "courant"] }),
    m(3, "endurance", [syn("résistance"), assoc("fond"), inc("bissextile", "an", "en", "an")], { famille: ["endurer", "endurant", "durer"] }),
    m(4, "distance", [syn("éloignement"), inc("neuf", "dix", "di")], { famille: ["distant", "distancer"] }),
    m(5, "médaille", [syn("décoration"), assoc("podium"), inc("tes", "mes", "mé")], { variantes: ["medaille"], famille: ["médaillé", "médaillon"] }),
  ]),
  moyen("e-554", "Les frères d'Annonay", "Dans la {1} d'osier, on allume le {2} ; l'{3} chaud gonfle l'{4} ; et l'on s'élève au gré du {5}.", "la montgolfière", ["montgolfière", "montgolfiere", "une montgolfière"], [
    m(1, "nacelle", [syn("panier"), assoc("dirigeable"), inc("poivre", "sel", "celle", "sel", "fin")]),
    m(2, "brûleur", [syn("réchaud"), assoc("propane"), inc("gendre", "bru", "bru")], { variantes: ["bruleur"], famille: ["brûler", "brûlure", "brûlant"] }),
    m(3, "air", [syn("atmosphère"), assoc("respirer")], { famille: ["aérer", "aérien", "aération"] }),
    m(4, "enveloppe", [syn("pli"), assoc("timbre"), inc("bissextile", "an", "en", "an")], { famille: ["envelopper", "développer"] }),
    m(5, "vent", [syn("bise"), inc("acheter", "vendre", "ven", "ven")], { famille: ["venteux", "venter", "éventail"] }),
  ]),
  moyen("e-555", "Vingt mille lieues", "Le {1} perce la surface ; on arme les {2} ; dans sa {3} d'acier, l'{4} vit des semaines en {5}.", "le sous-marin", ["sous-marin", "sous marin", "un sous-marin"], [
    m(1, "périscope", [assoc("lunette", "genre"), inc("mère", "père", "pér", "pèr")], { variantes: ["periscope"], famille: ["télescope", "microscope"] }),
    m(2, "torpilles", [assoc("obus"), assoc("poisson"), inc("raison", "tort", "tor")], { variantes: ["torpille"], famille: ["torpiller", "torpilleur"] }),
    m(3, "coque", [syn("carène"), assoc("œuf"), inc("poule", "coq", "co", "coq")], { famille: ["coquille", "coquillage"] }),
    m(4, "équipage", [syn("matelots"), assoc("commandant"), inc("cheval", "équidé", "équi", "équi")], { variantes: ["equipage"], famille: ["équipe", "équiper", "équipement"] }),
    m(5, "plongée", [syn("immersion"), inc("saturnisme", "plomb", "plon", "plomb")], { variantes: ["plongee"], famille: ["plonger", "plongeur", "plongeon"] }),
  ]),
  moyen("e-556", "L'antre de Vulcain", "Sur l'{1}, le {2} frappe le {3} rougi ; le {4} attise les braises et les {5} jaillissent.", "la forge", ["forge", "une forge"], [
    m(1, "enclume", [assoc("étau", "voisin"), assoc("oreille"), inc("bissextile", "an", "en", "an")]),
    m(2, "marteau", [syn("maillet"), inc("lundi", "mardi", "mar")], { famille: ["marteler", "martèlement"] }),
    m(3, "fer", [assoc("acier", "voisin"), assoc("repasser")], { famille: ["ferreux", "ferrer", "ferraille", "ferronnier"] }),
    m(4, "soufflet", [syn("gifle"), inc("chat", "souris", "sou")], { famille: ["souffler", "souffle", "souffleur"] }),
    m(5, "étincelles", [syn("flammèches"), assoc("silex"), inc("hiver", "été", "ét", "ét")], { variantes: ["étincelle", "etincelles"], famille: ["étinceler", "étincelant"] }),
  ]),
  moyen("e-557", "Les trois coups", "Le {1} se lève ; sur la {2}, les {3} entrent ; une longue {4}, et la salle croule sous les {5}.", "le théâtre", ["théâtre", "theatre", "le theatre"], [
    m(1, "rideau", [syn("voilage"), inc("pleurer", "rire", "ri")], { famille: ["rideaux"] }),
    m(2, "scène", [syn("planches"), assoc("ménage"), inc("connaît", "sait", "scè", "sè")], { variantes: ["scene"], famille: ["scénique", "scénario", "metteur"] }),
    m(3, "comédiens", [syn("acteurs"), assoc("troupe"), inc("poule", "coq", "co", "coq")], { variantes: ["comédien", "comediens"], famille: ["comédie", "comique"] }),
    m(4, "tirade", [syn("monologue"), assoc("Cyrano"), inc("tac", "tic", "ti", "tic")], { famille: ["tirer"] }),
    m(5, "applaudissements", [syn("ovation"), assoc("bravo")], { variantes: ["applaudissement"], famille: ["applaudir", "applaudimètre"] }),
  ]),
  moyen("e-558", "Le danger des cimes", "Une {1} trop lourde sur une {2} raide : une {3} se détache et emporte des {4} ; les {5} sondent le manteau blanc.", "l'avalanche", ["avalanche", "une avalanche"], [
    m(1, "neige", [syn("poudreuse"), assoc("flocons")], { famille: ["neiger", "enneigé", "enneigement"] }),
    m(2, "pente", [syn("inclinaison"), assoc("versant"), inc("Peter", "Pan", "pen", "pan")], { famille: ["pentu", "pendre"] }),
    m(3, "plaque", [syn("dalle"), assoc("immatriculation"), inc("assiette", "plat", "pla", "plat")], { famille: ["plaquer", "plaquette", "placage"] }),
    m(4, "skieurs", [assoc("snowboardeurs", "voisin")], { variantes: ["skieur"], famille: ["ski", "skier"] }),
    m(5, "secouristes", [syn("sauveteurs"), assoc("brancard"), inc("te", "se", "se")], { variantes: ["secouriste"], famille: ["secours", "secourir", "secourisme"] }),
  ]),
  moyen("e-559", "Flux et reflux", "Un fort {1} annonce l'événement : la mer {2} loin et découvre le {3}, où l'on ramasse des {4} ; mais gare au {5} quand elle revient.", "la marée", ["marée", "maree", "les marées"], [
    m(1, "coefficient", [syn("multiplicateur"), assoc("bac"), inc("poule", "coq", "co", "coq")], { famille: ["coefficients"] }),
    m(2, "descend", [syn("baisse"), contraire("monte")], { famille: ["descendre", "descente", "descendant"] }),
    m(3, "sable", [assoc("plage", "voisin"), inc("laser", "sabre", "sab", "sabre")], { famille: ["sablier", "sableux", "ensabler"] }),
    m(4, "coquillages", [assoc("bigorneaux", "exemple"), inc("poule", "coq", "coq")], { variantes: ["coquillage"], famille: ["coquille", "coque"] }),
    m(5, "courant", [syn("flux"), assoc("électrique"), inc("nuque", "cou", "cou")], { famille: ["courir", "courante", "coureur"] }),
  ]),
  moyen("e-560", "Pâte molle, croûte fleurie", "Le {1} tourne grâce à la {2} ; on égoutte le {3} dans des moules ; le {4} fait son œuvre dans la {5} fraîche.", "le fromage", ["fromage", "un fromage"], [
    m(1, "lait", [assoc("vache", "voisin"), assoc("biberon"), inc("beau", "laid", "lai", "laid")], { famille: ["laitier", "laitage", "allaiter", "lacté"] }),
    m(2, "présure", [assoc("enzyme", "genre"), inc("champs", "prés", "pré")], { variantes: ["presure"] }),
    m(3, "caillé", [syn("coagulé"), assoc("sang"), inc("perdrix", "caille", "cail", "caille")], { variantes: ["caille"], famille: ["cailler", "caillot"] }),
    m(4, "temps", [syn("durée"), inc("oncle", "tante", "temps", "tante")], { famille: ["temporel", "temporaire"] }),
    m(5, "cave", [syn("cellier"), assoc("vin"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["caveau", "caverne"] }),
  ]),
  moyen("e-561", "Septembre en Bourgogne", "On coupe les {1} au {2}, on les jette dans la {3} ; au {4}, le jus coule, puis il fermente en {5}.", "la vendange", ["vendange", "vendanges", "les vendanges"], [
    m(1, "grappes", [assoc("raisin", "voisin"), inc("foie", "gras", "gra", "gras")], { variantes: ["grappe"], famille: ["grappiller", "grappin"] }),
    m(2, "sécateur", [syn("cisailles"), assoc("rosier"), inc("mes", "ses", "sé", "ses")], { variantes: ["secateur"] }),
    m(3, "hotte", [assoc("cheminée", "voisin"), assoc("Noël"), inc("fémur", "os", "ho", "o")]),
    m(4, "pressoir", [assoc("cidre"), inc("loin", "près", "pres", "près")], { famille: ["presser", "presse", "pression"] }),
    m(5, "cuve", [syn("citerne"), assoc("fioul"), inc("Havane", "Cuba", "cu", "cu")], { famille: ["cuvée", "cuvette", "cuver"] }),
  ]),
  moyen("e-562", "La lance et l'écu", "Revêtu de son {1}, monté sur son {2}, il brille au {3} ; son {4} l'assiste ; il porte les couleurs de sa {5}.", "le chevalier", ["chevalier", "un chevalier"], [
    m(1, "armure", [syn("cuirasse"), assoc("heaume"), inc("septième", "art", "ar", "art")], { famille: ["arme", "armer", "armée"] }),
    m(2, "destrier", [syn("coursier"), assoc("galop"), inc("croquis", "dessin", "des", "des")]),
    m(3, "tournoi", [syn("joute"), inc("Eiffel", "tour", "tour")], { famille: ["tourner", "tour"] }),
    m(4, "écuyer", [assoc("valet", "voisin"), assoc("Saumur"), inc("Umberto", "Eco", "éc", "éco")], { variantes: ["ecuyer"], famille: ["écurie", "écu"] }),
    m(5, "dame", [syn("demoiselle"), assoc("échecs")], { famille: ["madame", "damer"] }),
  ]),
  moyen("e-563", "Trois minutes pour un œuf", "Les {1} glissent d'une {2} à l'autre par un {3} étroit ; quand tout est tombé, on le {4} : c'est l'image du {5} qui passe.", "le sablier", ["sablier", "un sablier"], [
    m(1, "grains", [syn("particules"), assoc("chapelet")], { variantes: ["grain"], famille: ["granulé", "grainetier"] }),
    m(2, "ampoule", [assoc("lampe", "voisin"), assoc("cloque"), inc("volt", "ampère", "amp", "amp")]),
    m(3, "goulot", [syn("col"), assoc("bouteille"), inc("saveur", "goût", "gou", "goût")], { famille: ["goulet", "goulée", "gueule"] }),
    m(4, "retourne", [syn("renverse"), assoc("veste"), inc("encore", "re", "re")], { famille: ["retourner", "retour", "tourner"] }),
    m(5, "temps", [syn("durée"), inc("oncle", "tante", "temps", "tante")], { famille: ["temporel", "temporaire"] }),
  ]),
  moyen("e-564", "Égypte éternelle", "Ce {1} géant abrite le {2} du {3} ; des milliers de {4} hissèrent ses {5} de calcaire.", "la pyramide", ["pyramide", "une pyramide", "les pyramides"], [
    m(1, "tombeau", [syn("sépulture"), inc("mon", "ton", "tom", "ton")], { famille: ["tombe", "outre-tombe"] }),
    m(2, "sarcophage", [syn("cercueil"), assoc("momie"), inc("ta", "sa", "sa")]),
    m(3, "pharaon", [syn("roi"), inc("mi", "fa", "pha", "fa")], { variantes: ["pharaons"], famille: ["pharaonique"] }),
    m(4, "bâtisseurs", [syn("constructeurs"), assoc("cathédrales"), inc("haut", "bas", "bâ", "bas")], { variantes: ["bâtisseur", "batisseurs"], famille: ["bâtir", "bâtiment", "bâtisse"] }),
    m(5, "blocs", [syn("pierres"), assoc("Lego"), inc("méthylène", "bleu", "bl", "bl")], { variantes: ["bloc"], famille: ["bloquer", "blocage"] }),
  ]),
  moyen("e-565", "La fête foraine", "Sur le {1} qui tourne, les {2} de bois montent et descendent ; la {3} joue ; l'enfant tente d'attraper le {4} pour gagner un {5} gratuit.", "le carrousel", ["carrousel", "le manège", "manège", "manege"], [
    m(1, "plateau", [syn("estrade"), assoc("fromages"), inc("assiette", "plat", "pla", "plat")], { famille: ["plat", "plateaux"] }),
    m(2, "chevaux", [syn("montures"), inc("perruque", "cheveux", "chev", "chev")], { variantes: ["cheval"], famille: ["chevalin", "chevalier", "chevaucher"] }),
    m(3, "musique", [syn("mélodie"), assoc("solfège"), inc("Berlin", "mur", "mu", "mu")], { famille: ["musical", "musicien"] }),
    m(4, "pompon", [assoc("bonnet", "voisin"), assoc("marin"), inc("Avignon", "pont", "pom", "pont")], { famille: ["pomponner"] }),
    m(5, "tour", [syn("rotation"), inc("Eiffel", "tour", "tour")], { famille: ["tourner", "tournée", "tourelle"] }),
  ]),
  moyen("e-566", "Grasse", "Dans un {1} de cristal, une {2} de rose ; ses {3} de tête s'envolent ; un {4} l'a composé ; il laisse un {5} derrière lui.", "le parfum", ["parfum", "un parfum"], [
    m(1, "flacon", [syn("fiole"), inc("Wallon", "Flamand", "fla", "fla")], { famille: ["flasque"] }),
    m(2, "essence", [syn("carburant"), assoc("pompe"), inc("ou", "et", "e", "et")], { famille: ["essentiel", "essentiellement"] }),
    m(3, "notes", [assoc("partition", "voisin"), assoc("bulletin"), inc("sud", "nord", "no", "no")], { variantes: ["note"], famille: ["noter", "notation"] }),
    m(4, "nez", [assoc("bouche", "voisin"), assoc("Pinocchio")], { famille: ["nasal", "naseau"] }),
    m(5, "sillage", [syn("trace"), assoc("bateau"), inc("la", "si", "si")], { famille: ["sillon", "sillonner"] }),
  ]),
  moyen("e-567", "Au bout du monde, tout en haut", "Cette immense étendue de {1} flotte sur l'{2} ; l'{3} blanc y chasse le {4} ; mais le {5} la fait fondre.", "la banquise", ["banquise"], [
    m(1, "glace", [syn("miroir"), assoc("vanille"), inc("tocsin", "glas", "gla", "glas")], { famille: ["glacier", "glacial", "glacer", "glaçon"] }),
    m(2, "océan", [assoc("Pacifique", "exemple"), assoc("vagues"), inc("bas", "haut", "o", "au")], { variantes: ["ocean"], famille: ["océanique", "océanographie"] }),
    m(3, "ours", [assoc("grizzli", "exemple"), assoc("miel"), inc("et", "ou", "ou", "ou")], { famille: ["ourson", "nounours", "ourse"] }),
    m(4, "phoque", [assoc("otarie", "voisin"), assoc("Bardot")]),
    m(5, "réchauffement", [assoc("climatique"), contraire("refroidissement")], { variantes: ["rechauffement"], famille: ["réchauffer", "chauffer", "chaud", "chaleur"] }),
  ]),
  moyen("e-568", "Le dimanche matin", "Sur les {1}, les {2} disposent leurs {3} de fruits ; on pèse sur la {4} et l'on rend la {5}.", "le marché", ["marché", "marche", "un marché"], [
    m(1, "étals", [syn("éventaires"), assoc("boucher"), inc("hiver", "été", "ét", "ét")], { variantes: ["étal", "etals"], famille: ["étaler", "étalage"] }),
    m(2, "maraîchers", [syn("jardiniers"), inc("lundi", "mardi", "mar")], { variantes: ["maraîcher", "maraichers"], famille: ["marais"] }),
    m(3, "cageots", [syn("caisses"), assoc("clémentines"), inc("Abel", "Caïn", "ca", "ca")], { variantes: ["cageot"], famille: ["cage"] }),
    m(4, "balance", [syn("bascule"), assoc("zodiaque"), inc("haut", "bas", "ba")], { famille: ["balancer", "balancier", "équilibre"] }),
    m(5, "monnaie", [syn("pièces"), inc("ton", "mon", "mon")], { famille: ["monétaire", "monnayer"] }),
  ]),
  moyen("e-569", "Bel canto", "Sur un {1} en italien, la {2} et le {3} s'aiment ; l'{4} joue dans la fosse ; au dernier {5}, tout finit mal.", "l'opéra", ["opéra", "opera", "un opéra"], [
    m(1, "livret", [syn("carnet"), assoc("épargne"), inc("matelas", "lit", "li")], { famille: ["livre", "livresque"] }),
    m(2, "soprano", [assoc("alto", "voisin"), assoc("cantatrice"), inc("pelle", "seau", "so", "seau")], {}),
    m(3, "ténor", [assoc("baryton", "voisin"), assoc("barreau"), inc("ses", "tes", "té", "tes")], { variantes: ["tenor"] }),
    m(4, "orchestre", [syn("formation"), inc("argent", "or", "or")], { famille: ["orchestrer", "orchestration"] }),
    m(5, "acte", [assoc("scène", "voisin"), assoc("Whoopi Goldberg", "autre")], { famille: ["acteur", "action", "agir"] }),
  ]),
  moyen("e-570", "Silence, on lit", "Sur les {1}, des milliers d'{2} attendent leurs {3} ; avec sa {4}, chacun emprunte pour un mois ; gare à l'{5} si on rend en retard !", "la bibliothèque", ["bibliothèque", "bibliotheque"], [
    m(1, "rayonnages", [syn("étagères"), assoc("supermarché"), inc("manta", "raie", "ray", "raie")], { variantes: ["rayonnage"], famille: ["rayon"] }),
    m(2, "ouvrages", [syn("livres"), assoc("chantier"), inc("ferme", "ouvre", "ouvr", "ouvr")], { variantes: ["ouvrage"], famille: ["ouvrier", "œuvre", "ouvrer"] }),
    m(3, "lecteurs", [syn("liseurs"), assoc("DVD"), inc("beau", "laid", "le", "lai")], { variantes: ["lecteur"], famille: ["lire", "lecture"] }),
    m(4, "carte", [assoc("menu", "voisin"), assoc("vitale"), inc("bus", "car", "car")], { famille: ["carton", "cartable"] }),
    m(5, "amende", [syn("contravention")]),
  ]),
  moyen("e-571", "Le savetier", "Il remplace les {1} et les {2} usés, coud le {3}, étale la {4} ; il reproduit même vos {5}. Quel est son métier ?", "le cordonnier", ["cordonnier", "un cordonnier"], [
    m(1, "semelles", [assoc("chaussures", "voisin"), assoc("crêpe"), inc("te", "se", "se")], { variantes: ["semelle"], famille: ["ressemeler"] }),
    m(2, "talons", [assoc("aiguilles", "paire"), assoc("Achille"), inc("ma", "ta", "ta")], { variantes: ["talon"], famille: ["talonner", "talonnette"] }),
    m(3, "cuir", [syn("peau"), inc("cru", "cuit", "cui", "cui")], { famille: ["cuirasse", "cuirassé", "cuirassier"] }),
    m(4, "colle", [syn("glu"), assoc("tube"), inc("poule", "coq", "co", "coq")], { famille: ["coller", "décoller", "collage"] }),
    m(5, "clés", [assoc("serrure", "paire"), assoc("trousseau")], { variantes: ["clefs", "clé", "clef", "cles"] }),
  ]),
  moyen("e-572", "Coup de tabac", "Les {1} arrachent les {2} ; la {3} est démontée ; les {4} restent au port ; on compte les {5} au matin.", "la tempête", ["tempête", "tempete", "l'ouragan", "ouragan"], [
    m(1, "rafales", [syn("bourrasques"), assoc("mitraillette"), inc("surmulot", "rat", "ra", "rat")], { variantes: ["rafale"] }),
    m(2, "tuiles", [assoc("ardoises", "voisin"), assoc("toit"), inc("je", "tu", "tu")], { variantes: ["tuile"], famille: ["tuilier", "tuilerie"] }),
    m(3, "mer", [syn("océan"), inc("père", "mère", "mer", "mèr")], { famille: ["marin", "maritime", "amerrir"] }),
    m(4, "bateaux", [syn("navires"), inc("haut", "bas", "ba")], { variantes: ["bateau"], famille: ["batelier", "batellerie"] }),
    m(5, "dégâts", [syn("dommages"), assoc("assurance"), inc("cube", "dé", "dé")], { variantes: ["degats", "dégât"] }),
  ]),
  moyen("e-573", "Toiles de maître", "Dans les {1}, les {2} veillent sur les {3} ; un {4} commente les œuvres ; à la sortie, la {5} vend des cartes postales.", "le musée", ["musée", "musee", "un musée"], [
    m(1, "salles", [syn("pièces"), inc("propre", "sale", "sal", "sal")], { variantes: ["salle"] }),
    m(2, "gardiens", [syn("surveillants"), inc("train", "gare", "gar")], { variantes: ["gardien"], famille: ["garder", "garde", "garderie"] }),
    m(3, "tableaux", [syn("peintures"), assoc("noir"), inc("chaise", "table", "tabl", "table")], { variantes: ["tableau"], famille: ["table", "tablette"] }),
    m(4, "guide", [assoc("Michelin", "marque"), assoc("scout"), inc("houx", "gui", "gui")], { famille: ["guider", "guidon", "guidage"] }),
    m(5, "boutique", [syn("magasin"), assoc("souvenirs"), inc("chèvre", "bouc", "bou", "bouc")], { famille: ["boutiquier"] }),
  ]),
  moyen("e-574", "Cabosse", "On fait sécher les {1}, on broie le {2}, on coule la {3}, on la casse en {4} ; à Pâques, on en fait des {5}.", "le chocolat", ["chocolat", "du chocolat"], [
    m(1, "fèves", [assoc("haricots", "voisin"), assoc("galette"), inc("Clochette", "fée", "fè", "fée")], { variantes: ["fève", "feves"] }),
    m(2, "cacao", [assoc("Banania", "marque"), assoc("beurre"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["cacaoyer", "cacaotier"] }),
    m(3, "tablette", [syn("étagère"), inc("chaise", "table", "tabl", "table")], { famille: ["table", "tableau"] }),
    m(4, "carrés", [assoc("losanges"), assoc("Hermès"), inc("bus", "car", "car")], { variantes: ["carré", "carres"], famille: ["carrelage", "carreau", "quadrilatère"] }),
    m(5, "œufs", [assoc("poule", "paire"), inc("elles", "eux", "œufs", "eux")], { variantes: ["œuf", "oeufs", "oeuf"], famille: ["ovale", "ovule"] }),
  ]),
  moyen("e-575", "Cité de cire", "La {1} pond ; les {2} butinent ; dans les {3}, elles stockent le nectar et la {4} ; au printemps, un {5} s'envole.", "la ruche", ["ruche", "une ruche"], [
    m(1, "reine", [syn("souveraine"), inc("roi", "reine", "reine")], { famille: ["règne", "régner", "royal"] }),
    m(2, "ouvrières", [syn("travailleuses"), inc("ferme", "ouvre", "ouvr", "ouvr")], { variantes: ["ouvrière", "ouvrieres"], famille: ["ouvrier", "ouvrage", "œuvre"] }),
    m(3, "alvéoles", [assoc("hexagones", "voisin"), assoc("poumons"), inc("Capone", "Al", "al", "al")], { variantes: ["alvéole", "alveoles"], famille: ["alvéolaire"] }),
    m(4, "gelée", [syn("givre"), assoc("royale"), inc("tu", "je", "ge", "je")], { variantes: ["gelee"], famille: ["geler", "gel", "congeler"] }),
    m(5, "essaim", [syn("nuée"), assoc("sauterelles"), inc("ou", "et", "e", "et")], { famille: ["essaimer"] }),
  ]),
];

export const LOT7_ENIGMES_DIFFICILE: Enigme[] = [
  difficile("e-376", "Penser aux autres", "Préférer le bien du {1} au sien, jusqu'à l'{2} ; les {3} en vivent l'idéal, au mépris de tout {4} ; c'est le contraire de l'{5}. Quelle est cette disposition ?", "l'altruisme", ["altruisme", "altruiste", "l'altruiste"], [
    m(1, "prochain", [syn("suivant"), inc("élève", "prof", "pro", "prof")], { famille: ["proche", "prochainement", "approcher"] }),
    m(2, "abnégation", [syn("renoncement"), inc("ventre", "abdomen", "ab")], { variantes: ["abnegation"], famille: ["nier", "négation"] }),
    m(3, "bénévoles", [syn("volontaires"), assoc("association")], { variantes: ["bénévole", "benevoles"], famille: ["bénévolat", "bienveillance"] }),
    m(4, "intérêt", [syn("profit"), assoc("taux"), inc("extérieur", "intérieur", "int", "int")], { variantes: ["interet"], famille: ["intéresser", "intéressé", "intéressant"] }),
    m(5, "égoïsme", [syn("individualisme"), assoc("moi"), inc("inégal", "égal", "ég", "égal")], { variantes: ["egoisme"], famille: ["égoïste", "ego", "égocentrique"] }),
  ]),
  difficile("e-377", "Aveuglement", "Un {1} sans bornes, une {2} absolue : ses adeptes, {3}, mènent leur {4} contre les {5}. Voltaire le combattit toute sa vie. Quelle est cette passion ?", "le fanatisme", ["fanatisme", "le fanatique", "fanatique"], [
    m(1, "zèle", [syn("ardeur"), assoc("excès")], { variantes: ["zele"], famille: ["zélé", "zélateur", "jalousie"] }),
    m(2, "intolérance", [syn("sectarisme"), assoc("lactose"), inc("extérieur", "intérieur", "int", "int")], { variantes: ["intolerance"], famille: ["tolérance", "tolérer", "intolérant"] }),
    m(3, "exaltés", [syn("enflammés"), inc("divorcé", "ex", "ex", "ex")], { variantes: ["exalté", "exaltes"], famille: ["exalter", "exaltation"] }),
    m(4, "croisade", [syn("campagne"), assoc("Jérusalem"), inc("bosse", "creux", "cr", "cr")], { famille: ["croisé", "croix", "croiser"] }),
    m(5, "infidèles", [syn("mécréants"), assoc("impies"), inc("extérieur", "intérieur", "in", "in")], { variantes: ["infidèle", "infideles"], famille: ["fidèle", "fidélité", "infidélité"] }),
  ]),
  difficile("e-378", "Mourir de rire", "Dire « je meurs de faim » : une {1} voulue ; on {2} pour frapper l'{3} ; les {4} en abusent ; c'est tout l'inverse de l'{5}. Quelle est cette figure ?", "l'hyperbole", ["hyperbole"], [
    m(1, "exagération", [syn("outrance"), assoc("Marseillais"), inc("divorcé", "ex", "ex", "ex")], { variantes: ["exageration"], famille: ["exagérer", "exagéré"] }),
    m(2, "amplifie", [syn("grossit"), inc("volt", "ampère", "amp", "amp")], { famille: ["amplifier", "ampleur", "ample", "ampli", "amplificateur"] }),
    m(3, "auditoire", [syn("public"), inc("bas", "haut", "au", "au")], { famille: ["auditeur", "audition", "audience", "audible"] }),
    m(4, "publicitaires", [syn("annonceurs"), assoc("slogans"), inc("voulu", "pu", "pu")], { variantes: ["publicitaire"], famille: ["publicité", "public", "publier"] }),
    m(5, "atténuation", [syn("adoucissement"), assoc("circonstances"), inc("arobase", "at", "at")], { variantes: ["attenuation"], famille: ["atténuer", "atténuant", "ténu"] }),
  ]),
  difficile("e-379", "Va, je ne te hais point", "Dire « ce n'est pas {1} » pour « c'est excellent » : on dit {2} pour faire entendre {3} ; cette {4} feinte cache souvent une grande {5}. Quelle est cette figure ?", "la litote", ["litote"], [
    m(1, "mauvais", [contraire("bon"), assoc("garçon")], { famille: ["mal", "mauvaise"] }),
    m(2, "moins", [assoc("soustraction"), contraire("davantage")], { famille: ["moindre", "minus"] }),
    m(3, "plus", [contraire("moins"), assoc("addition")], { famille: ["plusieurs", "surplus"] }),
    m(4, "modestie", [syn("humilité"), contraire("vanité"), inc("vie", "mort", "mo", "mo")], { famille: ["modeste", "modestement", "mode"] }),
    m(5, "pudeur", [syn("retenue"), assoc("attentat"), inc("voulu", "pu", "pu")], { famille: ["pudique", "pudibond", "impudeur"] }),
  ]),
  difficile("e-380", "Pour qui sont ces serpents", "Chez Racine, les {1} {2} reviennent sans cesse : cette {3} de {4} produit une {5} imitative. Quelle est cette figure ?", "l'allitération", ["allitération", "alliteration"], [
    m(1, "consonnes", [contraire("voyelles"), inc("pour", "contre", "con")], { variantes: ["consonne"], famille: ["consonance", "consonantique", "sonner"] }),
    m(2, "sifflantes", [assoc("chuintantes", "voisin"), assoc("vipères"), inc("la", "si", "si")], { variantes: ["sifflante"], famille: ["siffler", "sifflet", "sifflement"] }),
    m(3, "répétition", [syn("redite"), inc("do", "ré", "ré")], { variantes: ["repetition"], famille: ["répéter", "répétitif"] }),
    m(4, "sons", [syn("bruits"), assoc("lumières"), inc("lumière", "son", "son")], { variantes: ["son"], famille: ["sonner", "sonore", "sonorité"] }),
    m(5, "harmonie", [syn("accord"), contraire("cacophonie"), inc("septième", "art", "har", "art")], { famille: ["harmonieux", "harmoniser", "harmonique"] }),
  ]),
  difficile("e-381", "Locke et Hume", "Toute {1} vient de l'{2} : rien n'est dans l'esprit qui ne soit d'abord passé par les {3} ; contre les {4} innées, Locke compare l'esprit à une {5} blanche. Quelle est cette doctrine ?", "l'empirisme", ["empirisme", "l'empiriste", "empiriste"], [
    m(1, "connaissance", [syn("savoir"), assoc("perdre"), inc("poule", "coq", "co", "coq")], { famille: ["connaître", "connaisseur", "reconnaître"] }),
    m(2, "expérience", [syn("vécu"), inc("divorcé", "ex", "ex")], { variantes: ["experience"], famille: ["expérimenter", "expérimental", "expert"] }),
    m(3, "sens", [assoc("odorat", "exemple"), assoc("cinq"), inc("hémoglobine", "sang", "sen", "sang")], { famille: ["sensation", "sensible", "sentir", "sensoriel"] }),
    m(4, "idées", [syn("pensées"), assoc("noires")], { variantes: ["idée", "idees"], famille: ["idéal", "idéologie"] }),
    m(5, "feuille", [syn("page"), assoc("arbre"), inc("flamme", "feu", "feu", "feu")], { famille: ["feuillage", "feuillet", "effeuiller"] }),
  ]),
  difficile("e-382", "Tout blanc ou tout noir", "Le monde partagé entre le {1} et le {2}, la {3} et les {4} : une vision bien {5}. Quelle est-elle ?", "le manichéisme", ["manichéisme", "manicheisme", "manichéen", "le manichéen"], [
    m(1, "bien", [syn("correctement"), assoc("être")], { famille: ["bienfait", "bienveillant", "bénéfique"] }),
    m(2, "mal", [contraire("bien"), assoc("dos")], { famille: ["malade", "malheur", "maléfique"] }),
    m(3, "lumière", [syn("clarté"), inc("soleil", "lune", "lu")], { variantes: ["lumiere"], famille: ["lumineux", "luminaire", "lueur"] }),
    m(4, "ténèbres", [syn("obscurité"), assoc("prince"), inc("ses", "tes", "té", "tes")], { variantes: ["tenebres"], famille: ["ténébreux"] }),
    m(5, "simpliste", [syn("réducteur"), assoc("naïf"), inc("quatre", "cinq", "sim", "cinq")], { famille: ["simple", "simplicité", "simplifier"] }),
  ]),
  difficile("e-383", "Le pouvoir de quelques-uns", "Une petite {1} accapare le pouvoir ; ses {2} colossales lui ouvrent toutes les portes ; cette {3} défend ses {4} ; on est loin de la {5}. Quel est ce régime ?", "l'oligarchie", ["oligarchie", "la ploutocratie", "ploutocratie"], [
    m(1, "élite", [syn("crème"), assoc("troupes"), inc("ou", "et", "é", "et")], { variantes: ["elite"], famille: ["élitisme", "élitiste", "élire"] }),
    m(2, "fortunes", [syn("richesses"), inc("faible", "fort", "for")], { variantes: ["fortune"], famille: ["fortuné", "infortune"] }),
    m(3, "caste", [syn("classe"), assoc("Inde"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["castes"] }),
    m(4, "privilèges", [syn("prérogatives"), assoc("abolition"), inc("coût", "prix", "pri")], { variantes: ["privilège", "privileges"], famille: ["privilégié", "privilégier"] }),
    m(5, "démocratie", [assoc("Athènes"), contraire("dictature")], { variantes: ["democratie"], famille: ["démocrate", "démocratique"] }),
  ]),
  difficile("e-384", "Rome et Constantinople", "Une {1} déchire l'{2} : les chrétiens {3} refusent l'autorité du {4} ; les deux camps échangent des {5}. Quel est cet événement ?", "le schisme", ["schisme", "le grand schisme"], [
    m(1, "rupture", [syn("cassure"), assoc("stock"), inc("boulevard", "rue", "ru", "rue")], { famille: ["rompre", "rompu", "irruption"] }),
    m(2, "Église", [assoc("paroisse", "genre"), assoc("Vatican"), inc("inégal", "égal", "ég", "égal")], { variantes: ["église", "eglise"], famille: ["ecclésiastique"] }),
    m(3, "orthodoxes", [syn("conformistes"), assoc("Byzance"), inc("argent", "or", "or")], { variantes: ["orthodoxe"], famille: ["orthodoxie", "hétérodoxe", "paradoxe"] }),
    m(4, "pape", [syn("pontife"), inc("maman", "papa", "pa")], { famille: ["papauté", "papal", "papesse"] }),
    m(5, "anathèmes", [syn("malédictions"), inc("Karénine", "Anna", "ana", "ana")], { variantes: ["anathème", "anathemes"], famille: ["anathématiser"] }),
  ]),
  difficile("e-385", "Loin de la terre des pères", "La {1} d'un peuple hors de son pays : partout naissent des {2} soudées par la langue, la {3} et la {4} des origines ; chacun garde ses {5}. Quel est ce phénomène ?", "la diaspora", ["diaspora"], [
    m(1, "dispersion", [syn("éparpillement"), contraire("concentration")], { famille: ["disperser", "dispersé"] }),
    m(2, "communautés", [syn("collectivités"), assoc("européennes"), inc("ressemble", "comme", "comm", "comme")], { variantes: ["communauté", "communautes"], famille: ["commun", "communautaire", "communion"] }),
    m(3, "religion", [syn("culte"), assoc("opium"), inc("encore", "re", "re")], { famille: ["religieux", "religieuse"] }),
    m(4, "mémoire", [syn("souvenir"), inc("pépé", "mémé", "mém", "mém")], { variantes: ["memoire"], famille: ["mémoriser", "mémorable", "mémorial"] }),
    m(5, "racines", [assoc("arbre", "voisin"), assoc("carrée"), inc("surmulot", "rat", "ra", "rat")], { variantes: ["racine"], famille: ["enraciner", "déraciner", "radical"] }),
  ]),
  difficile("e-386", "Pax Romana", "La {1} d'une {2} sur toutes les autres : son {3} s'étend, ses {4} obéissent, ses {5} se taisent. Comment nomme-t-on cette prépondérance ?", "l'hégémonie", ["hégémonie", "hegemonie"], [
    m(1, "domination", [syn("emprise"), contraire("soumission")], { famille: ["dominer", "dominant", "domaine"] }),
    m(2, "puissance", [syn("force"), assoc("exposant"), inc("source", "puits", "pui", "puits")], { famille: ["puissant", "pouvoir", "impuissance"] }),
    m(3, "empire", [syn("royaume"), inc("volt", "ampère", "emp", "amp")], { famille: ["empereur", "impérial", "impératrice"] }),
    m(4, "vassaux", [syn("feudataires"), assoc("suzerain"), inc("vient", "va", "va")], { variantes: ["vassal"], famille: ["vassalité", "vasselage"] }),
    m(5, "rivaux", [syn("concurrents"), assoc("duel"), inc("pleurer", "rire", "ri")], { variantes: ["rival"], famille: ["rivalité", "rivaliser"] }),
  ]),
  difficile("e-387", "Folie des grandeurs", "Il se croit {1}, accumule les {2}, fait ériger des {3} à sa gloire ; son {4} ne connaît pas de {5}. De quel trouble souffre-t-il ?", "la mégalomanie", ["mégalomanie", "megalomanie", "le mégalomane", "mégalomane"], [
    m(1, "génial", [syn("surdoué"), assoc("idée"), inc("Depardieu", "Gérard", "gé", "gé")], { variantes: ["genial"], famille: ["génie", "génialement", "ingénieux"] }),
    m(2, "triomphes", [syn("victoires"), inc("rangeons", "trions", "triom", "trion")], { variantes: ["triomphe"], famille: ["triompher", "triomphal", "triomphant"] }),
    m(3, "statues", [syn("sculptures"), inc("INSEE", "statistiques", "stat", "stat")], { variantes: ["statue"], famille: ["statuaire", "statuette"] }),
    m(4, "ego", [syn("moi"), assoc("trip"), inc("ou", "et", "é", "et")], { variantes: ["égo"], famille: ["égoïsme", "égocentrique"] }),
    m(5, "limites", [syn("bornes"), assoc("vitesse"), inc("matelas", "lit", "li")], { variantes: ["limite"], famille: ["limiter", "illimité", "limitation"] }),
  ]),
  difficile("e-388", "Trou noir", "Après un {1} à la tête, il a tout {2} : son {3}, son {4} ; seule l'{5} pourrait l'aider à retrouver ses souvenirs. De quoi souffre-t-il ?", "l'amnésie", ["amnésie", "amnesie"], [
    m(1, "choc", [syn("heurt"), assoc("pétrolier"), inc("froid", "chaud", "cho", "chaud")], { famille: ["choquer", "choquant"] }),
    m(2, "oublié", [syn("omis"), assoc("pardonné")], { variantes: ["oublie"], famille: ["oubli", "oublier", "oublieux"] }),
    m(3, "nom", [syn("patronyme"), inc("oui", "non", "nom", "non")], { famille: ["nommer", "nomination", "prénom", "surnom"] }),
    m(4, "adresse", [syn("habileté"), assoc("courriel"), inc("Ève", "Adam", "ad", "ad")], { famille: ["adresser", "adroit", "dresser"] }),
    m(5, "hypnose", [syn("transe"), assoc("pendule")], { famille: ["hypnotiser", "hypnotique", "hypnotiseur"] }),
  ]),
  difficile("e-389", "Nuit blanche", "Il se retourne sur son {1}, compte les {2}, regarde le {3} : trois heures ! Au matin, des {4} creusent ses yeux ; il finira par boire une {5}. De quoi souffre-t-il ?", "l'insomnie", ["insomnie"], [
    m(1, "matelas", [syn("paillasse"), inc("papa", "maman", "ma")], { famille: ["matelassé", "matelasser"] }),
    m(2, "moutons", [syn("brebis"), assoc("Panurge"), inc("dur", "mou", "mou")], { variantes: ["mouton"], famille: ["moutonner", "moutonneux"] }),
    m(3, "réveil", [assoc("sonnerie", "voisin"), assoc("matin"), inc("do", "ré", "ré")], { variantes: ["reveil"], famille: ["réveiller", "éveil", "veiller"] }),
    m(4, "cernes", [syn("valises"), inc("biche", "cerf", "cer", "cerf")], { variantes: ["cerne"], famille: ["cerner", "cerné"] }),
    m(5, "tisane", [syn("infusion"), assoc("verveine"), inc("tac", "tic", "ti", "tic")], { famille: ["tisanière"] }),
  ]),
  difficile("e-390", "Les voyelles de Rimbaud", "Pour certains, chaque {1} a sa {2} : le A est noir, le E blanc ; les {3} se mêlent, on {4} les notes et l'on goûte les {5}. Quel est ce phénomène ?", "la synesthésie", ["synesthésie", "synesthesie"], [
    m(1, "lettre", [syn("missive"), assoc("alphabet"), inc("beau", "laid", "le", "lai")], { variantes: ["lettres"], famille: ["lettré", "illettré", "littéral"] }),
    m(2, "couleur", [syn("teinte"), inc("nuque", "cou", "cou")], { famille: ["coloré", "colorier", "coloris", "décolorer"] }),
    m(3, "sensations", [syn("impressions"), assoc("fortes"), inc("hémoglobine", "sang", "sen", "sang")], { variantes: ["sensation"], famille: ["sens", "sensible", "sensoriel", "sentir"] }),
    m(4, "voit", [syn("aperçoit"), assoc("aveugle"), inc("tessiture", "voix", "voi", "voix")], { famille: ["voir", "vision", "visible", "vue"] }),
    m(5, "formes", [syn("silhouettes"), inc("faible", "fort", "for")], { variantes: ["forme"], famille: ["former", "formel", "déformer"] }),
  ]),
  difficile("e-391", "Trouver ce qu'on ne cherchait pas", "Chercher la route des {1} et tomber sur l'Amérique : le {2} fait bien les choses ; cette {3} imprévue récompense la {4} d'un esprit {5}. Quelle est cette heureuse disposition ?", "la sérendipité", ["sérendipité", "serendipite"], [
    m(1, "épices", [syn("aromates"), assoc("poivre", "exemple"), inc("blé", "épi", "épi", "épi")], { variantes: ["épice", "epices"], famille: ["épicé", "épicer", "épicerie", "épicier"] }),
    m(2, "hasard", [syn("aléa")], { famille: ["hasardeux", "hasarder"] }),
    m(3, "trouvaille", [syn("découverte"), assoc("brocante"), inc("gruyère", "trous", "trou", "trou")], { famille: ["trouver", "retrouver", "trouvère"] }),
    m(4, "curiosité", [syn("indiscrétion"), assoc("défaut")], { variantes: ["curiosite"], famille: ["curieux", "curieusement"] }),
    m(5, "ouvert", [contraire("fermé"), assoc("dimanche")], { famille: ["ouvrir", "ouverture", "ouvertement"] }),
  ]),
  difficile("e-392", "La paix d'Épicure", "Le sage vise une {1} sans {2} : délivré des {3} et de la {4} de la mort, il goûte une parfaite {5}. Quel est cet état ?", "l'ataraxie", ["ataraxie"], [
    m(1, "âme", [syn("esprit"), assoc("sœur"), inc("corps", "âme", "âme")], { variantes: ["ame"], famille: ["animer", "animal", "unanime"] }),
    m(2, "trouble", [syn("émoi"), contraire("limpide")], { famille: ["troubler", "troublant", "trouble-fête"] }),
    m(3, "passions", [syn("ardeurs"), inc("maman", "papa", "pa")], { variantes: ["passion"], famille: ["passionner", "passionné", "pâtir", "passif"] }),
    m(4, "crainte", [syn("peur"), assoc("Dieu"), inc("redoute", "craint", "crain", "crain")], { famille: ["craindre", "craintif"] }),
    m(5, "quiétude", [syn("calme"), assoc("sérénité"), inc("Marie-Ange Nardi", "qui", "qui", "qui")], { variantes: ["quietude"], famille: ["inquiétude", "quiet", "inquiet", "tranquille"] }),
  ]),
  difficile("e-393", "Sous l'arbre de la Bodhi", "Pour le bouddhiste, éteindre le {1}, c'est mettre fin à la {2} et au cycle des {3} ; cette {4} totale mène à l'{5} suprême. Quel est cet état ?", "le nirvana", ["nirvana"], [
    m(1, "désir", [syn("envie"), assoc("tramway"), inc("cube", "dé", "dé")], { variantes: ["desir"], famille: ["désirer", "désirable", "désireux"] }),
    m(2, "souffrance", [syn("douleur"), inc("chat", "souris", "sou")], { famille: ["souffrir", "souffrant", "souffreteux"] }),
    m(3, "réincarnations", [assoc("karma", "voisin"), assoc("vies"), inc("do", "ré", "ré")], { variantes: ["réincarnation", "reincarnations"], famille: ["incarner", "chair", "carnation"] }),
    m(4, "extinction", [syn("disparition"), assoc("dinosaures", "exemple"), inc("divorcé", "ex", "ex")], { famille: ["éteindre", "extincteur", "éteint"] }),
    m(5, "éveil", [contraire("sommeil"), assoc("musical")], { variantes: ["eveil"], famille: ["éveiller", "réveil", "veiller"] }),
  ]),
  difficile("e-394", "Échange à travers la paroi", "À travers une {1}, l'{2} passe du côté où la {3} de sel est la plus forte ; ainsi les {4} trouvent leur {5}. Quel est ce phénomène ?", "l'osmose", ["osmose"], [
    m(1, "membrane", [syn("pellicule"), assoc("tympan")], { famille: ["membraneux"] }),
    m(2, "eau", [syn("flotte"), inc("bas", "haut", "eau", "au")], { famille: ["aquatique", "aqueux"] }),
    m(3, "concentration", [syn("attention"), inc("pour", "contre", "con")], { famille: ["concentrer", "centre", "concentré"] }),
    m(4, "cellules", [assoc("prison", "voisin"), assoc("souches"), inc("Dion", "Céline", "cel", "cel")], { variantes: ["cellule"], famille: ["cellulaire", "cellulite"] }),
    m(5, "équilibre", [syn("stabilité"), assoc("funambule"), inc("cheval", "équidé", "équi", "équi")], { variantes: ["equilibre"], famille: ["équilibrer", "équilibriste", "déséquilibre"] }),
  ]),
  difficile("e-395", "La pomme de Newton", "Une {1} universelle : deux corps s'attirent selon leur {2} ; elle maintient la Lune sur son {3} et explique la {4} des corps ; Einstein y vit une courbure de l'{5}. Quelle est cette force ?", "la gravitation", ["gravitation", "la gravité", "gravité", "gravite"], [
    m(1, "attraction", [syn("fascination"), assoc("foraine"), inc("arobase", "at", "at")], { famille: ["attirer", "attirant", "attractif"] }),
    m(2, "masse", [syn("poids"), assoc("critique"), inc("papa", "maman", "ma")], { famille: ["massif", "amasser", "masser"] }),
    m(3, "orbite", [syn("trajectoire"), assoc("œil", "voisin"), inc("argent", "or", "or")], { famille: ["orbital", "orbe"] }),
    m(4, "chute", [syn("culbute"), inc("silence", "chut", "chut")], { famille: ["chuter"] }),
    m(5, "espace", [syn("étendue"), inc("ouest", "est", "es", "est")], { famille: ["spatial", "espacer", "espacement"] }),
  ]),
  difficile("e-396", "Thèse, antithèse...", "Par le {1}, Socrate faisait surgir la {2} ; chez Hegel, la {3} des contraires mène à leur {4} dans une {5}. Quelle est cette méthode ?", "la dialectique", ["dialectique"], [
    m(1, "dialogue", [syn("conversation"), assoc("sourds"), inc("neuf", "dix", "di", "dix")], { famille: ["dialoguer", "dialoguiste"] }),
    m(2, "contradiction", [syn("incohérence"), inc("pour", "contre", "contr", "contre")], { famille: ["contredire", "contradictoire", "dire"] }),
    m(3, "lutte", [syn("combat"), assoc("classes"), inc("soleil", "lune", "lu", "lu")], { famille: ["lutter", "lutteur"] }),
    m(4, "dépassement", [syn("doublement"), assoc("soi"), inc("cube", "dé", "dé")], { variantes: ["depassement"], famille: ["dépasser", "passer", "passage"] }),
    m(5, "synthèse", [syn("résumé"), contraire("analyse")], { variantes: ["synthese"], famille: ["synthétique", "synthétiser", "thèse"] }),
  ]),
  difficile("e-397", "Boris Cyrulnik", "Après de terribles {1}, il a su {2} : de sa {3} il a tiré une {4} nouvelle, comme le {5} qui plie mais ne rompt pas. Quelle est cette capacité ?", "la résilience", ["résilience", "resilience"], [
    m(1, "épreuves", [syn("tribulations"), assoc("examen"), inc("blé", "épi", "ép", "épi")], { variantes: ["épreuve", "epreuves"], famille: ["éprouver", "éprouvant", "preuve"] }),
    m(2, "rebondir", [syn("ricocher"), assoc("balle"), inc("encore", "re", "re")], { famille: ["bondir", "rebond", "bond"] }),
    m(3, "blessure", [syn("plaie"), assoc("pansement"), inc("épi", "blé", "ble", "blé")], { famille: ["blesser", "blessé"] }),
    m(4, "force", [syn("vigueur"), inc("faible", "fort", "for")], { famille: ["fort", "forcer", "renforcer", "fortifier"] }),
    m(5, "roseau", [assoc("jonc", "voisin"), inc("tulipe", "rose", "ros", "rose")], { famille: ["roseaux", "roselière"] }),
  ]),
  difficile("e-398", "Revenez demain", "Des {1} en trois exemplaires, des {2} fermés, des {3} sur chaque page : la {4} étouffe le citoyen, et l'on raille ses {5}. Quel est ce fléau ?", "la bureaucratie", ["bureaucratie", "la paperasserie", "paperasserie"], [
    m(1, "formulaires", [syn("imprimés"), assoc("Cerfa", "marque"), inc("faible", "fort", "for")], { variantes: ["formulaire"], famille: ["formuler", "formule"] }),
    m(2, "guichets", [syn("comptoirs"), inc("houx", "gui", "gui")], { variantes: ["guichet"], famille: ["guichetier"] }),
    m(3, "tampons", [syn("cachets"), assoc("encreur"), inc("oncle", "tante", "tam", "tante")], { variantes: ["tampon"], famille: ["tamponner", "tamponnement"] }),
    m(4, "paperasse", [syn("dossiers"), inc("maman", "papa", "pa")], { famille: ["papier", "papeterie", "paperasserie"] }),
    m(5, "fonctionnaires", [syn("agents"), assoc("ministère"), inc("forme", "fond", "fon", "fond")], { variantes: ["fonctionnaire"], famille: ["fonction", "fonctionner", "fonctionnement"] }),
  ]),
  difficile("e-399", "Anastasie et ses ciseaux", "Elle prononce des {1}, opère des {2}, bâillonne la {3} et met les livres à l'{4} ; on la déjoue par l'{5}. Quelle est-elle ?", "la censure", ["censure", "le censeur", "censeur"], [
    m(1, "interdictions", [syn("prohibitions"), assoc("panneau"), inc("extérieur", "intérieur", "int", "int")], { variantes: ["interdiction"], famille: ["interdire", "interdit", "dire"] }),
    m(2, "coupures", [syn("entailles"), inc("nuque", "cou", "cou")], { variantes: ["coupure"], famille: ["couper", "coupe", "coupant"] }),
    m(3, "presse", [syn("journaux"), inc("loin", "près", "pres", "près")], { famille: ["presser", "pression", "pressoir"] }),
    m(4, "index", [assoc("pouce", "voisin"), assoc("Vatican"), inc("extérieur", "intérieur", "in", "in")], { variantes: ["Index"], famille: ["indexer", "indiquer", "indice"] }),
    m(5, "allusion", [syn("sous-entendu"), assoc("voilée"), inc("Capone", "Al", "al", "al")], { famille: ["allusif", "illusion"] }),
  ]),
  difficile("e-400", "Le baron de Münchhausen", "Il enchaîne les {1}, invente des {2} héroïques et dupe les {3} ; son {4} est devenue {5}. De quel trouble souffre-t-il ?", "la mythomanie", ["mythomanie", "le mythomane", "mythomane"], [
    m(1, "mensonges", [syn("bobards"), contraire("vérité"), inc("rêves", "songes", "songes", "songe", "fin")], { variantes: ["mensonge"], famille: ["mentir", "menteur", "mensonger"] }),
    m(2, "exploits", [syn("prouesses"), inc("divorcé", "ex", "ex")], { variantes: ["exploit"], famille: ["exploiter", "exploitation"] }),
    m(3, "naïfs", [syn("crédules"), assoc("peintres")], { variantes: ["naïf", "naifs"], famille: ["naïveté", "naïvement", "natif"] }),
    m(4, "imagination", [syn("fantaisie"), assoc("pouvoir"), inc("Brabançonne", "hymne", "im", "hym")], { famille: ["imaginer", "image", "imaginaire"] }),
    m(5, "maladive", [syn("pathologique"), assoc("jalousie"), inc("papa", "maman", "ma")], { variantes: ["maladif"], famille: ["malade", "maladie", "maladivement"] }),
  ]),
];
