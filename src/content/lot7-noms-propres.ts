import type { Brique, Difficulte, ListeNomsPropres, NomPropre } from "../engine/types";
import { assoc, inc } from "./briques";

/**
 * Lot 7 : 25 listes de Noms Propres de niveau moyen (np-551 à np-575) et 25 de niveau difficile (np-376 à
 * np-400), rédigées par Claude, à relire (version 2026-11-15). Rébus et incitations sont permis ici
 * (art. 5.3.1) ; un mot par brique, sauf un nom de personne ou de lieu ; jamais un mot du nom marqué.
 */
const VERSION = "2026-11-15";

type Entree = [reponse: string, briques: (string | Brique)[], options?: { variantes?: string[]; surnoms?: string[]; partielles?: string[] }];

const fabrique =
  (difficulte: Difficulte) =>
  (id: string, theme: string, noms: Entree[]): ListeNomsPropres => ({
    id,
    version: VERSION,
    difficulte,
    theme,
    noms: noms.map(([reponse, briques, options], i): NomPropre => ({ rang: i + 1, reponse, briques: briques.map((b) => (typeof b === "string" ? assoc(b) : b)), ...options })),
  });
const moyen = fabrique("moyen");
const difficile = fabrique("difficile");

export const LOT7_NOMS_MOYEN: ListeNomsPropres[] = [
  moyen("np-551", "Grands couturiers", [
    ["Yves Saint Laurent", ["smoking", "Bergé", "Québec"], { variantes: ["Yves Saint-Laurent", "YSL"], partielles: ["Saint Laurent", "Saint-Laurent"] }],
    ["Jean Paul Gaultier", ["marinière", "Madonna", inc("Astérix", "Gaulois", "Gaul", "Gaul")], { variantes: ["Jean-Paul Gaultier"], partielles: ["Gaultier"] }],
    ["Givenchy", ["Hepburn", "Tiffany", "Hubert"], { variantes: ["Hubert de Givenchy"] }],
    ["Pierre Cardin", ["futuriste", "licences", inc("évêque", "cardinal", "Cardin", "cardin")], { partielles: ["Cardin"] }],
  ]),
  moyen("np-552", "Navigateurs de course au large", [
    ["Éric Tabarly", ["Bénodet", "Transat", inc("cigare", "tabac", "Taba", "taba")], { variantes: ["Eric Tabarly"], partielles: ["Tabarly"] }],
    ["Florence Arthaud", ["rhum", "fiancée", "Guadeloupe"], { partielles: ["Arthaud"] }],
    ["Ellen MacArthur", ["Anglaise", "Vendée", "solitaire"], { variantes: ["Ellen Mac Arthur"], partielles: ["MacArthur", "Mac Arthur"] }],
    ["Olivier de Kersauson", ["trimaran", "Jules-Verne", "Têtes"], { partielles: ["Kersauson", "de Kersauson"] }],
  ]),
  moyen("np-553", "Grands chefs cuisiniers", [
    ["Paul Bocuse", ["Lyon", "Collonges", "soupe"], { partielles: ["Bocuse"] }],
    ["Escoffier", ["Melba", "Ritz", "rois"], { variantes: ["Auguste Escoffier"] }],
    ["Joël Robuchon", ["purée", "Michelin", "étoiles"], { variantes: ["Joel Robuchon"], partielles: ["Robuchon"] }],
    ["Alain Ducasse", ["Plaza", "Monaco", inc("duchesse", "duc", "Duc", "duc")], { partielles: ["Ducasse"] }],
  ]),
  moyen("np-554", "Fleuves d'Afrique", [
    ["Nil", ["Égypte", "Assouan", "Victoria"]],
    ["Congo", ["Kinshasa", "Brazzaville", "Zaïre"]],
    ["Niger", ["Bamako", "Niamey", "Tombouctou"]],
    ["Limpopo", ["Mozambique", "Kipling", "Botswana"]],
  ]),
  moyen("np-555", "Volcans", [
    ["Vésuve", ["Pompéi", "Naples", "Herculanum"], { variantes: ["Vesuve"] }],
    ["Etna", ["Sicile", "Empédocle", "Catane"]],
    ["Fuji", ["Japon", "estampe", "Hokusai"], { variantes: ["Fuji-Yama", "Fujiyama", "mont Fuji"] }],
    ["Krakatoa", ["Indonésie", "explosion", "tsunami"], { variantes: ["Krakatau"] }],
  ]),
  moyen("np-556", "Personnages de Notre-Dame de Paris", [
    ["Quasimodo", ["bossu", "cloches", "sonneur"]],
    ["Esmeralda", ["bohémienne", "chèvre", "Djali"], { variantes: ["Esméralda"] }],
    ["Frollo", ["archidiacre", "prêtre", "Claude"], { variantes: ["Claude Frollo"] }],
    ["Phœbus", ["capitaine", "soleil", "Châteaupers"], { variantes: ["Phoebus", "Phébus"] }],
  ]),
  moyen("np-557", "Personnages de Corneille", [
    ["Rodrigue", ["Cid", "cœur", "Diègue"]],
    ["Chimène", ["Gormas", "hais", "Cid"], { variantes: ["Chimene"] }],
    ["Cinna", ["Auguste", "clémence", "conjuration"]],
    ["Polyeucte", ["martyr", "Pauline", "Sévère"]],
  ]),
  moyen("np-558", "Châteaux de la Loire", [
    ["Chambord", ["escalier", "Sologne", "François"]],
    ["Chenonceau", ["Cher", "galerie", "dames"], { variantes: ["Chenonceaux"] }],
    ["Amboise", ["Clos-Lucé", "Léonard", "conjuration"]],
    ["Blois", ["Guise", "salamandre", "Poulain"]],
  ]),
  moyen("np-559", "Îles grecques", [
    ["Crète", ["Minotaure", "Héraklion", "Cnossos"], { variantes: ["Crete"] }],
    ["Rhodes", ["colosse", "Lindos", "Dodécanèse"]],
    ["Corfou", ["Sissi", "Ionienne", "Albanie"], { variantes: ["Corfu"] }],
    ["Santorin", ["caldeira", "Cyclades", "Atlantide"], { variantes: ["Santorini"] }],
  ]),
  moyen("np-560", "Capitales d'Amérique du Sud", [
    ["Lima", ["Pérou", "Pacifique", "Pizarro"]],
    ["Bogota", ["Colombie", "altitude", "Andes"], { variantes: ["Bogotá"] }],
    ["Caracas", ["Venezuela", "Bolivar", "Chávez"]],
    ["Quito", ["Équateur", "volcans", "Andes"]],
  ]),
  moyen("np-561", "Champions de ski", [
    ["Jean-Claude Killy", ["Grenoble", "Val-d'Isère", "triplé"], { variantes: ["Jean Claude Killy"], partielles: ["Killy"] }],
    ["Alberto Tomba", ["Bologne", "slalom", inc("cercueil", "tombe", "Tomb", "tomb")], { partielles: ["Tomba"] }],
    ["Ingemar Stenmark", ["Suède", "géant", "slalom"], { partielles: ["Stenmark"] }],
    ["Lindsey Vonn", ["Américaine", "descente", "Woods"], { partielles: ["Vonn"] }],
  ]),
  moyen("np-562", "Écrivains belges", [
    ["Simenon", ["Maigret", "Liège", "Orfèvres"], { variantes: ["Georges Simenon"] }],
    ["Amélie Nothomb", ["chapeaux", "Tokyo", "Stupeur"], { variantes: ["Amelie Nothomb"], partielles: ["Nothomb"] }],
    ["Marguerite Yourcenar", ["Hadrien", "Académie", "Mémoires"], { partielles: ["Yourcenar"] }],
    ["Maeterlinck", ["Pelléas", "Oiseau", "Nobel"], { variantes: ["Maurice Maeterlinck"] }],
  ]),
  moyen("np-563", "Philosophes français", [
    ["Descartes", ["cogito", "méthode", "Discours"], { variantes: ["René Descartes"] }],
    ["Bergson", ["durée", "rire", "élan"], { variantes: ["Henri Bergson"] }],
    ["Simone de Beauvoir", ["Castor", "Sartre", "Deuxième"], { partielles: ["Beauvoir", "de Beauvoir"] }],
    ["Foucault", ["folie", "prisons", "Surveiller"], { variantes: ["Michel Foucault"] }],
  ]),
  moyen("np-564", "Souveraines d'Europe", [
    ["Victoria", ["Albert", "Balmoral", "impératrice"], { variantes: ["reine Victoria"] }],
    ["Marie-Thérèse", ["Autriche", "Habsbourg", "Schönbrunn"], { variantes: ["Marie Thérèse", "Marie-Therese"] }],
    ["Isabelle la Catholique", ["Castille", "Colomb", "Ferdinand"], { variantes: ["Isabelle Ire de Castille", "Isabelle de Castille"] }],
    ["Élisabeth II", ["Windsor", "corgis", "jubilé"], { variantes: ["Elizabeth II", "Élisabeth 2", "Elisabeth II"] }],
  ]),
  moyen("np-565", "Comiques du cinéma muet", [
    ["Buster Keaton", ["impassible", "Mécano", "Malec"], { partielles: ["Keaton"] }],
    ["Harold Lloyd", ["horloge", "lunettes", "canotier"], { partielles: ["Lloyd"] }],
    ["Max Linder", ["Français", "moustache", "dandy"], { partielles: ["Linder"] }],
    ["Stan Laurel", ["Hardy", "maigre", "Anglais"], { partielles: ["Laurel"] }],
  ]),
  moyen("np-566", "Héros de Disney", [
    ["Simba", ["lion", "Mufasa", "roi"]],
    ["Mowgli", ["jungle", "Baloo", "Bagheera"]],
    ["Aladdin", ["lampe", "Jasmine", "génie"], { variantes: ["Aladin"] }],
    ["Dumbo", ["éléphant", "oreilles", "plume"]],
  ]),
  moyen("np-567", "Dramaturges anglo-saxons", [
    ["Shakespeare", ["Stratford", "Globe", "Hamlet"], { variantes: ["William Shakespeare"] }],
    ["Oscar Wilde", ["Dorian", "dandy", "Irlandais"], { partielles: ["Wilde"] }],
    ["Tennessee Williams", ["tramway", "chatte", "ménagerie"], { partielles: ["Williams"] }],
    ["Arthur Miller", ["Marilyn", "sorcières", "commis"], { partielles: ["Miller"] }],
  ]),
  moyen("np-568", "Fleuves d'Amérique", [
    ["Mississippi", ["Louisiane", "Twain", "Nouvelle-Orléans"], { variantes: ["Mississipi"] }],
    ["Amazone", ["forêt", "Manaus", "Brésil"]],
    ["Saint-Laurent", ["Montréal", "Québec", "Ontario"], { variantes: ["Saint Laurent"] }],
    ["Rio Grande", ["Mexique", "frontière", "Texas"], { variantes: ["Rio Bravo"] }],
  ]),
  moyen("np-569", "Stations balnéaires", [
    ["Deauville", ["planches", "Normandie", "Trouville"]],
    ["Biarritz", ["surf", "Basque", "Eugénie"]],
    ["Saint-Tropez", ["gendarme", "Bardot", "Var"], { variantes: ["Saint Tropez"] }],
    ["La Baule", ["Guérande", "plage", "baie"], { variantes: ["Baule"] }],
  ]),
  moyen("np-570", "Conquérants de l'espace", [
    ["Youri Gagarine", ["Vostok", "Soviétique", "premier"], { variantes: ["Iouri Gagarine"], partielles: ["Gagarine"] }],
    ["Thomas Pesquet", ["ISS", "Proxima", "Normand"], { partielles: ["Pesquet"] }],
    ["Buzz Aldrin", ["Apollo", "Lune", "deuxième"], { partielles: ["Aldrin"] }],
    ["Jean-Loup Chrétien", ["Français", "Saliout", "Soyouz"], { variantes: ["Jean-Loup Chretien"], partielles: ["Chrétien"] }],
  ]),
  moyen("np-571", "Inventeurs américains", [
    ["Graham Bell", ["téléphone", "sourds", "Écossais"], { variantes: ["Alexander Graham Bell"], partielles: ["Bell"] }],
    ["Henry Ford", ["chaîne", "Detroit", "automobile"], { partielles: ["Ford"] }],
    ["Nikola Tesla", ["alternatif", "bobine", "Edison"], { partielles: ["Tesla"] }],
    ["les frères Wright", ["Flyer", "aéroplane", "Kitty-Hawk"], { variantes: ["frères Wright"], partielles: ["Wright"] }],
  ]),
  moyen("np-572", "Grands chefs d'État du XXe siècle", [
    ["Churchill", ["cigare", "Blitz", "larmes"], { variantes: ["Winston Churchill"] }],
    ["Roosevelt", ["Yalta", "fauteuil", "polio"], { variantes: ["Franklin Roosevelt", "Franklin Delano Roosevelt"] }],
    ["Gandhi", ["sel", "non-violence", "Inde"], { variantes: ["Mahatma Gandhi"] }],
    ["Nelson Mandela", ["Robben", "apartheid", "Nobel"], { partielles: ["Mandela"] }],
  ]),
  moyen("np-573", "Danseurs et chorégraphes", [
    ["Noureev", ["Kirov", "transfuge", "Opéra"], { variantes: ["Noureïev", "Rudolf Noureev"] }],
    ["Nijinski", ["faune", "Diaghilev", "Ballets"], { variantes: ["Nijinsky"] }],
    ["Maurice Béjart", ["Boléro", "Lausanne", "Marseillais"], { variantes: ["Maurice Bejart"], partielles: ["Béjart", "Bejart"] }],
    ["Pina Bausch", ["Wuppertal", "Allemande", "danse-théâtre"], { partielles: ["Bausch"] }],
  ]),
  moyen("np-574", "Vignobles français", [
    ["Champagne", ["bulles", "Reims", "Épernay"]],
    ["Chablis", ["Bourgogne", "huîtres", "chardonnay"]],
    ["Beaujolais", ["nouveau", "gamay", "primeur"]],
    ["Médoc", ["Gironde", "Margaux", "Pauillac"], { variantes: ["Medoc"] }],
  ]),
  moyen("np-575", "Pointillistes et nabis", [
    ["Seurat", ["Jatte", "points", "cirque"], { variantes: ["Georges Seurat"] }],
    ["Signac", ["Saint-Tropez", "bateaux", "Fénéon"], { variantes: ["Paul Signac"] }],
    ["Bonnard", ["Nabis", "Marthe", "Cannet"], { variantes: ["Pierre Bonnard"] }],
    ["Vuillard", ["Nabis", "intérieurs", "mère"], { variantes: ["Édouard Vuillard"] }],
  ]),
];

export const LOT7_NOMS_DIFFICILE: ListeNomsPropres[] = [
  difficile("np-376", "Peintres réalistes et de la vie moderne", [
    ["Courbet", ["Ornans", "Enterrement", "Origine"], { variantes: ["Gustave Courbet"] }],
    ["Millet", ["Angélus", "glaneuses", "Barbizon"], { variantes: ["Jean-François Millet"] }],
    ["Manet", ["Olympia", "Déjeuner", "Folies-Bergère"], { variantes: ["Édouard Manet", "Edouard Manet"] }],
    ["Degas", ["danseuses", "Opéra", "quatorze"], { variantes: ["Edgar Degas"] }],
  ]),
  difficile("np-377", "Philosophes de Rome", [
    ["Sénèque", ["Néron", "Lucilius", "Cordoue"], { variantes: ["Seneque"] }],
    ["Lucrèce", ["atomes", "Nature", "épicurien"], { variantes: ["Lucrece"] }],
    ["Cicéron", ["Catilina", "orateur", "avocat"], { variantes: ["Ciceron"] }],
    ["Épictète", ["esclave", "Manuel", "stoïcien"], { variantes: ["Epictete"] }],
  ]),
  difficile("np-378", "Compositeurs de musiques de films", [
    ["Michel Legrand", ["Parapluies", "Cherbourg", "Demy"], { partielles: ["Legrand"] }],
    ["Ennio Morricone", ["western", "Leone", "Italien"], { partielles: ["Morricone"] }],
    ["John Williams", ["Spielberg", "Jedi", "requin"]],
    ["Maurice Jarre", ["Lawrence", "Jivago", "Jean-Michel"], { partielles: ["Jarre"] }],
  ]),
  difficile("np-379", "Mathématiciens français", [
    ["Évariste Galois", ["duel", "groupes", "vingt"], { variantes: ["Evariste Galois"], partielles: ["Galois"] }],
    ["Henri Poincaré", ["conjecture", "chaos", "Raymond"], { variantes: ["Henri Poincare"], partielles: ["Poincaré", "Poincare"] }],
    ["Laplace", ["démon", "transformée", "probabilités"], { variantes: ["Pierre-Simon de Laplace", "Pierre-Simon Laplace"] }],
    ["D'Alembert", ["Encyclopédie", "Diderot", "trouvé"], { variantes: ["d'Alembert", "Alembert", "Jean le Rond d'Alembert"] }],
  ]),
  difficile("np-380", "Architectes contemporains", [
    ["Renzo Piano", ["Beaubourg", "Shard", "Génois"], { partielles: ["Piano"] }],
    ["Jean Nouvel", ["Branly", "moucharabieh", "arabe"], { partielles: ["Nouvel"] }],
    ["Frank Gehry", ["Bilbao", "Guggenheim", "titane"], { partielles: ["Gehry"] }],
    ["Zaha Hadid", ["Irakienne", "courbes", "Pritzker"], { partielles: ["Hadid"] }],
  ]),
  difficile("np-381", "Écrivains japonais", [
    ["Mishima", ["seppuku", "Pavillon", "masque"], { variantes: ["Yukio Mishima"] }],
    ["Murakami", ["Kafka", "jazz", "Norvégien"], { variantes: ["Haruki Murakami"] }],
    ["Kawabata", ["Nobel", "Kyoto", "neige"], { variantes: ["Yasunari Kawabata"] }],
    ["Bashō", ["haïkus", "grenouille", "Edo"], { variantes: ["Basho", "Matsuo Bashō"] }],
  ]),
  difficile("np-382", "Cinéastes français contemporains", [
    ["Jean-Pierre Jeunet", ["Amélie", "Delicatessen", "Caro"], { variantes: ["Jean Pierre Jeunet"], partielles: ["Jeunet"] }],
    ["Agnès Varda", ["Cléo", "glaneurs", "Demy"], { variantes: ["Agnes Varda"], partielles: ["Varda"] }],
    ["Claude Lelouch", ["homme", "femme", "chabadabada"], { partielles: ["Lelouch"] }],
    ["Jacques Audiard", ["Prophète", "Palme", "Michel"], { partielles: ["Audiard"] }],
  ]),
  difficile("np-383", "Batailles de la guerre de Cent Ans", [
    ["Crécy", ["archers", "Édouard", "Philippe"], { variantes: ["Crecy"] }],
    ["Orléans", ["Jeanne", "siège", "Pucelle"], { variantes: ["Orleans"] }],
    ["Azincourt", ["Henry", "boue", "Pas-de-Calais"]],
    ["Poitiers", ["Jean", "captif", "Noir"]],
  ]),
  difficile("np-384", "Pères fondateurs américains", [
    ["Jefferson", ["Déclaration", "Monticello", "troisième"], { variantes: ["Thomas Jefferson"] }],
    ["Benjamin Franklin", ["paratonnerre", "Passy", "Philadelphie"], { partielles: ["Franklin"] }],
    ["Alexander Hamilton", ["Trésor", "duel", "Burr"], { partielles: ["Hamilton"] }],
    ["John Adams", ["deuxième", "président", "Massachusetts"], { partielles: ["Adams"] }],
  ]),
  difficile("np-385", "Théologiens et mystiques", [
    ["Thomas d'Aquin", ["Somme", "scolastique", "dominicain"], { variantes: ["saint Thomas d'Aquin", "Thomas d Aquin"] }],
    ["Augustin", ["Hippone", "Confessions", "Monique"], { variantes: ["saint Augustin"] }],
    ["Bossuet", ["Meaux", "oraisons", "aigle"], { variantes: ["Jacques-Bénigne Bossuet"] }],
    ["Thérèse d'Avila", ["Carmel", "extase", "Bernin"], { variantes: ["sainte Thérèse d'Avila", "Therese d'Avila"] }],
  ]),
  difficile("np-386", "Économistes", [
    ["Adam Smith", ["invisible", "Écossais", "Richesse"], { partielles: ["Smith"] }],
    ["Keynes", ["relance", "Bretton", "Cambridge"], { variantes: ["John Maynard Keynes"] }],
    ["Karl Marx", ["Capital", "Engels", "Trèves"], { partielles: ["Marx"] }],
    ["Ricardo", ["avantage", "rente", "comparatif"], { variantes: ["David Ricardo"] }],
  ]),
  difficile("np-387", "Sociologues", [
    ["Durkheim", ["suicide", "Épinal", "anomie"], { variantes: ["Émile Durkheim", "Emile Durkheim"] }],
    ["Max Weber", ["protestante", "charisme", "éthique"], { partielles: ["Weber"] }],
    ["Bourdieu", ["habitus", "Distinction", "Héritiers"], { variantes: ["Pierre Bourdieu"] }],
    ["Tocqueville", ["Amérique", "démocratie", "Ancien"], { variantes: ["Alexis de Tocqueville"] }],
  ]),
  difficile("np-388", "Psychanalystes", [
    ["Freud", ["Vienne", "divan", "inconscient"], { variantes: ["Sigmund Freud"] }],
    ["Jung", ["archétypes", "Zurich", "collectif"], { variantes: ["Carl Gustav Jung", "Carl Jung"] }],
    ["Lacan", ["miroir", "Séminaire", "stade"], { variantes: ["Jacques Lacan"] }],
    ["Adler", ["infériorité", "complexe", "Autrichien"], { variantes: ["Alfred Adler"] }],
  ]),
  difficile("np-389", "Cités disparues de l'Antiquité", [
    ["Babylone", ["Hammurabi", "jardins", "Euphrate"]],
    ["Carthage", ["Hannibal", "Didon", "puniques"]],
    ["Troie", ["cheval", "Priam", "Schliemann"]],
    ["Pompéi", ["Vésuve", "cendres", "fresques"], { variantes: ["Pompei"] }],
  ]),
  difficile("np-390", "Civilisations précolombiennes", [
    ["Aztèques", ["Tenochtitlan", "Cortés", "Mexico"], { variantes: ["Azteques", "Aztèque"] }],
    ["Mayas", ["Yucatán", "calendrier", "pyramides"], { variantes: ["Maya"] }],
    ["Incas", ["Cuzco", "Pizarro", "Machu-Picchu"], { variantes: ["Inca"] }],
    ["Olmèques", ["têtes", "colossales", "Mexique"], { variantes: ["Olmeques", "Olmèque"] }],
  ]),
  difficile("np-391", "Personnages de Cervantès", [
    ["Don Quichotte", ["Manche", "moulins", "chevalier"], { partielles: ["Quichotte"] }],
    ["Sancho Panza", ["écuyer", "âne", "gros"], { partielles: ["Sancho", "Panza"] }],
    ["Dulcinée", ["Toboso", "dame", "aimée"], { variantes: ["Dulcinee"] }],
    ["Rossinante", ["cheval", "haridelle", "maigre"]],
  ]),
  difficile("np-392", "Personnages de Dickens", [
    ["Oliver Twist", ["orphelin", "Fagin", "encore"], { partielles: ["Twist", "Oliver"] }],
    ["David Copperfield", ["Micawber", "magicien", "autobiographique"], { partielles: ["Copperfield"] }],
    ["Scrooge", ["Noël", "avare", "fantômes"], { variantes: ["Ebenezer Scrooge"] }],
    ["Pip", ["Estella", "Espérances", "Havisham"]],
  ]),
  difficile("np-393", "Héros de l'Ancien Testament", [
    ["Moïse", ["Sinaï", "Tables", "Égypte"], { variantes: ["Moise"] }],
    ["Samson", ["cheveux", "Dalila", "force"]],
    ["David", ["Goliath", "fronde", "roi"]],
    ["Noé", ["arche", "déluge", "colombe"], { variantes: ["Noe"] }],
  ]),
  difficile("np-394", "Sculpteurs français", [
    ["Bartholdi", ["Liberté", "Belfort", "lion"], { variantes: ["Auguste Bartholdi"] }],
    ["Carpeaux", ["Danse", "Opéra", "Valenciennes"], { variantes: ["Jean-Baptiste Carpeaux"] }],
    ["Maillol", ["Banyuls", "Méditerranée", "Catalan"], { variantes: ["Aristide Maillol"] }],
    ["Pompon", ["ours", "blanc", "animalier"], { variantes: ["François Pompon"] }],
  ]),
  difficile("np-395", "Ballets du répertoire", [
    ["Giselle", ["Adam", "folie", "paysanne"]],
    ["Coppélia", ["automate", "Delibes", "poupée"], { variantes: ["Coppelia"] }],
    ["Casse-Noisette", ["Noël", "Dragée", "Tchaïkovski"], { variantes: ["Casse-noisette", "Casse Noisette"] }],
    ["Boléro", ["Ravel", "crescendo", "Béjart"], { variantes: ["Bolero"] }],
  ]),
  difficile("np-396", "Souverains anglais", [
    ["Henri VIII", ["Tudor", "épouses", "anglicane"], { variantes: ["Henry VIII", "Henri 8"] }],
    ["Guillaume le Conquérant", ["Hastings", "Bayeux", "Normandie"], { variantes: ["Guillaume Ier", "Guillaume le Conquerant"] }],
    ["Richard Cœur de Lion", ["croisade", "Saladin", "Plantagenêt"], { variantes: ["Richard Coeur de Lion", "Richard Ier"] }],
    ["Élisabeth Ire", ["Armada", "vierge", "Stuart"], { variantes: ["Elizabeth Ire", "Élisabeth Iʳᵉ", "Elizabeth I", "Élisabeth 1re"] }],
  ]),
  difficile("np-397", "Tsars et tsarines", [
    ["Pierre le Grand", ["Saint-Pétersbourg", "barbes", "charpentier"], { variantes: ["Pierre Ier"] }],
    ["Ivan le Terrible", ["Kazan", "fils", "premier"], { variantes: ["Ivan IV"] }],
    ["Catherine II", ["Diderot", "Potemkine", "Allemande"], { variantes: ["Catherine la Grande", "Catherine 2"] }],
    ["Nicolas II", ["Raspoutine", "Ekaterinbourg", "Romanov"], { variantes: ["Nicolas 2"] }],
  ]),
  difficile("np-398", "Réformateurs protestants", [
    ["Luther", ["Wittenberg", "thèses", "Worms"], { variantes: ["Martin Luther"] }],
    ["Calvin", ["Genève", "prédestination", "Noyon"], { variantes: ["Jean Calvin"] }],
    ["Jan Hus", ["Prague", "bûcher", "Tchèque"], { variantes: ["Jean Hus"], partielles: ["Hus"] }],
    ["Zwingli", ["Zurich", "Suisse", "Marbourg"], { variantes: ["Ulrich Zwingli"] }],
  ]),
  difficile("np-399", "Favorites royales", [
    ["Madame de Pompadour", ["marquise", "Sèvres", "Poisson"], { variantes: ["la Pompadour", "marquise de Pompadour"], partielles: ["Pompadour"] }],
    ["Madame du Barry", ["comtesse", "guillotinée", "Louis XV"], { variantes: ["la du Barry", "comtesse du Barry", "Madame Du Barry"], partielles: ["du Barry", "Du Barry", "Barry"] }],
    ["Diane de Poitiers", ["Chenonceau", "Henri", "Anet"], { partielles: ["Diane"] }],
    ["Madame de Montespan", ["Athénaïs", "poisons", "Louis XIV"], { variantes: ["la Montespan", "marquise de Montespan"], partielles: ["Montespan"] }],
  ]),
  difficile("np-400", "Massifs du monde", [
    ["Himalaya", ["Everest", "sherpas", "Tibet"]],
    ["Andes", ["condor", "cordillère", "Chili"]],
    ["Atlas", ["Maroc", "titan", "Toubkal"]],
    ["Oural", ["Europe", "Sibérie", "Russie"]],
  ]),
];
