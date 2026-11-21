import type { Brique, Enigme, MotEnigme } from "../engine/types";
import { assoc, contraire, inc, precise, syn } from "./briques";

/**
 * Lot 5 (b) : 25 énigmes de niveau moyen (sentiments et caractères, société et institutions,
 * littérature et contes, mythes et légendes, objets anciens, mer et voyages), rédigées par Claude,
 * à relire (version 2026-10-23).
 */
const VERSION = "2026-10-23";

function m(rang: number, reponse: string, briques: Brique[], options: { variantes?: string[]; famille?: string[]; mise?: number } = {}): MotEnigme {
  const { mise = briques.length, ...reste } = options;
  return { rang, reponse, mise, briques, ...reste };
}

function e(id: string, titre: string, texte: string, solution: string, solutionVariantes: string[], mots: MotEnigme[]): Enigme {
  return { id, version: VERSION, difficulte: "moyen", titre, texte, solution, solutionVariantes, mots };
}

export const LOT5B_ENIGMES: Enigme[] = [
  e("e-526", "Le monstre aux yeux verts", "Rongé par le {1}, Othello voit en Desdémone une épouse {2} ; ce {3} le rend {4}, jusqu'au {5}.", "la jalousie", ["jalousie", "le jaloux"], [
    m(1, "soupçon", [syn("suspicion"), inc("potage", "soupe", "soup")], { variantes: ["soupcon"], famille: ["soupçonner", "soupçonneux"] }),
    m(2, "infidèle", [syn("volage"), assoc("adultère"), inc("extérieur", "intérieur", "in", "in")], { variantes: ["infidele"], famille: ["fidèle", "fidélité", "infidélité"] }),
    m(3, "tourment", [syn("supplice"), inc("Eiffel", "tour", "tour")], { famille: ["tourmenter"] }),
    m(4, "possessif", [syn("exclusif"), assoc("pronom"), inc("cochon", "porc", "po", "porc")], { variantes: ["possessive"], famille: ["posséder", "possession"] }),
    m(5, "crime", [syn("meurtre"), assoc("passionnel"), inc("Munch", "cri", "cri")], { famille: ["criminel"] }),
  ]),
  e("e-527", "Rouge aux joues", "Ce garçon {1} se sent {2} dès qu'on lui parle ; l'{3} le paralyse ; il fuit les {4} et cultive la {5}.", "la timidité", ["timidité", "timidite", "le timide"], [
    m(1, "réservé", [syn("retenu"), inc("do", "ré", "ré")], { variantes: ["reserve"], famille: ["réserve", "réserver", "réservation"] }),
    m(2, "emprunté", [syn("embarrassé"), assoc("prêt", "paire"), inc("volt", "ampère", "emp", "amp")], { variantes: ["emprunte"], famille: ["emprunt", "emprunter", "emprunteur"] }),
    m(3, "appréhension", [syn("crainte"), inc("avant", "après", "appr", "apr")], { variantes: ["apprehension"], famille: ["appréhender"] }),
    m(4, "foules", [syn("multitude"), inc("dingue", "fou", "fou")], { variantes: ["foule"], famille: ["fouler"] }),
    m(5, "discrétion", [syn("effacement"), assoc("assurée"), inc("vinyle", "disque", "disc", "disque")], { variantes: ["discretion"], famille: ["discret", "discrètement", "discerner"] }),
  ]),
  e("e-528", "La cassette d'Harpagon", "Ce vieux {1} enterre son {2} au jardin ; il ne cesse de {3} sur tout ; sa {4} le perd : il ne lâcherait pas un {5}.", "l'avarice", ["avarice", "l'avare"], [
    m(1, "radin", [syn("pingre"), assoc("Picsou"), inc("surmulot", "rat", "ra", "rat")], { variantes: ["radine"], famille: ["radinerie"] }),
    m(2, "magot", [syn("trésor"), inc("papa", "maman", "ma")]),
    m(3, "lésiner", [syn("chipoter"), assoc("dépense"), inc("Candia", "lait", "lé", "lait")], { variantes: ["lesiner"], famille: ["lésine"] }),
    m(4, "rapacité", [syn("cupidité"), inc("slam", "rap", "rap")], { variantes: ["rapacite"], famille: ["rapace"] }),
    m(5, "sou", [syn("centime"), assoc("neuf"), inc("chat", "souris", "sou")]),
  ]),
  e("e-529", "Voir rouge", "Pris d'une {1} noire, il se met à {2}, devient {3} ; ses {4} effraient tout le monde ; il lui faudra du temps pour se {5}. Quel sentiment le domine ?", "la colère", ["colère", "colere", "la fureur", "colérique", "le colérique", "colerique"], [
    m(1, "rage", [syn("furie"), assoc("dents"), inc("surmulot", "rat", "ra", "rat")], { famille: ["rager", "enragé", "rageur"] }),
    m(2, "trépigner", [syn("piétiner"), assoc("enfant"), inc("décès", "trépas", "trép")], { variantes: ["trepigner"], famille: ["trépignement"] }),
    m(3, "écarlate", [syn("cramoisi"), inc("embardée", "écart", "écar")], { variantes: ["ecarlate"] }),
    m(4, "jurons", [syn("grossièretés"), assoc("prêtons"), inc("Roméo", "Juliette", "ju", "ju")], { variantes: ["juron"], famille: ["jurer", "juré"] }),
    m(5, "calmer", [syn("apaiser"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["calme", "calmant"] }),
  ]),
  e("e-530", "Un plat qui se mange froid", "Trahi, il ne pardonne pas l'{1} ; son {2} grandit au château d'If ; Monte-Cristo prépare ses {3} avec une froideur {4} : le {5} des traîtres sera exemplaire.", "la vengeance", ["vengeance", "la revanche"], [
    m(1, "affront", [syn("outrage"), assoc("laver"), inc("Dreyfus", "affaire", "aff", "aff")], { famille: ["front", "affronter"] }),
    m(2, "ressentiment", [syn("rancœur"), inc("similitude", "ressemblance", "ressen", "ressem")], { famille: ["ressentir", "sentir", "sentiment"] }),
    m(3, "représailles", [syn("rétorsions"), inc("encore", "re", "re")], { variantes: ["represailles"] }),
    m(4, "implacable", [syn("inexorable"), assoc("ennemi"), inc("extérieur", "intérieur", "im", "in")]),
    m(5, "châtiment", [syn("punition"), assoc("crime"), inc("félin", "chat", "chat")], { variantes: ["chatiment"], famille: ["châtier"] }),
  ]),
  e("e-531", "La boîte de Pandore", "Cette {1} passe ses journées à {2} ses voisins, l'œil collé à la {3} ; aucun {4} ne lui résiste : c'est un bien {5} défaut.", "la curiosité", ["curiosité", "curiosite", "le curieux"], [
    m(1, "commère", [syn("pipelette"), inc("ressemble", "comme", "comm", "comme")], { variantes: ["commere"] }),
    m(2, "espionner", [syn("épier"), assoc("voisins"), inc("ouest", "est", "es")], { famille: ["espion", "espionnage"] }),
    m(3, "serrure", [assoc("clé", "paire"), assoc("trou")], { famille: ["serrer", "serrurier"] }),
    m(4, "secret", [syn("mystère"), assoc("défense"), inc("te", "se", "se")], { famille: ["secrète", "secrètement", "secrétaire"] }),
    m(5, "vilain", [syn("méchant"), assoc("canard"), inc("mort", "vie", "vi", "vie")], { variantes: ["vilaine"] }),
  ]),
  e("e-532", "Les bras croisés", "L'{1} est son seul horizon : une {2} à midi dans un {3}, {4} le soir sur les boulevards ; l'Église y voit un {5} capital.", "la paresse", ["paresse", "le paresseux"], [
    m(1, "oisiveté", [syn("désœuvrement"), assoc("vices"), inc("jars", "oie", "oi", "oie")], { variantes: ["oisivete"], famille: ["oisif"] }),
    m(2, "sieste", [syn("roupillon"), assoc("après-midi"), inc("terre", "ciel", "sie", "cie")]),
    m(3, "hamac", [assoc("transat", "voisin"), inc("copain", "ami", "ham", "am")]),
    m(4, "flâner", [syn("musarder"), assoc("badaud")], { variantes: ["flaner"], famille: ["flâneur", "flânerie"] }),
    m(5, "péché", [syn("faute"), assoc("mignon"), inc("mémé", "pépé", "pé", "pé")], { variantes: ["peche"], famille: ["pécher", "pécheur"] }),
  ]),
  e("e-533", "Salle des pas perdus", "Le {1} comparaît ; le {2} consigne les débats ; le procureur prononce son {3} ; les {4} se retirent avant le {5}.", "le tribunal", ["tribunal", "le palais de justice", "la cour d'assises", "le procès"], [
    m(1, "prévenu", [syn("accusé"), inc("prairie", "pré", "pré")], { variantes: ["prevenu"], famille: ["prévenir", "prévention", "venir"] }),
    m(2, "greffier", [assoc("clerc", "voisin"), assoc("audience"), inc("Athènes", "Grèce", "gre", "grè")], { famille: ["greffe"] }),
    m(3, "réquisitoire", [contraire("plaidoirie"), assoc("procureur"), inc("do", "ré", "ré")], { variantes: ["requisitoire"], famille: ["requérir", "réquisition"] }),
    m(4, "jurés", [assoc("assesseurs", "voisin"), assoc("délibération"), inc("Roméo", "Juliette", "ju", "ju")], { variantes: ["juré", "jures"], famille: ["jurer", "jury"] }),
    m(5, "verdict", [syn("sentence"), inc("rouge", "vert", "ver")]),
  ]),
  e("e-534", "Un dimanche à l'école", "Les {1} ont fait campagne ; le citoyen passe par l'{2}, glisse son {3} dans l'urne ; le soir vient le {4}, puis on commente l'{5}.", "l'élection", ["élection", "election", "le scrutin", "le vote"], [
    m(1, "candidats", [syn("prétendants"), assoc("programme"), inc("tente", "camp", "can", "camp")], { variantes: ["candidat"], famille: ["candidature"] }),
    m(2, "isoloir", [syn("cabine"), inc("Tristan", "Isolde", "isol", "isol")], { famille: ["isoler", "isolé", "isolement"] }),
    m(3, "bulletin", [assoc("urne", "paire"), assoc("nul"), inc("avala", "bu", "bu")], { famille: ["bulle"] }),
    m(4, "dépouillement", [syn("décompte"), assoc("scrutateurs"), inc("cube", "dé", "dé")], { variantes: ["depouillement"], famille: ["dépouiller", "dépouille"] }),
    m(5, "abstention", [contraire("participation"), assoc("boycott")], { famille: ["abstenir", "abstentionniste"] }),
  ]),
  e("e-535", "Pour le meilleur et pour le pire", "Après les {1}, on échange l'{2} devant le maire et les {3} ; jadis la promise préparait son {4} ; on fête ensuite les {5}.", "le mariage", ["mariage", "l'union"], [
    m(1, "fiançailles", [syn("accordailles"), assoc("bague"), inc("fille", "fils", "fi")], { variantes: ["fiancailles"], famille: ["fiancé", "fiancer", "confiance"] }),
    m(2, "alliance", [syn("anneau"), assoc("OTAN"), inc("Capone", "Al", "al", "al")], { famille: ["allier", "allié"] }),
    m(3, "témoins", [syn("garants"), assoc("relais"), inc("ses", "tes", "té", "tes")], { variantes: ["témoin", "temoins"], famille: ["témoigner", "témoignage"] }),
    m(4, "trousseau", [syn("linge"), inc("gruyère", "trous", "trou", "trou")]),
    m(5, "noces", [syn("épousailles"), inc("vos", "nos", "no", "nos")], { variantes: ["noce"] }),
  ]),
  e("e-536", "Je sens la chair fraîche", "Chaussé de {1} de sept lieues, ce {2} rêve de {3} sept frères ; il égorge ses filles, trompé par leurs {4}, échangées par le petit dernier, celui des {5}.", "l'ogre", ["ogre", "un ogre"], [
    m(1, "bottes", [assoc("cuissardes", "exemple"), assoc("éperons"), inc("bière", "bock", "bo", "bock")], { variantes: ["botte"], famille: ["botté", "bottine"] }),
    m(2, "colosse", [syn("géant"), assoc("Rhodes"), inc("poule", "coq", "co", "coq")], { famille: ["colossal"] }),
    m(3, "dévorer", [syn("engloutir"), assoc("livres"), inc("cube", "dé", "dé")], { variantes: ["devorer"], famille: ["vorace", "dévoreur"] }),
    m(4, "couronnes", [syn("diadèmes"), inc("nuque", "cou", "cou")], { variantes: ["couronne"], famille: ["couronner", "couronnement"] }),
    m(5, "cailloux", [syn("pierres"), inc("perdrix", "caille", "cail", "caille")], { variantes: ["caillou"], famille: ["caillouteux"] }),
  ]),
  e("e-537", "Maître Corbeau", "Ce court {1} met en scène des {2} qui parlent ; écrit en {3}, il se clôt sur une {4} ; La Fontaine y cherche à plaire et à {5}.", "la fable", ["fable", "l'apologue"], [
    m(1, "récit", [syn("narration"), inc("corail", "récif", "réci")], { variantes: ["recit"], famille: ["réciter", "récitation"] }),
    m(2, "animaux", [syn("bêtes"), assoc("zoo"), inc("manga", "animé", "ani", "ani")], { famille: ["animal", "animalier"] }),
    m(3, "vers", [assoc("alexandrins", "exemple"), assoc("rimes"), inc("rouge", "vert", "ver")], { famille: ["versification", "versifier"] }),
    m(4, "morale", [syn("leçon"), inc("vie", "mort", "mor")], { famille: ["moral", "moralité", "moraliste"] }),
    m(5, "instruire", [syn("éduquer"), assoc("juge"), inc("extérieur", "intérieur", "in", "in")], { famille: ["instruction", "instruit", "instructeur"] }),
  ]),
  e("e-538", "Ronsard pour Hélène", "Deux {1}, deux {2}, des {3} embrassées et une {4} saisissante : ce poème {5} fut le favori de la Pléiade.", "le sonnet", ["sonnet", "un sonnet"], [
    m(1, "quatrains", [assoc("strophes", "genre"), inc("trois", "quatre", "quatr", "quatre")], { variantes: ["quatrain"], famille: ["quatre"] }),
    m(2, "tercets", [assoc("strophes", "genre"), inc("ciel", "terre", "ter")], { variantes: ["tercet"], famille: ["tiers"] }),
    m(3, "rimes", [syn("assonances"), assoc("croisées"), inc("pleurer", "rire", "ri")], { variantes: ["rime"], famille: ["rimer"] }),
    m(4, "chute", [syn("dégringolade"), assoc("Niagara"), inc("silence", "chut", "chut")], { famille: ["choir"] }),
    m(5, "ciselé", [syn("sculpté"), inc("cinq", "six", "ci", "si")], { variantes: ["cisele", "ciselée"], famille: ["ciseler", "ciseau", "ciseaux"] }),
  ]),
  e("e-539", "Attaché au mât", "Perchée sur les {1}, elle lance son {2} pour {3} les {4} qui passent ; Andersen lui prête une {5} de poisson.", "la sirène", ["sirène", "sirene", "les sirènes"], [
    m(1, "écueils", [syn("récifs"), assoc("obstacles"), inc("Umberto", "Eco", "éc", "éco")], { variantes: ["écueil", "ecueils"] }),
    m(2, "chant", [syn("mélodie"), assoc("cygne"), inc("Élysées", "Champs", "chan", "champ")], { famille: ["chanter", "chanson", "chanteur"] }),
    m(3, "charmer", [syn("envoûter"), inc("tank", "char", "char")], { famille: ["charme", "charmant", "charmeur"] }),
    m(4, "matelots", [syn("marins"), assoc("rayures"), inc("papa", "maman", "ma")], { variantes: ["matelot"] }),
    m(5, "queue", [syn("file"), inc("coccyx", "queue", "queue", "queue")]),
  ]),
  e("e-540", "Gardien du trésor", "Tapi dans sa {1}, il déploie ses {2} et crache des {3} ; seul un {4} pourra le {5}.", "le dragon", ["dragon"], [
    m(1, "caverne", [syn("grotte"), assoc("Sésame"), inc("Abel", "Caïn", "ca", "ca")], { famille: ["cave", "caveau"] }),
    m(2, "ailes", [assoc("élytres", "exemple"), inc("lui", "elle", "ailes", "elle")], { variantes: ["aile"], famille: ["ailé", "aileron"] }),
    m(3, "flammes", [assoc("feu", "voisin"), assoc("olympique"), inc("Wallon", "Flamand", "fla", "fla")], { variantes: ["flamme"], famille: ["flamber", "flambeau", "enflammer"] }),
    m(4, "chevalier", [syn("paladin"), inc("perruque", "cheveux", "chev", "chev")], { famille: ["cheval", "chevalerie", "chevaleresque"] }),
    m(5, "terrasser", [syn("abattre"), assoc("lance"), inc("ciel", "terre", "ter")], { famille: ["terre", "terrasse", "terrain"] }),
  ]),
  e("e-541", "Le comte des Carpates", "Il plante ses {1} dans les cous, dort le jour dans un {2}, fuit l'{3} et redoute l'{4} ; un {5} dans le cœur l'achève.", "le vampire", ["vampire"], [
    m(1, "crocs", [syn("canines"), assoc("loup")], { variantes: ["croc"] }),
    m(2, "cercueil", [syn("sarcophage"), inc("biche", "cerf", "cer", "cerf")]),
    m(3, "ail", [assoc("échalote", "voisin"), assoc("gousse"), inc("ouille", "aïe", "ai", "aï")]),
    m(4, "aube", [syn("aurore"), assoc("communiant"), inc("bas", "haut", "au", "au")], { famille: ["aubade"] }),
    m(5, "pieu", [syn("piquet"), assoc("lit", "autre"), inc("mamelle", "pis", "pi", "pis")]),
  ]),
  e("e-542", "La dame de Cluny", "Sur la {1}, elle incarne la {2} ; seule une {3} peut l'apprivoiser ; ce cheval {4} à une seule défense est un animal {5}.", "la licorne", ["licorne"], [
    m(1, "tapisserie", [syn("tenture"), assoc("Bayeux"), inc("ma", "ta", "ta")], { famille: ["tapis", "tapissier", "tapisser"] }),
    m(2, "pureté", [syn("virginité")], { variantes: ["purete"], famille: ["pur", "purifier", "purification"] }),
    m(3, "vierge", [syn("pucelle"), assoc("Marie"), inc("Autriche", "Vienne", "vier", "vien")], { famille: ["virginité", "virginal"] }),
    m(4, "blanc", [syn("immaculé"), assoc("neige"), inc("noir", "blanc", "blanc")], { variantes: ["blanche"], famille: ["blancheur", "blanchir"] }),
    m(5, "fabuleux", [syn("mythique"), inc("mi", "fa", "fa")], { famille: ["fable", "fabuliste"] }),
  ]),
  e("e-543", "Piqûre fatale", "Sa roue tourne et le {1} se garnit de {2} ; le pied presse la {3} ; la {4} y passe ses veillées ; la Belle s'y pique et tombe dans un long {5}.", "le rouet", ["rouet"], [
    m(1, "fuseau", [assoc("bobine", "voisin"), inc("Ariane", "fusée", "fuse", "fusée")]),
    m(2, "laine", [syn("toison"), inc("beau", "laid", "lai", "laid")], { famille: ["lainage", "laineux"] }),
    m(3, "pédale", [assoc("embrayage", "voisin"), assoc("douce"), inc("mémé", "pépé", "pé", "pé")], { variantes: ["pedale"], famille: ["pédaler", "pédalier", "pédestre"] }),
    m(4, "fileuse", [syn("tisserande"), assoc("quenouille"), inc("fille", "fils", "fi")], { famille: ["filer", "fil", "filature"] }),
    m(5, "sommeil", [syn("léthargie"), assoc("Morphée"), inc("fa", "sol", "so", "so")], { famille: ["sommeiller", "somme", "somnoler", "somnifère"] }),
  ]),
  e("e-544", "La voix de son maître", "Un grand {1} de cuivre, une {2} à tourner, une {3} qui court sur le {4} ; le son grésille quand il est {5}.", "le gramophone", ["gramophone", "le phonographe", "phonographe"], [
    m(1, "pavillon", [syn("drapeau"), assoc("oreille"), inc("maman", "papa", "pa")]),
    m(2, "manivelle", [syn("poignée"), inc("papa", "maman", "ma")]),
    m(3, "aiguille", [assoc("fil", "paire"), assoc("montre"), inc("ou", "et", "ai", "et")], { famille: ["aiguillon", "aiguiser"] }),
    m(4, "disque", [syn("vinyle"), assoc("platine"), inc("neuf", "dix", "di", "dix")], { famille: ["discothèque"] }),
    m(5, "rayé", [syn("strié"), inc("do", "ré", "ra", "ré")], { variantes: ["raye"], famille: ["raie", "rayure", "rayer"] }),
  ]),
  e("e-545", "Corps et biens", "Pris dans la {1}, le navire heurte un récif ; sa {2} se brise ; il va {3} ; on met les {4} à la mer ; les {5} sont rares.", "le naufrage", ["naufrage", "un naufrage"], [
    m(1, "tempête", [syn("tourmente"), assoc("Shakespeare"), inc("oncle", "tante", "tem", "tante")], { variantes: ["tempete"], famille: ["tempêter", "temps"] }),
    m(2, "coque", [assoc("carène", "voisin"), assoc("œuf"), inc("poule", "coq", "co", "coq")]),
    m(3, "sombrer", [syn("couler"), inc("lumière", "son", "som", "son")], { famille: ["sombre"] }),
    m(4, "canots", [syn("chaloupes"), assoc("sauvetage"), inc("thé", "café", "ca")], { variantes: ["canot"] }),
    m(5, "rescapés", [syn("survivants"), inc("partir", "rester", "res")], { variantes: ["rescapé", "rescapes"] }),
  ]),
  e("e-546", "Jambe de bois", "Un {1} sur l'œil, un {2} au poing, il se lance à l'{3} ; il enterre son {4} sur une île ; un {5} sur l'épaule répète ses jurons.", "le pirate", ["pirate", "le flibustier", "le boucanier", "le corsaire"], [
    m(1, "bandeau", [syn("serre-tête"), inc("dessinée", "bande", "band", "bande")], { famille: ["bande", "bander"] }),
    m(2, "sabre", [assoc("épée", "voisin"), assoc("laser"), inc("ta", "sa", "sa", "sa")], { famille: ["sabrer"] }),
    m(3, "abordage", [syn("assaut"), assoc("grappin"), inc("Caïn", "Abel", "ab", "ab")], { famille: ["bord", "aborder", "abord", "border"] }),
    m(4, "butin", [syn("magot"), assoc("pillage"), inc("avala", "bu", "bu")]),
    m(5, "perroquet", [assoc("ara", "exemple"), inc("guerre", "paix", "pé", "paix")]),
  ]),
  e("e-547", "Le bal de Cendrillon", "D'un coup de baguette, elle change une {1} en {2} ; avant {3}, sa filleule doit fuir le bal et y perd sa {4} : que de {5} !", "la fée", ["fée", "fee", "la bonne fée", "la fée marraine"], [
    m(1, "citrouille", [syn("potiron"), assoc("Halloween"), inc("la", "ci", "si")]),
    m(2, "carrosse", [syn("calèche"), assoc("Cendrillon"), inc("bus", "car", "car")]),
    m(3, "minuit", [assoc("heure", "genre"), inc("midi", "minuit", "minuit")], { famille: ["nuit"] }),
    m(4, "pantoufle", [syn("chausson"), assoc("vair"), inc("Peter", "Pan", "pan", "pan")]),
    m(5, "sortilèges", [syn("enchantements"), inc("entrée", "sortie", "sort")], { variantes: ["sortilège", "sortileges"], famille: ["sort", "sorcier", "sorcière"] }),
  ]),
  e("e-548", "Avant le stylo-bille", "Logé dans le trou du {1}, il attendait l'{2}, qui venait y {3} sa plume ; un {4} séchait ensuite les {5}.", "l'encrier", ["encrier", "un encrier"], [
    m(1, "pupitre", [syn("bureau"), assoc("partition"), inc("voulu", "pu", "pu")]),
    m(2, "écolier", [syn("élève"), inc("Umberto", "Eco", "éco", "éco")], { variantes: ["ecolier"], famille: ["école", "scolaire"] }),
    m(3, "tremper", [syn("mouiller"), assoc("acier")], { famille: ["trempe", "détremper"] }),
    m(4, "buvard", [assoc("papier", "genre"), assoc("absorbant"), inc("objectif", "but", "bu", "but")], { famille: ["boire", "buveur"] }),
    m(5, "taches", [syn("salissures"), assoc("léopard"), inc("ma", "ta", "ta")], { variantes: ["tache"], famille: ["tacher", "entacher"] }),
  ]),
  e("e-549", "La dîme et la gabelle", "Chaque {1} reçoit l'avis du {2} ; il paie selon ses {3}, après sa {4} annuelle ; la {5} est sévèrement punie.", "l'impôt", ["impôt", "impot", "les impôts", "la fiscalité"], [
    m(1, "contribuable", [syn("redevable"), assoc("fisc"), inc("pour", "contre", "contr")], { famille: ["contribuer", "contribution", "tribut"] }),
    m(2, "percepteur", [syn("receveur"), inc("huître", "perle", "per")], { famille: ["percevoir", "perception"] }),
    m(3, "revenus", [syn("rentrées"), precise(contraire("dépenses"), "rentrées amène aussi la rentrée scolaire ; dépenses ne garde que le sens financier")], { variantes: ["revenu"], famille: ["revenir", "venir"] }),
    m(4, "déclaration", [syn("proclamation"), assoc("amour"), inc("cube", "dé", "dé")], { variantes: ["declaration"], famille: ["déclarer", "clair"] }),
    m(5, "fraude", [syn("tricherie"), assoc("électorale")], { famille: ["frauder", "fraudeur", "frauduleux"] }),
  ]),
  e("e-550", "L'œil de la vigie", "Ses {1} rapprochent le {2} ; le capitaine y guette le {3} qui pointe à l'{4} ; il faut la {5} avant de la porter à son œil.", "la longue-vue", ["longue-vue", "longue vue", "la lunette", "lunette", "la lunette d'approche"], [
    m(1, "lentilles", [syn("verres"), assoc("saucisse"), inc("rapide", "lent", "len", "lent")], { variantes: ["lentille"] }),
    m(2, "lointain", [syn("distant"), inc("près", "loin", "loin", "loin")], { famille: ["loin", "éloigner"] }),
    m(3, "corsaire", [syn("flibustier"), inc("âme", "corps", "cor")]),
    m(4, "horizon", [syn("perspective"), assoc("marin"), inc("argent", "or", "hor", "or")], { famille: ["horizontal"] }),
    m(5, "déployer", [syn("étendre"), assoc("ailes"), inc("cube", "dé", "dé")], { variantes: ["deployer"], famille: ["ployer", "déploiement", "plier"] }),
  ]),
];
