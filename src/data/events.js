// ─── CONSTANTS ──────────────────────────────────────────────

/** Starting population for each tracked metric */
export const INITIAL_STATE = {
  jaguars: 10,
  singes:  15,
  aras:    12,
  foret:   90,
}

/** Hard cap — values never exceed these */
export const MAX_STATE = {
  jaguars: 15,
  singes:  20,
  aras:    18,
  foret:   100,
}

/** Display metadata for each species / metric */
export const SPECIES = [
  { key: 'jaguars', emoji: '🐆', name: 'Jaguars',          unit: ''  },
  { key: 'singes',  emoji: '🐒', name: 'Singes Hurleurs',  unit: ''  },
  { key: 'aras',    emoji: '🦜', name: 'Aras Rouges',      unit: ''  },
  { key: 'foret',   emoji: '🌲', name: 'Forêt',            unit: '%' },
]

// ─── 8 SCÉNARISÉS EVENTS ────────────────────────────────────

/**
 * @typedef {Object} Choice
 * @property {string} letter      - A / B / C
 * @property {string} label       - Short button label
 * @property {{ jaguars:number, singes:number, aras:number, foret:number }} impacts
 * @property {string} desc        - Consequence description (shown after vote)
 *
 * @typedef {Object} GameEvent
 * @property {number}   id
 * @property {string}   emoji
 * @property {string}   tag        - Category badge text
 * @property {string}   title
 * @property {string}   desc
 * @property {Choice[]} choices
 * @property {string}   science    - "Did you know?" explanation
 */

/** @type {GameEvent[]} */
export const EVENTS = [
  {
    id: 1,
    emoji: '🛣️',
    tag: '🏗️ Infrastructure',
    title: 'Une entreprise veut construire une route',
    desc: "Une grande entreprise veut construire une route qui coupe la forêt en deux. Cela permettrait d'apporter des médicaments aux villages isolés, mais diviserait le territoire des jaguars.",
    choices: [
      {
        letter: 'A',
        label: 'Refuser la construction',
        impacts: { jaguars: +1, singes: 0, aras: 0, foret: +2 },
        desc: 'La forêt reste intacte, les jaguars peuvent circuler librement.',
      },
      {
        letter: 'B',
        label: 'Négocier un corridor vert',
        impacts: { jaguars: 0, singes: +1, aras: 0, foret: -1 },
        desc: 'Un passage pour animaux est construit — un compromis équilibré.',
      },
      {
        letter: 'C',
        label: 'Accepter la route',
        impacts: { jaguars: -2, singes: -1, aras: -1, foret: -5 },
        desc: 'La forêt est coupée en deux, les animaux peinent à se déplacer.',
      },
    ],
    science:
      "Les jaguars ont besoin de grands territoires pour chasser et se reproduire. Couper leur habitat en deux les empêche de se rencontrer, ce qui menace leur survie à long terme.",
  },
  {
    id: 2,
    emoji: '🔥',
    tag: '🌡️ Incendie',
    title: 'Un incendie menace la forêt',
    desc: "Des feux de brousse s'approchent rapidement d'une zone habitée par des aras rouges et des singes hurleurs. Des pompiers peuvent intervenir, mais ils ont besoin de ressources.",
    choices: [
      {
        letter: 'A',
        label: "Envoyer des pompiers d'urgence",
        impacts: { jaguars: 0, singes: +2, aras: +2, foret: +3 },
        desc: "L'incendie est maîtrisé rapidement grâce à l'intervention rapide.",
      },
      {
        letter: 'B',
        label: 'Créer des coupe-feu naturels',
        impacts: { jaguars: 0, singes: +1, aras: +1, foret: -1 },
        desc: 'Couper quelques arbres forme une barrière qui ralentit le feu.',
      },
      {
        letter: 'C',
        label: "Attendre que le feu s'éteigne",
        impacts: { jaguars: -1, singes: -3, aras: -2, foret: -8 },
        desc: 'Sans intervention, le feu se propage et brûle une grande zone.',
      },
    ],
    science:
      "Les incendies en Amazonie détruisent en quelques heures ce que la nature a mis des siècles à construire. Les oiseaux comme les aras rouges sont très vulnérables car leurs nids brûlent facilement.",
  },
  {
    id: 3,
    emoji: '🎣',
    tag: '🚫 Braconnage',
    title: 'Des braconniers capturent des aras',
    desc: "Des braconniers ont été repérés dans la forêt. Ils capturent des aras rouges pour les vendre comme animaux de compagnie dans d'autres pays. Les gardes forestiers demandent de l'aide.",
    choices: [
      {
        letter: 'A',
        label: 'Renforcer la surveillance forestière',
        impacts: { jaguars: 0, singes: 0, aras: +3, foret: 0 },
        desc: 'Plus de gardes patrouillent et les braconniers arrêtent leurs activités.',
      },
      {
        letter: 'B',
        label: 'Sensibiliser les villages voisins',
        impacts: { jaguars: +1, singes: +1, aras: +1, foret: +1 },
        desc: 'Les habitants deviennent des protecteurs de la nature.',
      },
      {
        letter: 'C',
        label: 'Ne rien faire par manque de budget',
        impacts: { jaguars: 0, singes: 0, aras: -3, foret: 0 },
        desc: 'Les braconniers continuent, la population d\'aras diminue fortement.',
      },
    ],
    science:
      "Le trafic d'animaux sauvages est la 3ème activité criminelle mondiale. Capturer un ara rouge dans la nature peut condamner toute une famille d'oiseaux à disparaître.",
  },
  {
    id: 4,
    emoji: '💧',
    tag: '🌧️ Sécheresse',
    title: "Une terrible sécheresse s'installe",
    desc: "Cette année, il n'a presque pas plu. Les rivières baissent, les fruits se font rares. Les singes hurleurs et les jaguars peinent à trouver de la nourriture et de l'eau.",
    choices: [
      {
        letter: 'A',
        label: "Créer des points d'eau artificiels",
        impacts: { jaguars: +2, singes: +2, aras: +1, foret: 0 },
        desc: 'Des mares sont creusées pour offrir de l\'eau aux animaux.',
      },
      {
        letter: 'B',
        label: 'Planter des arbres fruitiers résistants',
        impacts: { jaguars: 0, singes: +1, aras: +1, foret: +2 },
        desc: 'Les plantations aideront sur le long terme, mais pas immédiatement.',
      },
      {
        letter: 'C',
        label: "Laisser la nature s'adapter seule",
        impacts: { jaguars: -2, singes: -2, aras: -1, foret: -3 },
        desc: 'Sans aide, les animaux les plus faibles ne survivent pas.',
      },
    ],
    science:
      "Le changement climatique rend les sécheresses plus fréquentes en Amazonie. Les jaguars ont besoin de grandes quantités d'eau et de proies pour survivre. Sans eau, toute la chaîne alimentaire est fragilisée.",
  },
  {
    id: 5,
    emoji: '⛏️',
    tag: '🏭 Exploitation',
    title: "Une mine d'or illégale est découverte",
    desc: "Des chercheurs d'or ont installé un camp illégal dans la forêt. Ils utilisent du mercure pour trouver l'or, ce qui empoisonne les rivières et tue les poissons dont se nourrissent les jaguars.",
    choices: [
      {
        letter: 'A',
        label: 'Expulser les mineurs et nettoyer',
        impacts: { jaguars: +2, singes: +1, aras: 0, foret: +3 },
        desc: 'La zone est nettoyée, les rivières retrouvent leur pureté progressivement.',
      },
      {
        letter: 'B',
        label: "Négocier une zone d'extraction réduite",
        impacts: { jaguars: -1, singes: 0, aras: 0, foret: -2 },
        desc: "Le compromis limite les dégâts mais n'élimine pas la pollution.",
      },
      {
        letter: 'C',
        label: 'Ignorer le problème',
        impacts: { jaguars: -3, singes: -1, aras: 0, foret: -4 },
        desc: "La pollution s'étend, les rivières meurent et les prédateurs n'ont plus de proies.",
      },
    ],
    science:
      "Le mercure utilisé dans les mines d'or s'accumule dans les poissons. Les jaguars qui mangent ces poissons sont empoisonnés à leur tour. C'est ce qu'on appelle la bioaccumulation.",
  },
  {
    id: 6,
    emoji: '🌾',
    tag: '🚜 Agriculture',
    title: 'Des agriculteurs veulent défricher la forêt',
    desc: "Des familles pauvres souhaitent défricher 500 hectares de forêt pour planter du soja. C'est une zone cruciale pour les nids des aras rouges et les corridors des singes hurleurs.",
    choices: [
      {
        letter: 'A',
        label: 'Proposer des terres agricoles ailleurs',
        impacts: { jaguars: 0, singes: +1, aras: +2, foret: +2 },
        desc: 'Les familles reçoivent des terres déjà déboisées et la forêt est protégée.',
      },
      {
        letter: 'B',
        label: 'Autoriser un défrichement partiel',
        impacts: { jaguars: -1, singes: -1, aras: -1, foret: -4 },
        desc: 'Une partie de la forêt est perdue, mais moins que prévu.',
      },
      {
        letter: 'C',
        label: "Interdire sans proposer d'alternative",
        impacts: { jaguars: 0, singes: 0, aras: 0, foret: 0 },
        desc: 'Sans solution, les familles déboisent quand même en secret.',
      },
    ],
    science:
      "Les aras rouges nichent dans les trous des grands arbres anciens, parfois âgés de plus de 200 ans ! Quand on les coupe pour faire de l'agriculture, les aras perdent leurs maisons pour toujours.",
  },
  {
    id: 7,
    emoji: '🏕️',
    tag: "🌍 Tourisme",
    title: "Un projet d'écotourisme est proposé",
    desc: "Une association propose d'ouvrir la forêt au tourisme nature. Des visiteurs du monde entier pourraient observer les jaguars et les aras. Mais trop de visiteurs pourraient déranger les animaux.",
    choices: [
      {
        letter: 'A',
        label: 'Accepter avec un nombre limité de visiteurs',
        impacts: { jaguars: +1, singes: +1, aras: +1, foret: +1 },
        desc: 'Les revenus du tourisme financent directement la protection de la forêt.',
      },
      {
        letter: 'B',
        label: 'Refuser pour protéger les animaux',
        impacts: { jaguars: +2, singes: +1, aras: +1, foret: +2 },
        desc: 'Zéro dérangement pour les animaux, mais pas de revenus pour la protection.',
      },
      {
        letter: 'C',
        label: 'Accepter sans aucune limite',
        impacts: { jaguars: -2, singes: -1, aras: -1, foret: -2 },
        desc: 'Trop de visiteurs stressent les animaux qui fuient vers des zones non protégées.',
      },
    ],
    science:
      "L'écotourisme bien géré peut être formidable pour la nature ! Quand les habitants gagnent de l'argent grâce aux animaux vivants, ils ont envie de les protéger plutôt que de les chasser.",
  },
  {
    id: 8,
    emoji: '🌱',
    tag: '🌳 Reforestation',
    title: 'Un grand programme de replantation',
    desc: "Un gouvernement propose de financer la replantation de 1 000 hectares de forêt détruite. Mais les scientifiques se disputent : faut-il planter des arbres locaux (plus lent) ou des espèces qui poussent vite (moins bon pour les animaux) ?",
    choices: [
      {
        letter: 'A',
        label: 'Planter des essences locales uniquement',
        impacts: { jaguars: +2, singes: +2, aras: +2, foret: +5 },
        desc: 'Les arbres indigènes recréent un vrai habitat avec fruits et cachettes.',
      },
      {
        letter: 'B',
        label: 'Mélanger espèces locales et rapides',
        impacts: { jaguars: +1, singes: +1, aras: +1, foret: +3 },
        desc: 'Un bon compromis entre vitesse de croissance et qualité de l\'habitat.',
      },
      {
        letter: 'C',
        label: 'Planter uniquement des espèces rapides',
        impacts: { jaguars: 0, singes: 0, aras: -1, foret: +2 },
        desc: "Les arbres poussent vite mais n'offrent pas de nourriture aux animaux.",
      },
    ],
    science:
      "Une forêt n'est pas juste des arbres. C'est tout un écosystème avec des centaines d'espèces de plantes, d'insectes et d'animaux. Replanter des arbres locaux aide à reconstruire cet équilibre fragile.",
  },
]
