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
    ["Columbo", ["imperméable", "lieutenant", "cigare"]],
    ["MacGyver", ["bricoleur", "trombone", "couteau"], { variantes: ["Mac Gyver", "McGyver"] }],
    ["Derrick", ["inspecteur", "Munich", "Allemand"]],
    ["Navarro", ["commissaire", "Hanin", "TF1"]],
  ]),
  moyen("np-577", "Auteurs de romans policiers", [
    ["Agatha Christie", ["Poirot", "Orient-Express", "Anglaise"], { partielles: ["Christie"] }],
    ["Conan Doyle", ["Sherlock", "Watson", "Écossais"], { variantes: ["Arthur Conan Doyle"], partielles: ["Doyle"] }],
    ["Maurice Leblanc", ["Lupin", "Étretat", inc("noir", "blanc", "blanc", "blanc", "fin")], { partielles: ["Leblanc"] }],
    ["Gaston Leroux", ["Rouletabille", "fantôme", "jaune"], { partielles: ["Leroux"] }],
  ]),
  moyen("np-578", "Pays d'Asie du Sud-Est", [
    ["Vietnam", ["Hanoï", "Saïgon", "Hô-Chi-Minh"], { variantes: ["Viêt Nam", "Viet Nam", "Viêtnam"] }],
    ["Thaïlande", ["Bangkok", "Siam", "Phuket"], { variantes: ["Thailande"] }],
    ["Cambodge", ["Angkor", "Khmers", "Phnom-Penh"]],
    ["Laos", ["Vientiane", "Mékong", "Luang-Prabang"]],
  ]),
  moyen("np-579", "Capitales africaines", [
    ["Dakar", ["Gorée", "rallye", "Senghor"]],
    ["Nairobi", ["Kenya", "safari", "Masaï"]],
    ["Le Caire", ["Gizeh", "Tahrir", "pyramides"], { variantes: ["Caire"] }],
    ["Tunis", ["Carthage", "Bourguiba", "médina"]],
  ]),
  moyen("np-580", "Rivières de France", [
    ["Dordogne", ["Périgord", "Bergerac", "Sarlat"]],
    ["Marne", ["taxis", "Champagne", "Châlons"]],
    ["Durance", ["Provence", "Sisteron", "Avignon"]],
    ["Ardèche", ["canoë", "gorges", "Pont-d'Arc"], { variantes: ["Ardeche"] }],
  ]),
  moyen("np-581", "Reines de France", [
    ["Marie-Antoinette", ["Trianon", "brioche", "Autrichienne"], { variantes: ["Marie Antoinette"] }],
    ["Anne d'Autriche", ["Mazarin", "ferrets", "Buckingham"]],
    ["Marie de Médicis", ["Luxembourg", "Rubens", "Henri IV"], { variantes: ["Marie de Medicis"] }],
    ["Marguerite de Valois", ["Dumas", "Navarre", "Saint-Barthélemy"], { variantes: ["la reine Margot", "reine Margot", "Margot"], surnoms: ["la reine Margot", "reine Margot", "Margot"] }],
  ]),
  moyen("np-582", "Généraux de la Seconde Guerre mondiale", [
    ["Leclerc", ["Koufra", "Strasbourg", "Paris"], { variantes: ["Philippe Leclerc", "maréchal Leclerc", "Leclerc de Hauteclocque"] }],
    ["Patton", ["blindés", "Bastogne", "Sicile"], { variantes: ["George Patton"] }],
    ["Rommel", ["désert", "renard", "Afrika"], { variantes: ["Erwin Rommel"] }],
    ["Eisenhower", ["débarquement", "président", "Overlord"], { variantes: ["Dwight Eisenhower"] }],
  ]),
  moyen("np-583", "Champions de natation", [
    ["Laure Manaudou", ["Athènes", "Florent", "dos"], { partielles: ["Manaudou"] }],
    ["Mark Spitz", ["moustache", "Munich", "sept"], { partielles: ["Spitz"] }],
    ["Johnny Weissmuller", ["Tarzan", "Hollywood", "cri"], { partielles: ["Weissmuller"] }],
    ["Ian Thorpe", ["Australien", "torpille", "Sydney"], { partielles: ["Thorpe"] }],
  ]),
  moyen("np-584", "Champions de boxe", [
    ["Marcel Cerdan", ["Piaf", "Casablanca", "Bombardier"], { partielles: ["Cerdan"] }],
    ["Mike Tyson", ["oreille", "Holyfield", "Brooklyn"], { partielles: ["Tyson"] }],
    ["Georges Carpentier", ["Dempsey", "orchidée", "Français"], { partielles: ["Carpentier"] }],
    ["Rocky Marciano", ["invaincu", "poids-lourds", "quarante-neuf"], { partielles: ["Marciano"] }],
  ]),
  moyen("np-585", "Monuments de Londres", [
    ["Big Ben", ["horloge", "Parlement", "cloche"]],
    ["Tower Bridge", ["Tamise", "pont-levis", "victorien"]],
    ["Buckingham", ["reine", "relève", "palais"], { variantes: ["Buckingham Palace"] }],
    ["Westminster", ["abbaye", "couronnement", "Newton"], { variantes: ["abbaye de Westminster"] }],
  ]),
  moyen("np-586", "Lieux de Paris", [
    ["Champs-Élysées", ["avenue", "défilé", "Arc"], { variantes: ["Champs Élysées", "Champs-Elysées", "Champs Elysees"] }],
    ["Concorde", ["obélisque", "guillotine", "place"], { variantes: ["place de la Concorde"] }],
    ["Vendôme", ["colonne", "joailliers", "Ritz"], { variantes: ["place Vendôme", "Vendome"] }],
    ["Montmartre", ["butte", "Tertre", "Sacré-Cœur"]],
  ]),
  moyen("np-587", "Grands musées", [
    ["Louvre", ["Joconde", "pyramide", "Pei"]],
    ["Prado", ["Madrid", "Ménines", "Goya"]],
    ["Orsay", ["gare", "impressionnistes", "horloge"], { variantes: ["musée d'Orsay"] }],
    ["Offices", ["Florence", "Botticelli", "Vasari"], { variantes: ["galerie des Offices"] }],
  ]),
  moyen("np-588", "Étoiles et constellations", [
    ["Orion", ["chasseur", "baudrier", "Bételgeuse"]],
    ["Cassiopée", ["reine", "Andromède", "Céphée"], { variantes: ["Cassiopee"] }],
    ["Grande Ourse", ["casserole", "chariot", "sept"], { variantes: ["la Grande Ourse"] }],
    ["Sirius", ["Chien", "brillante", "canicule"]],
  ]),
  moyen("np-589", "Personnages de Racine", [
    ["Britannicus", ["Agrippine", "empoisonné", "Néron"]],
    ["Bérénice", ["Titus", "Palestine", "reine"], { variantes: ["Berenice"] }],
    ["Athalie", ["Joas", "songe", "Jézabel"]],
    ["Hippolyte", ["Phèdre", "Thésée", "Aricie"]],
  ]),
  moyen("np-590", "Personnages de Pagnol", [
    ["Fanny", ["Marius", "Marseille", "Honorine"]],
    ["César", ["Marius", "bistrot", "père"], { variantes: ["Cesar"] }],
    ["Panisse", ["Marius", "voilier", "vieux"]],
    ["Ugolin", ["Florette", "œillets", "Manon"]],
  ]),
  moyen("np-591", "Personnages de Pixar", [
    ["Woody", ["shérif", "cow-boy", "Andy"]],
    ["Buzz l'Éclair", ["astronaute", "infini", "laser"], { variantes: ["Buzz l'Eclair", "Buzz"] }],
    ["Wall-E", ["robot", "déchets", "Eve"], { variantes: ["Wall E", "Walle", "WALL-E"] }],
    ["Flash McQueen", ["Cars", "bolide", "Martin"], { variantes: ["Flash Mc Queen"], partielles: ["McQueen"] }],
  ]),
  moyen("np-592", "La famille Simpson", [
    ["Homer", ["donut", "Duff", "Springfield"]],
    ["Bart", ["skate", "garnement", "Milhouse"]],
    ["Lisa", ["saxophone", "végétarienne", "sœur"]],
    ["Marge", ["chignon", "mère", "bleus"]],
  ]),
  moyen("np-593", "Horlogers et joailliers", [
    ["Rolex", ["Oyster", "Daytona", "couronne"]],
    ["Cartier", ["Tank", "panthère", "Santos"]],
    ["Swatch", ["plastique", "Hayek", "Suisse"]],
    ["Omega", ["Speedmaster", "Lune", "Bond"], { variantes: ["Oméga"] }],
  ]),
  moyen("np-594", "Canaux", [
    ["Suez", ["Lesseps", "Égypte", "Nasser"]],
    ["Panama", ["isthme", "chapeau", "écluses"]],
    ["Corinthe", ["Péloponnèse", "raisins", "Grèce"]],
    ["canal du Midi", ["Riquet", "Toulouse", "Sète"], { variantes: ["Canal du Midi"] }],
  ]),
  moyen("np-595", "Villes de Belgique", [
    ["Bruges", ["canaux", "béguinage", "Venise"]],
    ["Gand", ["Flandre", "agneau", "Charles Quint"], { variantes: ["Gent"] }],
    ["Liège", ["gaufre", "Meuse", "Simenon"], { variantes: ["Liege"] }],
    ["Anvers", ["diamants", "Escaut", "Rubens"], { variantes: ["Antwerpen"] }],
  ]),
  moyen("np-596", "Villes suisses", [
    ["Genève", ["Léman", "jet", "Calvin"], { variantes: ["Geneve"] }],
    ["Lausanne", ["olympisme", "Ouchy", "CIO"]],
    ["Zurich", ["banques", "Limmat", "Zwingli"], { variantes: ["Zürich"] }],
    ["Bâle", ["Rhin", "carnaval", "Novartis"], { variantes: ["Bale", "Basel"] }],
  ]),
  moyen("np-597", "Navires célèbres", [
    ["Titanic", ["iceberg", "DiCaprio", "Southampton"]],
    ["Bounty", ["mutinerie", "Tahiti", "Bligh"]],
    ["Mayflower", ["pèlerins", "Plymouth", "Amérique"]],
    ["Calypso", ["Cousteau", "océanographie", "silence"]],
  ]),
  moyen("np-598", "Chevaux célèbres", [
    ["Bucéphale", ["Alexandre", "ombre", "Macédoine"], { variantes: ["Bucephale"] }],
    ["Jolly Jumper", ["Morris", "cow-boy", "Lucky"]],
    ["Pégase", ["ailes", "Méduse", "Bellérophon"], { variantes: ["Pegase"] }],
    ["Tornado", ["Zorro", "noir", "Diego"]],
  ]),
  moyen("np-599", "Chiens de fiction", [
    ["Rantanplan", ["Dalton", "nigaud", "prison"]],
    ["Idéfix", ["Obélix", "menhir", "arbres"], { variantes: ["Idefix"] }],
    ["Snoopy", ["beagle", "Charlie", "niche"]],
    ["Pluto", ["Mickey", "planète", "Disney"]],
  ]),
  moyen("np-600", "Héros de dessins animés japonais", [
    ["Goldorak", ["Actarus", "robot", "fulguropoing"]],
    ["Albator", ["corsaire", "Arcadia", "balafre"]],
    ["Candy", ["orpheline", "Terry", "taches"]],
    ["Goku", ["Dragon-Ball", "nuage", "queue"], { variantes: ["Son Goku", "Sangoku", "San Goku"] }],
  ]),
];

export const LOT8_NOMS_DIFFICILE: ListeNomsPropres[] = [
  difficile("np-451", "Peintres français du Grand Siècle", [
    ["Poussin", ["Arcadie", "bergers", inc("coq", "poule", "Pou", "pou")], { variantes: ["Nicolas Poussin"] }],
    ["Georges de La Tour", ["chandelle", "Lunéville", "Madeleine"], { partielles: ["La Tour", "de La Tour"] }],
    ["Claude Lorrain", ["ports", "couchants", "Rome"], { variantes: ["le Lorrain", "Claude Gellée"], partielles: ["Lorrain"] }],
    ["Philippe de Champaigne", ["jansénistes", "Richelieu", "Port-Royal"], { partielles: ["Champaigne", "de Champaigne"] }],
  ]),
  difficile("np-452", "Théâtre de Victor Hugo", [
    ["Hernani", ["bataille", "gilet", "romantique"]],
    ["Ruy Blas", ["laquais", "reine", "étoile"]],
    ["Lucrèce Borgia", ["poison", "Ferrare", "pape"], { variantes: ["Lucrece Borgia"], partielles: ["Borgia"] }],
    ["Triboulet", ["bouffon", "Rigoletto", "François"]],
  ]),
  difficile("np-453", "Peintres de Montmartre", [
    ["Toulouse-Lautrec", ["Moulin-Rouge", "affiches", "Albi"], { variantes: ["Henri de Toulouse-Lautrec", "Toulouse Lautrec"], partielles: ["Lautrec"] }],
    ["Renoir", ["Galette", "canotiers", "Limoges"], { variantes: ["Auguste Renoir", "Pierre-Auguste Renoir"] }],
    ["Modigliani", ["Livourne", "cous", "Jeanne"], { variantes: ["Amedeo Modigliani"] }],
    ["Utrillo", ["Valadon", "ruelles", "alcool"], { variantes: ["Maurice Utrillo"] }],
  ]),
  difficile("np-454", "Premiers ministres de la Ve République", [
    ["Michel Debré", ["Constitution", "Réunion", "Amboise"], { variantes: ["Michel Debre"], partielles: ["Debré", "Debre"] }],
    ["Jacques Chaban-Delmas", ["Bordeaux", "rugby", "nouvelle"], { variantes: ["Jacques Chaban Delmas"], partielles: ["Chaban-Delmas", "Chaban Delmas", "Chaban"] }],
    ["Michel Rocard", ["RMI", "Nouvelle-Calédonie", "PSU"], { partielles: ["Rocard"] }],
    ["Édith Cresson", ["femme", "Mitterrand", "première"], { variantes: ["Edith Cresson"], partielles: ["Cresson"] }],
  ]),
  difficile("np-455", "Femmes de lettres françaises", [
    ["George Sand", ["Nohant", "Chopin", "Mare"], { partielles: ["Sand"] }],
    ["Madame de Sévigné", ["lettres", "Grignan", "fille"], { variantes: ["Madame de Sevigne", "Mme de Sévigné", "marquise de Sévigné"], partielles: ["Sévigné", "Sevigne"] }],
    ["Madame de La Fayette", ["Princesse", "Clèves", "Nemours"], { variantes: ["Madame de Lafayette", "Mme de La Fayette"], partielles: ["La Fayette", "Lafayette"] }],
    ["Françoise Sagan", ["Bonjour", "tristesse", "dix-huit"], { variantes: ["Francoise Sagan"], partielles: ["Sagan"] }],
  ]),
  difficile("np-456", "Philosophes du Moyen Âge", [
    ["Abélard", ["Héloïse", "Paraclet", "castré"], { variantes: ["Abelard", "Pierre Abélard"] }],
    ["Averroès", ["Cordoue", "Aristote", "commentateur"], { variantes: ["Averroes"] }],
    ["Avicenne", ["Canon", "médecine", "Persan"], { variantes: ["Ibn Sina"] }],
    ["Guillaume d'Ockham", ["rasoir", "nominalisme", "franciscain"], { variantes: ["Guillaume d'Occam", "Occam"], partielles: ["Ockham", "d'Ockham"] }],
  ]),
  difficile("np-457", "Peintres romantiques", [
    ["Delacroix", ["Liberté", "Sardanapale", "Maroc"], { variantes: ["Eugène Delacroix"] }],
    ["Géricault", ["Méduse", "radeau", "Rouen"], { variantes: ["Gericault", "Théodore Géricault"] }],
    ["Turner", ["Tamise", "vapeur", "Anglais"], { variantes: ["William Turner"] }],
    ["Caspar David Friedrich", ["voyageur", "nuages", "Allemand"], { partielles: ["Friedrich"] }],
  ]),
  difficile("np-458", "Sculpteurs modernes", [
    ["Brancusi", ["Roumain", "oiseau", "baiser"], { variantes: ["Constantin Brancusi", "Brâncuși"] }],
    ["Niki de Saint Phalle", ["Nanas", "Tinguely", "tirs"], { variantes: ["Niki de Saint-Phalle"], partielles: ["Saint Phalle", "Saint-Phalle", "de Saint Phalle"] }],
    ["Calder", ["mobiles", "stabiles", "cirque"], { variantes: ["Alexander Calder"] }],
    ["Arman", ["accumulations", "poubelles", "Nice"]],
  ]),
  difficile("np-459", "Architectes de l'Ancien Régime", [
    ["Mansart", ["Invalides", "combles", "dôme"], { variantes: ["Hardouin-Mansart", "Jules Hardouin-Mansart", "François Mansart"] }],
    ["Le Vau", ["Institut", "Versailles", "Fouquet"], { variantes: ["Louis Le Vau"] }],
    ["Le Nôtre", ["jardins", "Tuileries", "Versailles"], { variantes: ["Le Notre", "André Le Nôtre"] }],
    ["Soufflot", ["Panthéon", "coupole", "Lyon"]],
  ]),
  difficile("np-460", "Compositeurs français du XIXe siècle", [
    ["Gounod", ["Faust", "Mireille", "Roméo"]],
    ["Massenet", ["Werther", "Manon", "Thaïs"]],
    ["Offenbach", ["cancan", "Orphée", "Hoffmann"]],
    ["Fauré", ["Requiem", "Pavane", "Pamiers"], { variantes: ["Faure", "Gabriel Fauré"] }],
  ]),
  difficile("np-461", "Rois mérovingiens et carolingiens", [
    ["Clovis", ["vase", "Soissons", "baptême"]],
    ["Dagobert", ["culotte", "Éloi", "envers"], { variantes: ["Dagobert Ier"] }],
    ["Pépin le Bref", ["Charlemagne", "petit", "sacre"], { variantes: ["Pépin", "Pepin le Bref"] }],
    ["Charles Martel", ["Poitiers", "maire", "Arabes"], { partielles: ["Martel"] }],
  ]),
  difficile("np-462", "Papes", [
    ["Urbain II", ["croisade", "Clermont", "première"], { variantes: ["Urbain 2"] }],
    ["Jean-Paul II", ["Polonais", "Wojtyla", "Cracovie"], { variantes: ["Jean Paul II", "Jean-Paul 2"] }],
    ["Grégoire VII", ["Canossa", "réforme", "empereur"], { variantes: ["Grégoire 7", "Gregoire VII"] }],
    ["Jules II", ["Sixtine", "gardes", "Michel-Ange"], { variantes: ["Jules 2"] }],
  ]),
  difficile("np-463", "Explorateurs de l'Afrique", [
    ["Stanley", ["Livingstone", "journaliste", "présume"], { variantes: ["Henry Morton Stanley"] }],
    ["Savorgnan de Brazza", ["Congo", "Ogooué", "Italien"], { variantes: ["Pierre Savorgnan de Brazza"], partielles: ["Brazza", "de Brazza"] }],
    ["René Caillié", ["Tombouctou", "déguisé", "premier"], { variantes: ["Rene Caillie"], partielles: ["Caillié", "Caillie"] }],
    ["Théodore Monod", ["Sahara", "méharées", "naturaliste"], { variantes: ["Theodore Monod"], partielles: ["Monod"] }],
  ]),
  difficile("np-464", "Personnages de Rostand", [
    ["Cyrano", ["nez", "Gascon", "tirade"], { variantes: ["Cyrano de Bergerac"] }],
    ["Roxane", ["précieuse", "balcon", "lettres"]],
    ["Christian", ["cadet", "beau", "Neuvillette"], { variantes: ["Christian de Neuvillette"] }],
    ["Ragueneau", ["pâtissier", "poète", "tartelettes"]],
  ]),
  difficile("np-465", "Batailles napoléoniennes", [
    ["Iéna", ["Prusse", "pont", "Auerstaedt"], { variantes: ["Iena"] }],
    ["Wagram", ["Autriche", "avenue", "Danube"]],
    ["Eylau", ["neige", "Murat", "Gros"]],
    ["Waterloo", ["morne", "plaine", "Wellington"]],
  ]),
  difficile("np-466", "Batailles de l'Antiquité", [
    ["Thermopyles", ["Léonidas", "Spartiates", "trois-cents"], { variantes: ["les Thermopyles"] }],
    ["Zama", ["Scipion", "Hannibal", "Afrique"]],
    ["Actium", ["Octave", "Antoine", "Cléopâtre"]],
    ["Marathon", ["Perses", "messager", "Miltiade"]],
  ]),
  difficile("np-467", "Traités et édits", [
    ["Westphalie", ["Münster", "Trente", "paix"]],
    ["Utrecht", ["succession", "Gibraltar", "Pays-Bas"]],
    ["Nantes", ["protestants", "révocation", "Henri IV"]],
    ["Tordesillas", ["Portugal", "méridien", "Espagne"]],
  ]),
  difficile("np-468", "Ordres religieux", [
    ["Bénédictins", ["Cluny", "règle", "Benoît"], { variantes: ["Bénédictin", "Benedictins"] }],
    ["Cisterciens", ["Cîteaux", "Bernard", "Clairvaux"], { variantes: ["Cistercien"] }],
    ["Jésuites", ["Loyola", "Compagnie", "missions"], { variantes: ["Jésuite", "Jesuites"] }],
    ["Franciscains", ["Assise", "pauvreté", "frères"], { variantes: ["Franciscain"] }],
  ]),
  difficile("np-469", "Personnages des Liaisons dangereuses", [
    ["Valmont", ["vicomte", "séducteur", "libertin"]],
    ["Merteuil", ["marquise", "vengeance", "lettres"], { variantes: ["marquise de Merteuil"] }],
    ["Tourvel", ["présidente", "vertueuse", "dévote"], { variantes: ["Madame de Tourvel", "présidente de Tourvel"] }],
    ["Cécile de Volanges", ["ingénue", "Danceny", "couvent"], { partielles: ["Volanges"] }],
  ]),
  difficile("np-470", "Personnages de Beaumarchais", [
    ["Figaro", ["barbier", "journal", "mariage"]],
    ["Almaviva", ["comte", "Séville", "Andalou"]],
    ["Rosine", ["pupille", "Bartholo", "comtesse"]],
    ["Chérubin", ["page", "angelot", "amoureux"], { variantes: ["Cherubin"] }],
  ]),
  difficile("np-471", "Personnages de l'Odyssée", [
    ["Télémaque", ["fils", "Mentor", "Fénelon"], { variantes: ["Telemaque"] }],
    ["Circé", ["magicienne", "pourceaux", "Ulysse"], { variantes: ["Circe"] }],
    ["Nausicaa", ["princesse", "Phéaciens", "lessive"], { variantes: ["Nausicaá"] }],
    ["Polyphème", ["cyclope", "Personne", "Poséidon"], { variantes: ["Polypheme"] }],
  ]),
  difficile("np-472", "Monarques européens", [
    ["Charles Quint", ["Habsbourg", "soleil", "Espagne"], { variantes: ["Charles-Quint"] }],
    ["Philippe II", ["Escorial", "Armada", "Lépante"], { variantes: ["Philippe 2"] }],
    ["Frédéric II", ["Prusse", "Sans-Souci", "Voltaire"], { variantes: ["Frederic II", "Frédéric 2", "Frédéric le Grand"], surnoms: ["Frédéric le Grand"] }],
    ["Guillaume II", ["Kaiser", "Bismarck", "Hohenzollern"], { variantes: ["Guillaume 2"] }],
  ]),
  difficile("np-473", "Conquistadors", [
    ["Cortés", ["Mexique", "Montezuma", "Aztèques"], { variantes: ["Hernán Cortés", "Cortez", "Cortes"] }],
    ["Pizarro", ["Pérou", "Atahualpa", "Incas"], { variantes: ["Pizarre", "Francisco Pizarro"] }],
    ["Balboa", ["Pacifique", "isthme", "Panama"], { variantes: ["Núñez de Balboa", "Vasco Núñez de Balboa"] }],
    ["Ponce de León", ["Floride", "jouvence", "Porto-Rico"], { variantes: ["Ponce de Leon", "Juan Ponce de León"] }],
  ]),
  difficile("np-474", "Généraux de la Révolution et de l'Empire", [
    ["Hoche", ["Vendée", "Quiberon", "Versailles"], { variantes: ["Lazare Hoche"] }],
    ["Kléber", ["Égypte", "Strasbourg", "Caire"], { variantes: ["Kleber", "Jean-Baptiste Kléber"] }],
    ["Marceau", ["Chartres", "jeune", "Fleurus"], { variantes: ["François Séverin Marceau"] }],
    ["Desaix", ["Marengo", "Auvergnat", "Bonaparte"], { variantes: ["Louis Desaix"] }],
  ]),
  difficile("np-475", "Opéras de Wagner", [
    ["Tristan", ["philtre", "Cornouailles", "Isolde"], { variantes: ["Tristan et Isolde"] }],
    ["Lohengrin", ["cygne", "Elsa", "chevalier"]],
    ["Parsifal", ["Graal", "pur", "Bayreuth"]],
    ["Tannhäuser", ["Vénus", "Wartburg", "pèlerins"], { variantes: ["Tannhauser"] }],
  ]),
];
