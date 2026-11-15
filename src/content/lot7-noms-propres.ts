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
    ["Givenchy", ["Hepburn", "Tiffany"], { variantes: ["Hubert de Givenchy"] }],
    ["Pierre Cardin", ["futuriste", "licences", inc("évêque", "cardinal", "Cardin", "cardin")], { partielles: ["Cardin"] }],
  ]),
  moyen("np-552", "Navigateurs de course au large", [
    ["Éric Tabarly", ["Bénodet", "Transat", inc("cigare", "tabac", "Taba", "taba")], { variantes: ["Eric Tabarly"], partielles: ["Tabarly"] }],
    ["Florence Arthaud", ["rhum", "fiancée", inc("peinture", "art", "Ar", "ar")], { partielles: ["Arthaud"] }],
    ["Ellen MacArthur", ["Anglaise", "Vendée", "solitaire"], { variantes: ["Ellen Mac Arthur"], partielles: ["MacArthur", "Mac Arthur"] }],
    ["Olivier de Kersauson", ["trimaran", "Jules-Verne", "Têtes"], { partielles: ["Kersauson", "de Kersauson"] }],
  ]),
  moyen("np-553", "Grands chefs cuisiniers", [
    ["Paul Bocuse", ["Lyon", "Collonges", inc("tasse", "bol", "Bo", "bo")], { partielles: ["Bocuse"] }],
    ["Escoffier", ["Melba", "Ritz"], { variantes: ["Auguste Escoffier"] }],
    ["Joël Robuchon", ["purée", "Michelin", inc("tunique", "robe", "Rob", "rob")], { variantes: ["Joel Robuchon"], partielles: ["Robuchon"] }],
    ["Alain Ducasse", ["Plaza", "Monaco", inc("marquis", "duc", "Duc", "duc")], { partielles: ["Ducasse"] }],
  ]),
  moyen("np-554", "Fleuves d'Afrique", [
    ["Nil", ["Égypte", "Assouan"]],
    ["Congo", ["Kinshasa", "Brazzaville"]],
    ["Niger", ["Bamako", "Niamey"]],
    ["Limpopo", ["Mozambique", "Kipling"]],
  ]),
  moyen("np-555", "Volcans", [
    ["Vésuve", ["Pompéi", "Naples"], { variantes: ["Vesuve"] }],
    ["Etna", ["Sicile", "Empédocle"]],
    ["Fuji", ["Japon", "estampe"], { variantes: ["Fuji-Yama", "Fujiyama", "mont Fuji"] }],
    ["Krakatoa", ["Indonésie", "explosion"], { variantes: ["Krakatau"] }],
  ]),
  moyen("np-556", "Personnages de Notre-Dame de Paris", [
    ["Quasimodo", ["bossu", "cloches"]],
    ["Esmeralda", ["bohémienne", "chèvre"], { variantes: ["Esméralda"] }],
    ["Frollo", ["archidiacre", "prêtre"], { variantes: ["Claude Frollo"] }],
    ["Phœbus", ["capitaine", "soleil"], { variantes: ["Phoebus", "Phébus"] }],
  ]),
  moyen("np-557", "Personnages de Corneille", [
    ["Rodrigue", ["Cid", "cœur"]],
    ["Chimène", ["Gormas", "hais"], { variantes: ["Chimene"] }],
    ["Cinna", ["Auguste", "clémence"]],
    ["Polyeucte", ["martyr", "Pauline"]],
  ]),
  moyen("np-558", "Châteaux de la Loire", [
    ["Chambord", ["escalier", "Sologne"]],
    ["Chenonceau", ["Cher", "galerie"], { variantes: ["Chenonceaux"] }],
    ["Amboise", ["Clos-Lucé", "Léonard"]],
    ["Blois", ["Guise", "salamandre"]],
  ]),
  moyen("np-559", "Îles grecques", [
    ["Crète", ["Minotaure", "Héraklion"], { variantes: ["Crete"] }],
    ["Rhodes", ["colosse", "Lindos"]],
    ["Corfou", ["Sissi", "Ionienne"], { variantes: ["Corfu"] }],
    ["Santorin", ["caldeira", "Cyclades"], { variantes: ["Santorini"] }],
  ]),
  moyen("np-560", "Capitales d'Amérique du Sud", [
    ["Lima", ["Pérou", inc("râpe", "lime", "Lim", "lim")]],
    ["Bogota", ["Colombie", "altitude"], { variantes: ["Bogotá"] }],
    ["Caracas", ["Venezuela", "Bolivar"]],
    ["Quito", ["Équateur", "volcans"]],
  ]),
  moyen("np-561", "Champions de ski", [
    ["Jean-Claude Killy", ["Grenoble", "Val-d'Isère"], { variantes: ["Jean Claude Killy"], partielles: ["Killy"] }],
    ["Alberto Tomba", ["Bologne", "slalom", inc("cercueil", "tombe", "Tomb", "tomb")], { partielles: ["Tomba"] }],
    ["Ingemar Stenmark", ["Suède", "géant"], { partielles: ["Stenmark"] }],
    ["Lindsey Vonn", ["Américaine", "descente"], { partielles: ["Vonn"] }],
  ]),
  moyen("np-562", "Écrivains belges", [
    ["Simenon", ["Maigret", "Liège"], { variantes: ["Georges Simenon"] }],
    ["Amélie Nothomb", ["chapeaux", "Tokyo"], { variantes: ["Amelie Nothomb"], partielles: ["Nothomb"] }],
    ["Marguerite Yourcenar", ["Hadrien", "Académie"], { partielles: ["Yourcenar"] }],
    ["Maeterlinck", ["Pelléas", "Oiseau"], { variantes: ["Maurice Maeterlinck"] }],
  ]),
  moyen("np-563", "Philosophes français", [
    ["Descartes", ["cogito", "méthode", inc("jeu", "cartes", "cartes", "cartes", "fin")], { variantes: ["René Descartes"] }],
    ["Bergson", ["durée", "rire"], { variantes: ["Henri Bergson"] }],
    ["Simone de Beauvoir", ["Castor", "Sartre"], { partielles: ["Beauvoir", "de Beauvoir"] }],
    ["Foucault", ["folie", "prisons"], { variantes: ["Michel Foucault"] }],
  ]),
  moyen("np-564", "Souveraines d'Europe", [
    ["Victoria", ["Albert", "Balmoral"], { variantes: ["reine Victoria"] }],
    ["Marie-Thérèse", ["Autriche", "Habsbourg"], { variantes: ["Marie Thérèse", "Marie-Therese"] }],
    ["Isabelle la Catholique", ["Castille", "Colomb"], { variantes: ["Isabelle Ire de Castille", "Isabelle de Castille"] }],
    ["Élisabeth II", ["Windsor", "corgis"], { variantes: ["Elizabeth II", "Élisabeth 2", "Elisabeth II"] }],
  ]),
  moyen("np-565", "Comiques du cinéma muet", [
    ["Buster Keaton", ["impassible", "Mécano"], { partielles: ["Keaton"] }],
    ["Harold Lloyd", ["horloge", "lunettes"], { partielles: ["Lloyd"] }],
    ["Max Linder", ["Français", "moustache"], { partielles: ["Linder"] }],
    ["Stan Laurel", ["Hardy", "maigre"], { partielles: ["Laurel"] }],
  ]),
  moyen("np-566", "Héros de Disney", [
    ["Simba", ["lion", "Mufasa"]],
    ["Mowgli", ["jungle", "Baloo"]],
    ["Aladdin", ["lampe", "Jasmine"], { variantes: ["Aladin"] }],
    ["Dumbo", ["éléphant", "oreilles"]],
  ]),
  moyen("np-567", "Dramaturges anglo-saxons", [
    ["Shakespeare", ["Stratford", "Globe"], { variantes: ["William Shakespeare"] }],
    ["Oscar Wilde", ["Dorian", "dandy"], { partielles: ["Wilde"] }],
    ["Tennessee Williams", ["tramway", "chatte"], { partielles: ["Williams"] }],
    ["Arthur Miller", ["Marilyn", "sorcières"], { partielles: ["Miller"] }],
  ]),
  moyen("np-568", "Fleuves d'Amérique", [
    ["Mississippi", ["Louisiane", "Twain"], { variantes: ["Mississipi"] }],
    ["Amazone", ["forêt", "Manaus"]],
    ["Saint-Laurent", ["Montréal", "Québec"], { variantes: ["Saint Laurent"] }],
    ["Rio Grande", ["Mexique", "frontière"], { variantes: ["Rio Bravo"] }],
  ]),
  moyen("np-569", "Stations balnéaires", [
    ["Deauville", ["planches", "Normandie"]],
    ["Biarritz", ["surf", "Basque"]],
    ["Saint-Tropez", ["gendarme", "Bardot"], { variantes: ["Saint Tropez"] }],
    ["La Baule", ["Guérande", "plage"], { variantes: ["Baule"] }],
  ]),
  moyen("np-570", "Conquérants de l'espace", [
    ["Youri Gagarine", ["Vostok", "Soviétique"], { variantes: ["Iouri Gagarine"], partielles: ["Gagarine"] }],
    ["Thomas Pesquet", ["ISS", "Proxima"], { partielles: ["Pesquet"] }],
    ["Buzz Aldrin", ["Apollo", "Lune"], { partielles: ["Aldrin"] }],
    ["Jean-Loup Chrétien", ["Français", "Saliout"], { variantes: ["Jean-Loup Chretien"], partielles: ["Chrétien"] }],
  ]),
  moyen("np-571", "Inventeurs américains", [
    ["Graham Bell", ["téléphone", "sourds"], { variantes: ["Alexander Graham Bell"], partielles: ["Bell"] }],
    ["Henry Ford", ["chaîne", "Detroit"], { partielles: ["Ford"] }],
    ["Nikola Tesla", ["alternatif", "bobine"], { partielles: ["Tesla"] }],
    ["les frères Wright", ["Flyer", "aéroplane"], { variantes: ["frères Wright"], partielles: ["Wright"] }],
  ]),
  moyen("np-572", "Grands chefs d'État du XXe siècle", [
    ["Churchill", ["cigare", "Blitz"], { variantes: ["Winston Churchill"] }],
    ["Roosevelt", ["Yalta", "fauteuil"], { variantes: ["Franklin Roosevelt", "Franklin Delano Roosevelt"] }],
    ["Gandhi", ["sel", "non-violence"], { variantes: ["Mahatma Gandhi"] }],
    ["Nelson Mandela", ["Robben", "apartheid"], { partielles: ["Mandela"] }],
  ]),
  moyen("np-573", "Danseurs et chorégraphes", [
    ["Noureev", ["Kirov", "transfuge"], { variantes: ["Noureïev", "Rudolf Noureev"] }],
    ["Nijinski", ["faune", "Diaghilev"], { variantes: ["Nijinsky"] }],
    ["Maurice Béjart", ["Boléro", "Lausanne"], { variantes: ["Maurice Bejart"], partielles: ["Béjart", "Bejart"] }],
    ["Pina Bausch", ["Wuppertal", "Allemande"], { partielles: ["Bausch"] }],
  ]),
  moyen("np-574", "Vignobles français", [
    ["Champagne", ["bulles", "Reims"]],
    ["Chablis", ["Bourgogne", "huîtres"]],
    ["Beaujolais", ["nouveau", "gamay"]],
    ["Médoc", ["Gironde", "Margaux"], { variantes: ["Medoc"] }],
  ]),
  moyen("np-575", "Pointillistes et nabis", [
    ["Seurat", ["Jatte", "points"], { variantes: ["Georges Seurat"] }],
    ["Signac", ["Saint-Tropez", "bateaux"], { variantes: ["Paul Signac"] }],
    ["Bonnard", ["Nabis", "Marthe"], { variantes: ["Pierre Bonnard"] }],
    ["Vuillard", ["Nabis", "intérieurs"], { variantes: ["Édouard Vuillard"] }],
  ]),
];

export const LOT7_NOMS_DIFFICILE: ListeNomsPropres[] = [
  difficile("np-376", "Préraphaélites", [
    ["Rossetti", ["Beata", "Siddal"], { variantes: ["Dante Gabriel Rossetti"] }],
    ["Millais", ["Ophélie", "noyée"], { variantes: ["John Everett Millais"] }],
    ["Burne-Jones", ["Morris", "vitraux"], { variantes: ["Edward Burne-Jones", "Burne Jones"] }],
    ["Waterhouse", ["Shalott", "nymphes"], { variantes: ["John William Waterhouse"] }],
  ]),
  difficile("np-377", "Philosophes de Rome", [
    ["Sénèque", ["Néron", "Lucilius"], { variantes: ["Seneque"] }],
    ["Lucrèce", ["atomes", "clinamen"], { variantes: ["Lucrece"] }],
    ["Cicéron", ["Catilina", "orateur"], { variantes: ["Ciceron"] }],
    ["Épictète", ["esclave", "Manuel"], { variantes: ["Epictete"] }],
  ]),
  difficile("np-378", "Compositeurs de la Renaissance", [
    ["Josquin des Prés", ["Déploration", "Ockeghem"], { variantes: ["Josquin des Prez"], partielles: ["Josquin"] }],
    ["Palestrina", ["Trente", "polyphonie"]],
    ["Roland de Lassus", ["Mons", "Munich"], { variantes: ["Orlande de Lassus"], partielles: ["Lassus"] }],
    ["Clément Janequin", ["oiseaux", "Marignan"], { variantes: ["Clement Janequin"], partielles: ["Janequin"] }],
  ]),
  difficile("np-379", "Mathématiciens français", [
    ["Évariste Galois", ["duel", "groupes"], { variantes: ["Evariste Galois"], partielles: ["Galois"] }],
    ["Henri Poincaré", ["conjecture", "chaos"], { variantes: ["Henri Poincare"], partielles: ["Poincaré", "Poincare"] }],
    ["Laplace", ["démon", "transformée"], { variantes: ["Pierre-Simon de Laplace", "Pierre-Simon Laplace"] }],
    ["Cauchy", ["suites", "intégrale"], { variantes: ["Augustin Cauchy", "Augustin-Louis Cauchy"] }],
  ]),
  difficile("np-380", "Architectes contemporains", [
    ["Renzo Piano", ["Beaubourg", "Shard"], { partielles: ["Piano"] }],
    ["Jean Nouvel", ["Branly", "moucharabieh"], { partielles: ["Nouvel"] }],
    ["Frank Gehry", ["Bilbao", "Guggenheim"], { partielles: ["Gehry"] }],
    ["Zaha Hadid", ["Irakienne", "courbes"], { partielles: ["Hadid"] }],
  ]),
  difficile("np-381", "Écrivains japonais", [
    ["Mishima", ["seppuku", "Pavillon"], { variantes: ["Yukio Mishima"] }],
    ["Murakami", ["Kafka", "jazz"], { variantes: ["Haruki Murakami"] }],
    ["Kawabata", ["Nobel", "Kyoto"], { variantes: ["Yasunari Kawabata"] }],
    ["Tanizaki", ["ombre", "Éloge"], { variantes: ["Junichiro Tanizaki", "Jun'ichirō Tanizaki"] }],
  ]),
  difficile("np-382", "Cinéastes russes et soviétiques", [
    ["Eisenstein", ["Potemkine", "Odessa"], { variantes: ["Sergueï Eisenstein", "Serguei Eisenstein"] }],
    ["Tarkovski", ["Solaris", "Stalker"], { variantes: ["Tarkovsky", "Andreï Tarkovski"] }],
    ["Dziga Vertov", ["caméra", "Kinoglaz"], { partielles: ["Vertov"] }],
    ["Poudovkine", ["Mère", "Gorki"], { variantes: ["Pudovkin", "Vsevolod Poudovkine"] }],
  ]),
  difficile("np-383", "Batailles de la guerre de Cent Ans", [
    ["Crécy", ["archers", "Édouard"], { variantes: ["Crecy"] }],
    ["Orléans", ["Jeanne", "siège"], { variantes: ["Orleans"] }],
    ["Azincourt", ["Henry", "boue"]],
    ["Castillon", ["canons", "Talbot"]],
  ]),
  difficile("np-384", "Pères fondateurs américains", [
    ["Jefferson", ["Déclaration", "Monticello"], { variantes: ["Thomas Jefferson"] }],
    ["Benjamin Franklin", ["paratonnerre", "Passy"], { partielles: ["Franklin"] }],
    ["Alexander Hamilton", ["Trésor", "duel"], { partielles: ["Hamilton"] }],
    ["John Adams", ["Boston", "Quincy"], { partielles: ["Adams"] }],
  ]),
  difficile("np-385", "Théologiens et mystiques", [
    ["Thomas d'Aquin", ["Somme", "scolastique"], { variantes: ["saint Thomas d'Aquin", "Thomas d Aquin"] }],
    ["Augustin", ["Hippone", "Confessions"], { variantes: ["saint Augustin"] }],
    ["Eckhart", ["rhénan", "détachement"], { variantes: ["Maître Eckhart", "Maitre Eckhart"] }],
    ["Thérèse d'Avila", ["Carmel", "extase"], { variantes: ["sainte Thérèse d'Avila", "Therese d'Avila"] }],
  ]),
  difficile("np-386", "Économistes", [
    ["Adam Smith", ["invisible", "Écossais"], { partielles: ["Smith"] }],
    ["Keynes", ["relance", "Bretton"], { variantes: ["John Maynard Keynes"] }],
    ["Karl Marx", ["Capital", "Engels"], { partielles: ["Marx"] }],
    ["Ricardo", ["avantage", "rente"], { variantes: ["David Ricardo"] }],
  ]),
  difficile("np-387", "Sociologues", [
    ["Durkheim", ["suicide", "Épinal"], { variantes: ["Émile Durkheim", "Emile Durkheim"] }],
    ["Max Weber", ["protestante", "charisme"], { partielles: ["Weber"] }],
    ["Bourdieu", ["habitus", "Distinction"], { variantes: ["Pierre Bourdieu"] }],
    ["Tocqueville", ["Amérique", "démocratie"], { variantes: ["Alexis de Tocqueville"] }],
  ]),
  difficile("np-388", "Psychanalystes", [
    ["Freud", ["Vienne", "divan"], { variantes: ["Sigmund Freud"] }],
    ["Jung", ["archétypes", "Zurich"], { variantes: ["Carl Gustav Jung", "Carl Jung"] }],
    ["Lacan", ["miroir", "Séminaire"], { variantes: ["Jacques Lacan"] }],
    ["Adler", ["infériorité", "complexe"], { variantes: ["Alfred Adler"] }],
  ]),
  difficile("np-389", "Dynasties chinoises", [
    ["Ming", ["porcelaine", "Cité"]],
    ["Han", ["papier", "soie"]],
    ["Tang", ["poésie", "Xi'an"]],
    ["Qing", ["Mandchous", "Puyi"], { variantes: ["Ts'ing", "Tsing"] }],
  ]),
  difficile("np-390", "Civilisations précolombiennes", [
    ["Aztèques", ["Tenochtitlan", "Cortés"], { variantes: ["Azteques", "Aztèque"] }],
    ["Mayas", ["Yucatán", "calendrier"], { variantes: ["Maya"] }],
    ["Incas", ["Cuzco", "Pizarro"], { variantes: ["Inca"] }],
    ["Olmèques", ["têtes", "colossales"], { variantes: ["Olmeques", "Olmèque"] }],
  ]),
  difficile("np-391", "Personnages de Cervantès", [
    ["Don Quichotte", ["Manche", "moulins"], { partielles: ["Quichotte"] }],
    ["Sancho Panza", ["écuyer", "âne"], { partielles: ["Sancho", "Panza"] }],
    ["Dulcinée", ["Toboso", "dame"], { variantes: ["Dulcinee"] }],
    ["Rossinante", ["cheval", "haridelle"]],
  ]),
  difficile("np-392", "Personnages de Dickens", [
    ["Oliver Twist", ["orphelin", "Fagin"], { partielles: ["Twist", "Oliver"] }],
    ["David Copperfield", ["Micawber", "magicien"], { partielles: ["Copperfield"] }],
    ["Scrooge", ["Noël", "avare"], { variantes: ["Ebenezer Scrooge"] }],
    ["Pip", ["Estella", "Espérances"]],
  ]),
  difficile("np-393", "Héros de l'Énéide", [
    ["Énée", ["Troie", "Virgile"], { variantes: ["Enee"] }],
    ["Didon", ["Carthage", "bûcher"]],
    ["Turnus", ["Rutules", "Lavinia"]],
    ["Ascagne", ["Iule", "Albe"]],
  ]),
  difficile("np-394", "Peintres du Quattrocento", [
    ["Masaccio", ["Brancacci", "Trinité"]],
    ["Uccello", ["Romano", "perspective"], { variantes: ["Paolo Uccello"] }],
    ["Piero della Francesca", ["Arezzo", "Urbino"], { partielles: ["Piero"] }],
    ["Mantegna", ["Mantoue", "raccourci"], { variantes: ["Andrea Mantegna"] }],
  ]),
  difficile("np-395", "Ballets du répertoire", [
    ["Giselle", ["willis", "Adam"]],
    ["Coppélia", ["automate", "Delibes"], { variantes: ["Coppelia"] }],
    ["Casse-Noisette", ["Noël", "Dragée"], { variantes: ["Casse-noisette", "Casse Noisette"] }],
    ["Boléro", ["Ravel", "crescendo"], { variantes: ["Bolero"] }],
  ]),
  difficile("np-396", "Souverains anglais", [
    ["Henri VIII", ["Tudor", "épouses"], { variantes: ["Henry VIII", "Henri 8"] }],
    ["Guillaume le Conquérant", ["Hastings", "Bayeux"], { variantes: ["Guillaume Ier", "Guillaume le Conquerant"] }],
    ["Richard Cœur de Lion", ["croisade", "Saladin"], { variantes: ["Richard Coeur de Lion", "Richard Ier"] }],
    ["Élisabeth Ire", ["Armada", "vierge"], { variantes: ["Elizabeth Ire", "Élisabeth Iʳᵉ", "Elizabeth I", "Élisabeth 1re"] }],
  ]),
  difficile("np-397", "Tsars et tsarines", [
    ["Pierre le Grand", ["Saint-Pétersbourg", "barbes"], { variantes: ["Pierre Ier"] }],
    ["Ivan le Terrible", ["Kazan", "opritchnina"], { variantes: ["Ivan IV"] }],
    ["Catherine II", ["Diderot", "Potemkine"], { variantes: ["Catherine la Grande", "Catherine 2"] }],
    ["Nicolas II", ["Raspoutine", "Ekaterinbourg"], { variantes: ["Nicolas 2"] }],
  ]),
  difficile("np-398", "Réformateurs protestants", [
    ["Luther", ["Wittenberg", "thèses"], { variantes: ["Martin Luther"] }],
    ["Calvin", ["Genève", "prédestination"], { variantes: ["Jean Calvin"] }],
    ["Jan Hus", ["Prague", "bûcher"], { variantes: ["Jean Hus"], partielles: ["Hus"] }],
    ["Zwingli", ["Zurich", "Kappel"], { variantes: ["Ulrich Zwingli"] }],
  ]),
  difficile("np-399", "Égéries et muses", [
    ["Lou Andreas-Salomé", ["Nietzsche", "Rilke"], { variantes: ["Lou Andreas Salomé", "Lou Salomé"], partielles: ["Andreas-Salomé", "Salomé"] }],
    ["Alma Mahler", ["Gropius", "Kokoschka"], { partielles: ["Alma"] }],
    ["Camille Claudel", ["Rodin", "Valse"], { partielles: ["Claudel"] }],
    ["Juliette Drouet", ["Hugo", "Guernesey"], { partielles: ["Drouet"] }],
  ]),
  difficile("np-400", "Massifs du monde", [
    ["Himalaya", ["Everest", "sherpas"]],
    ["Andes", ["condor", "cordillère"]],
    ["Atlas", ["Maroc", "titan"]],
    ["Oural", ["Europe", "Sibérie"]],
  ]),
];
