import type { Brique, Difficulte, ListeNomsPropres, NomPropre } from "../engine/types";
import { assoc, inc } from "./briques";

/**
 * Lot 8 : 25 listes de Noms Propres de niveau moyen (np-576 à np-600) et 25 de niveau difficile (np-451 à
 * np-475), rédigées par Claude, à relire (version 2026-11-16). Un mot par brique, sauf un nom de personne ou
 * de lieu ; jamais un mot du nom marqué ; nom de famille seul accepté pour les personnes.
 */
const VERSION = "2026-11-16";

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

export const LOT8_NOMS_MOYEN: ListeNomsPropres[] = [
  moyen("np-576", "Héros de séries télévisées", [
    ["Columbo", ["imperméable", "lieutenant", inc("pigeon", "colombe", "Colom", "colom")]],
    ["MacGyver", ["bricoleur", "trombone"], { variantes: ["Mac Gyver", "McGyver"] }],
    ["Derrick", ["inspecteur", "Munich"]],
    ["Navarro", ["commissaire", "Hanin"]],
  ]),
  moyen("np-577", "Auteurs de romans policiers", [
    ["Agatha Christie", ["Poirot", "Orient-Express"], { partielles: ["Christie"] }],
    ["Conan Doyle", ["Sherlock", "Watson"], { variantes: ["Arthur Conan Doyle"], partielles: ["Doyle"] }],
    ["Maurice Leblanc", ["Lupin", "Étretat", inc("noir", "blanc", "blanc", "blanc", "fin")], { partielles: ["Leblanc"] }],
    ["Gaston Leroux", ["Rouletabille", "Opéra", inc("brun", "roux", "roux", "roux", "fin")], { partielles: ["Leroux"] }],
  ]),
  moyen("np-578", "Pays d'Asie du Sud-Est", [
    ["Vietnam", ["Hanoï", "Saïgon"], { variantes: ["Viêt Nam", "Viet Nam", "Viêtnam"] }],
    ["Thaïlande", ["Bangkok", "Siam"], { variantes: ["Thailande"] }],
    ["Cambodge", ["Angkor", "Khmers"]],
    ["Laos", ["Vientiane", "Mékong"]],
  ]),
  moyen("np-579", "Capitales africaines", [
    ["Dakar", ["Gorée", "rallye"]],
    ["Nairobi", ["Kenya", "safari"]],
    ["Le Caire", ["Gizeh", "Tahrir"], { variantes: ["Caire"] }],
    ["Tunis", ["Carthage", "Bourguiba"]],
  ]),
  moyen("np-580", "Rivières de France", [
    ["Dordogne", ["Périgord", "Bergerac"]],
    ["Marne", ["taxis", "Champagne"]],
    ["Durance", ["Provence", "Sisteron"]],
    ["Ardèche", ["canoë", "gorges"], { variantes: ["Ardeche"] }],
  ]),
  moyen("np-581", "Reines de France", [
    ["Marie-Antoinette", ["Trianon", "brioche", "Autrichienne"], { variantes: ["Marie Antoinette"] }],
    ["Anne d'Autriche", ["Mazarin", "ferrets"]],
    ["Marie de Médicis", ["Luxembourg", "Rubens"], { variantes: ["Marie de Medicis"] }],
    ["Marguerite de Valois", ["Dumas", "Navarre", "Saint-Barthélemy"], { variantes: ["la reine Margot", "reine Margot", "Margot"], surnoms: ["la reine Margot", "reine Margot", "Margot"] }],
  ]),
  moyen("np-582", "Généraux de la Seconde Guerre mondiale", [
    ["Leclerc", ["Koufra", "Strasbourg"], { variantes: ["Philippe Leclerc", "maréchal Leclerc", "Leclerc de Hauteclocque"] }],
    ["Patton", ["blindés", "Bastogne"], { variantes: ["George Patton"] }],
    ["Rommel", ["désert", "renard"], { variantes: ["Erwin Rommel"] }],
    ["Eisenhower", ["débarquement", "président"], { variantes: ["Dwight Eisenhower"] }],
  ]),
  moyen("np-583", "Champions de natation", [
    ["Laure Manaudou", ["Athènes", "Florent"], { partielles: ["Manaudou"] }],
    ["Mark Spitz", ["moustache", "Munich"], { partielles: ["Spitz"] }],
    ["Johnny Weissmuller", ["Tarzan", "Hollywood"], { partielles: ["Weissmuller"] }],
    ["Ian Thorpe", ["Australien", "torpille"], { partielles: ["Thorpe"] }],
  ]),
  moyen("np-584", "Champions de boxe", [
    ["Marcel Cerdan", ["Piaf", "Casablanca"], { partielles: ["Cerdan"] }],
    ["Mike Tyson", ["oreille", "Holyfield"], { partielles: ["Tyson"] }],
    ["Georges Carpentier", ["Dempsey", "orchidée"], { partielles: ["Carpentier"] }],
    ["Rocky Marciano", ["invaincu", "poids-lourds"], { partielles: ["Marciano"] }],
  ]),
  moyen("np-585", "Monuments de Londres", [
    ["Big Ben", ["horloge", "Parlement"]],
    ["Tower Bridge", ["Tamise", "pont-levis"]],
    ["Buckingham", ["reine", "relève"], { variantes: ["Buckingham Palace"] }],
    ["Westminster", ["abbaye", "couronnement"], { variantes: ["abbaye de Westminster"] }],
  ]),
  moyen("np-586", "Lieux de Paris", [
    ["Champs-Élysées", ["avenue", "défilé"], { variantes: ["Champs Élysées", "Champs-Elysées", "Champs Elysees"] }],
    ["Concorde", ["obélisque", "guillotine"], { variantes: ["place de la Concorde"] }],
    ["Vendôme", ["colonne", "joailliers"], { variantes: ["place Vendôme", "Vendome"] }],
    ["Montmartre", ["butte", "Tertre"]],
  ]),
  moyen("np-587", "Grands musées", [
    ["Louvre", ["Joconde", "pyramide"]],
    ["Prado", ["Madrid", "Ménines"]],
    ["Orsay", ["gare", "impressionnistes"], { variantes: ["musée d'Orsay"] }],
    ["Offices", ["Florence", "Botticelli"], { variantes: ["galerie des Offices"] }],
  ]),
  moyen("np-588", "Étoiles et constellations", [
    ["Orion", ["chasseur", "baudrier"]],
    ["Cassiopée", ["reine", "Andromède"], { variantes: ["Cassiopee"] }],
    ["Grande Ourse", ["casserole", "chariot"], { variantes: ["la Grande Ourse"] }],
    ["Sirius", ["Chien", "brillante"]],
  ]),
  moyen("np-589", "Personnages de Racine", [
    ["Britannicus", ["Agrippine", "empoisonné"]],
    ["Bérénice", ["Titus", "Palestine"], { variantes: ["Berenice"] }],
    ["Athalie", ["Joas", "songe"]],
    ["Hippolyte", ["Phèdre", "Thésée"]],
  ]),
  moyen("np-590", "Personnages de Pagnol", [
    ["Fanny", ["Marius", "Marseille"]],
    ["César", ["Marius", "bistrot"], { variantes: ["Cesar"] }],
    ["Panisse", ["Marius", "voilier"]],
    ["Ugolin", ["Florette", "œillets"]],
  ]),
  moyen("np-591", "Personnages de Pixar", [
    ["Woody", ["shérif", "cow-boy"]],
    ["Buzz l'Éclair", ["astronaute", "infini"], { variantes: ["Buzz l'Eclair", "Buzz"] }],
    ["Wall-E", ["robot", "déchets"], { variantes: ["Wall E", "Walle", "WALL-E"] }],
    ["Flash McQueen", ["Cars", "bolide"], { variantes: ["Flash Mc Queen"], partielles: ["McQueen"] }],
  ]),
  moyen("np-592", "La famille Simpson", [
    ["Homer", ["donut", "Duff"]],
    ["Bart", ["skate", "garnement"]],
    ["Lisa", ["saxophone", "végétarienne"]],
    ["Marge", ["chignon", "mère"]],
  ]),
  moyen("np-593", "Horlogers et joailliers", [
    ["Rolex", ["Oyster", "Daytona"]],
    ["Cartier", ["Tank", "panthère"]],
    ["Swatch", ["plastique", "Hayek"]],
    ["Omega", ["Speedmaster", "Lune"], { variantes: ["Oméga"] }],
  ]),
  moyen("np-594", "Canaux", [
    ["Suez", ["Lesseps", "Égypte"]],
    ["Panama", ["isthme", "chapeau"]],
    ["Corinthe", ["Péloponnèse", "raisins"]],
    ["canal du Midi", ["Riquet", "Toulouse"], { variantes: ["Canal du Midi"] }],
  ]),
  moyen("np-595", "Villes de Belgique", [
    ["Bruges", ["canaux", "béguinage"]],
    ["Gand", ["Flandre", "agneau"], { variantes: ["Gent"] }],
    ["Liège", ["gaufre", "Meuse"], { variantes: ["Liege"] }],
    ["Anvers", ["diamants", "Escaut"], { variantes: ["Antwerpen"] }],
  ]),
  moyen("np-596", "Villes suisses", [
    ["Genève", ["Léman", "jet"], { variantes: ["Geneve"] }],
    ["Lausanne", ["olympisme", "Ouchy"]],
    ["Zurich", ["banques", "Limmat"], { variantes: ["Zürich"] }],
    ["Bâle", ["Rhin", "carnaval"], { variantes: ["Bale", "Basel"] }],
  ]),
  moyen("np-597", "Navires célèbres", [
    ["Titanic", ["iceberg", "DiCaprio"]],
    ["Bounty", ["mutinerie", "Tahiti"]],
    ["Mayflower", ["pèlerins", "Plymouth"]],
    ["Calypso", ["Cousteau", "océanographie"]],
  ]),
  moyen("np-598", "Chevaux célèbres", [
    ["Bucéphale", ["Alexandre", "ombre"], { variantes: ["Bucephale"] }],
    ["Jolly Jumper", ["Morris", "cow-boy"]],
    ["Pégase", ["ailes", "Méduse"], { variantes: ["Pegase"] }],
    ["Tornado", ["Zorro", "noir"]],
  ]),
  moyen("np-599", "Chiens de fiction", [
    ["Rantanplan", ["Dalton", "nigaud"]],
    ["Idéfix", ["Obélix", "menhir"], { variantes: ["Idefix"] }],
    ["Snoopy", ["beagle", "Charlie"]],
    ["Pluto", ["Mickey", "planète"]],
  ]),
  moyen("np-600", "Héros de dessins animés japonais", [
    ["Goldorak", ["Actarus", "robot"]],
    ["Albator", ["corsaire", "Arcadia"]],
    ["Candy", ["orpheline", "Terry"]],
    ["Goku", ["Dragon-Ball", "nuage"], { variantes: ["Son Goku", "Sangoku", "San Goku"] }],
  ]),
];

export const LOT8_NOMS_DIFFICILE: ListeNomsPropres[] = [
  difficile("np-451", "Peintres français du Grand Siècle", [
    ["Poussin", ["Arcadie", "bergers", inc("coq", "poule", "Pou", "pou")], { variantes: ["Nicolas Poussin"] }],
    ["Georges de La Tour", ["chandelle", "Lunéville"], { partielles: ["La Tour", "de La Tour"] }],
    ["Claude Lorrain", ["ports", "couchants"], { variantes: ["le Lorrain", "Claude Gellée"], partielles: ["Lorrain"] }],
    ["Philippe de Champaigne", ["jansénistes", "Richelieu"], { partielles: ["Champaigne", "de Champaigne"] }],
  ]),
  difficile("np-452", "Théâtre de Victor Hugo", [
    ["Hernani", ["bataille", "gilet"]],
    ["Ruy Blas", ["laquais", "reine"]],
    ["Lucrèce Borgia", ["poison", "Ferrare"], { variantes: ["Lucrece Borgia"], partielles: ["Borgia"] }],
    ["Triboulet", ["bouffon", "Rigoletto"]],
  ]),
  difficile("np-453", "Peintres de Montmartre", [
    ["Toulouse-Lautrec", ["Moulin-Rouge", "affiches"], { variantes: ["Henri de Toulouse-Lautrec", "Toulouse Lautrec"], partielles: ["Lautrec"] }],
    ["Renoir", ["Galette", "canotiers"], { variantes: ["Auguste Renoir", "Pierre-Auguste Renoir"] }],
    ["Modigliani", ["Livourne", "cous"], { variantes: ["Amedeo Modigliani"] }],
    ["Utrillo", ["Valadon", "ruelles"], { variantes: ["Maurice Utrillo"] }],
  ]),
  difficile("np-454", "Premiers ministres de la Ve République", [
    ["Michel Debré", ["Constitution", "Réunion"], { variantes: ["Michel Debre"], partielles: ["Debré", "Debre"] }],
    ["Jacques Chaban-Delmas", ["Bordeaux", "rugby"], { variantes: ["Jacques Chaban Delmas"], partielles: ["Chaban-Delmas", "Chaban Delmas", "Chaban"] }],
    ["Michel Rocard", ["RMI", "Nouvelle-Calédonie"], { partielles: ["Rocard"] }],
    ["Édith Cresson", ["femme", "Mitterrand"], { variantes: ["Edith Cresson"], partielles: ["Cresson"] }],
  ]),
  difficile("np-455", "Femmes de lettres françaises", [
    ["George Sand", ["Nohant", "Chopin"], { partielles: ["Sand"] }],
    ["Madame de Sévigné", ["lettres", "Grignan"], { variantes: ["Madame de Sevigne", "Mme de Sévigné", "marquise de Sévigné"], partielles: ["Sévigné", "Sevigne"] }],
    ["Madame de La Fayette", ["Princesse", "Clèves"], { variantes: ["Madame de Lafayette", "Mme de La Fayette"], partielles: ["La Fayette", "Lafayette"] }],
    ["Françoise Sagan", ["Bonjour", "tristesse"], { variantes: ["Francoise Sagan"], partielles: ["Sagan"] }],
  ]),
  difficile("np-456", "Philosophes du Moyen Âge", [
    ["Abélard", ["Héloïse", "Paraclet"], { variantes: ["Abelard", "Pierre Abélard"] }],
    ["Averroès", ["Cordoue", "Aristote"], { variantes: ["Averroes"] }],
    ["Avicenne", ["Canon", "médecine"], { variantes: ["Ibn Sina"] }],
    ["Guillaume d'Ockham", ["rasoir", "nominalisme"], { variantes: ["Guillaume d'Occam", "Occam"], partielles: ["Ockham", "d'Ockham"] }],
  ]),
  difficile("np-457", "Peintres romantiques", [
    ["Delacroix", ["Liberté", "Sardanapale"], { variantes: ["Eugène Delacroix"] }],
    ["Géricault", ["Méduse", "radeau"], { variantes: ["Gericault", "Théodore Géricault"] }],
    ["Turner", ["Tamise", "vapeur"], { variantes: ["William Turner"] }],
    ["Caspar David Friedrich", ["voyageur", "nuages"], { partielles: ["Friedrich"] }],
  ]),
  difficile("np-458", "Sculpteurs modernes", [
    ["Brancusi", ["Roumain", "oiseau"], { variantes: ["Constantin Brancusi", "Brâncuși"] }],
    ["Niki de Saint Phalle", ["Nanas", "Tinguely"], { variantes: ["Niki de Saint-Phalle"], partielles: ["Saint Phalle", "Saint-Phalle", "de Saint Phalle"] }],
    ["Calder", ["mobiles", "stabiles"], { variantes: ["Alexander Calder"] }],
    ["Arman", ["accumulations", "poubelles"]],
  ]),
  difficile("np-459", "Architectes de l'Ancien Régime", [
    ["Mansart", ["Invalides", "combles"], { variantes: ["Hardouin-Mansart", "Jules Hardouin-Mansart", "François Mansart"] }],
    ["Le Vau", ["Institut", "Versailles"], { variantes: ["Louis Le Vau"] }],
    ["Le Nôtre", ["jardins", "Tuileries"], { variantes: ["Le Notre", "André Le Nôtre"] }],
    ["Soufflot", ["Panthéon", "coupole"]],
  ]),
  difficile("np-460", "Compositeurs français du XIXe siècle", [
    ["Gounod", ["Faust", "Mireille"]],
    ["Massenet", ["Werther", "Manon"]],
    ["Offenbach", ["cancan", "Orphée"]],
    ["Fauré", ["Requiem", "Pavane"], { variantes: ["Faure", "Gabriel Fauré"] }],
  ]),
  difficile("np-461", "Rois mérovingiens et carolingiens", [
    ["Clovis", ["vase", "Soissons"]],
    ["Dagobert", ["culotte", "Éloi"], { variantes: ["Dagobert Ier"] }],
    ["Pépin le Bref", ["Charlemagne", "petit"], { variantes: ["Pépin", "Pepin le Bref"] }],
    ["Charles Martel", ["Poitiers", "maire"], { partielles: ["Martel"] }],
  ]),
  difficile("np-462", "Papes", [
    ["Urbain II", ["croisade", "Clermont"], { variantes: ["Urbain 2"] }],
    ["Jean-Paul II", ["Polonais", "Wojtyla"], { variantes: ["Jean Paul II", "Jean-Paul 2"] }],
    ["Grégoire VII", ["Canossa", "réforme"], { variantes: ["Grégoire 7", "Gregoire VII"] }],
    ["Jules II", ["Sixtine", "gardes"], { variantes: ["Jules 2"] }],
  ]),
  difficile("np-463", "Explorateurs de l'Afrique", [
    ["Stanley", ["Livingstone", "journaliste"], { variantes: ["Henry Morton Stanley"] }],
    ["Savorgnan de Brazza", ["Congo", "Ogooué"], { variantes: ["Pierre Savorgnan de Brazza"], partielles: ["Brazza", "de Brazza"] }],
    ["René Caillié", ["Tombouctou", "déguisé"], { variantes: ["Rene Caillie"], partielles: ["Caillié", "Caillie"] }],
    ["Théodore Monod", ["Sahara", "méharées"], { variantes: ["Theodore Monod"], partielles: ["Monod"] }],
  ]),
  difficile("np-464", "Personnages de Rostand", [
    ["Cyrano", ["nez", "Gascon"], { variantes: ["Cyrano de Bergerac"] }],
    ["Roxane", ["précieuse", "balcon"]],
    ["Christian", ["cadet", "beau"], { variantes: ["Christian de Neuvillette"] }],
    ["Ragueneau", ["pâtissier", "poète"]],
  ]),
  difficile("np-465", "Batailles napoléoniennes", [
    ["Iéna", ["Prusse", "pont"], { variantes: ["Iena"] }],
    ["Wagram", ["Autriche", "avenue"]],
    ["Eylau", ["neige", "Murat"]],
    ["Waterloo", ["morne", "plaine"]],
  ]),
  difficile("np-466", "Batailles de l'Antiquité", [
    ["Thermopyles", ["Léonidas", "Spartiates"], { variantes: ["les Thermopyles"] }],
    ["Zama", ["Scipion", "Hannibal"]],
    ["Actium", ["Octave", "Antoine"]],
    ["Marathon", ["Perses", "messager"]],
  ]),
  difficile("np-467", "Traités et édits", [
    ["Westphalie", ["Münster", "Trente"]],
    ["Utrecht", ["succession", "Gibraltar"]],
    ["Nantes", ["protestants", "révocation"]],
    ["Tordesillas", ["Portugal", "méridien"]],
  ]),
  difficile("np-468", "Ordres religieux", [
    ["Bénédictins", ["Cluny", "règle"], { variantes: ["Bénédictin", "Benedictins"] }],
    ["Cisterciens", ["Cîteaux", "Bernard"], { variantes: ["Cistercien"] }],
    ["Jésuites", ["Loyola", "Compagnie"], { variantes: ["Jésuite", "Jesuites"] }],
    ["Franciscains", ["Assise", "pauvreté"], { variantes: ["Franciscain"] }],
  ]),
  difficile("np-469", "Personnages des Liaisons dangereuses", [
    ["Valmont", ["vicomte", "séducteur"]],
    ["Merteuil", ["marquise", "vengeance"], { variantes: ["marquise de Merteuil"] }],
    ["Tourvel", ["présidente", "vertueuse"], { variantes: ["Madame de Tourvel", "présidente de Tourvel"] }],
    ["Cécile de Volanges", ["ingénue", "Danceny"], { partielles: ["Volanges"] }],
  ]),
  difficile("np-470", "Personnages de Beaumarchais", [
    ["Figaro", ["barbier", "journal"]],
    ["Almaviva", ["comte", "Séville"]],
    ["Rosine", ["pupille", "Bartholo"]],
    ["Chérubin", ["page", "angelot"], { variantes: ["Cherubin"] }],
  ]),
  difficile("np-471", "Personnages de l'Odyssée", [
    ["Télémaque", ["fils", "Mentor"], { variantes: ["Telemaque"] }],
    ["Circé", ["magicienne", "pourceaux"], { variantes: ["Circe"] }],
    ["Nausicaa", ["princesse", "Phéaciens"], { variantes: ["Nausicaá"] }],
    ["Polyphème", ["cyclope", "Personne"], { variantes: ["Polypheme"] }],
  ]),
  difficile("np-472", "Monarques européens", [
    ["Charles Quint", ["Habsbourg", "soleil"], { variantes: ["Charles-Quint"] }],
    ["Philippe II", ["Escorial", "Armada"], { variantes: ["Philippe 2"] }],
    ["Frédéric II", ["Prusse", "Sans-Souci"], { variantes: ["Frederic II", "Frédéric 2", "Frédéric le Grand"], surnoms: ["Frédéric le Grand"] }],
    ["Guillaume II", ["Kaiser", "Bismarck"], { variantes: ["Guillaume 2"] }],
  ]),
  difficile("np-473", "Conquistadors", [
    ["Cortés", ["Mexique", "Montezuma"], { variantes: ["Hernán Cortés", "Cortez", "Cortes"] }],
    ["Pizarro", ["Pérou", "Atahualpa"], { variantes: ["Pizarre", "Francisco Pizarro"] }],
    ["Balboa", ["Pacifique", "isthme"], { variantes: ["Núñez de Balboa", "Vasco Núñez de Balboa"] }],
    ["Ponce de León", ["Floride", "jouvence"], { variantes: ["Ponce de Leon", "Juan Ponce de León"] }],
  ]),
  difficile("np-474", "Généraux de la Révolution et de l'Empire", [
    ["Hoche", ["Vendée", "Quiberon"], { variantes: ["Lazare Hoche"] }],
    ["Kléber", ["Égypte", "Strasbourg"], { variantes: ["Kleber", "Jean-Baptiste Kléber"] }],
    ["Marceau", ["Chartres", "jeune"], { variantes: ["François Séverin Marceau"] }],
    ["Desaix", ["Marengo", "Auvergnat"], { variantes: ["Louis Desaix"] }],
  ]),
  difficile("np-475", "Opéras de Wagner", [
    ["Tristan", ["philtre", "Cornouailles"], { variantes: ["Tristan et Isolde"] }],
    ["Lohengrin", ["cygne", "Elsa"]],
    ["Parsifal", ["Graal", "pur"]],
    ["Tannhäuser", ["Vénus", "Wartburg"], { variantes: ["Tannhauser"] }],
  ]),
];
