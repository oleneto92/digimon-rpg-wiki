// Waterspace
// Guide text comes from the community guide credited in `credits`.
// Names follow the game's text files (Language/*_US.bin). Entry values come from
// the in-game Instance Dungeon panel and from the owner. Never invent values.
//
// The daily answers (1F cave and Undersea A order) are NOT written here: they
// change every day and come from the calendar in src/data/waterSpace.js.
const IMAGES = '/images/dungeons/waterspace'

export default {
  id: 'waterspace',
  name: 'Waterspace',
  description:
    "Intelligence reports that Leviamon is lurking deep within the Waterspace. With power great enough to bring about the world's destruction, it must be stopped at all costs.",
  entryLocation: {
    map: 'West of Square World',
    coordinates: '(102,13)',
    npc: 'Pillar of Light',
  },
  entryRequirements: {
    eqptPoint: 0,
    leaderLevel: 110,
    entrants: {
      min: 1,
      max: 5,
    },
    requiredBit: 0,
    entryItem: [
      {
        name: "Death-X-mon's Essence",
        quantity: 1,
      },
    ],
    tamerRank: 'Robust Tamer',
    otherConditions: [
      'Tamer level 301.',
      "Pillar of Light: 1 Death-X-mon's Essence moves you to Waterspace Cave 1F.",
      "Pillar of Light: 5 Death-X-mon's Essences move you to Waterspace Undersea A.",
      "Pillar of Light: 10 Death-X-mon's Essences move you to Waterspace Passage.",
    ],
  },
  tips: [
    "Waterspace is a five-floor underwater dungeon entered from Royal Base. The first two floors are cave 'pick the right way' puzzles, the middle two are undersea silhouette/boss gauntlets, and the fifth is a straight passage that ends with the Leviamon boss.",
    "Each floor has its own timer, but running out doesn't kick you — it just changes what you face.",
    'Bring a team that can identify enemies on sight and burst bosses down quickly.',
    "Death-X-mon's Essence: combine 10 Piece of Death-X-mon's Essence farmed on Royal Base 1F into 1, or get it directly by defeating Death-X-mon on Royal Base 3F.",
    'Press W (or click the world map) to open the Instance Dungeon UI and check the entry requirements.',
  ],
  finalBoss: {
    name: 'Leviamon',
    mechanics: [
      'You fight Leviamon twice: the first is a clone, the second is the real Leviamon.',
      'Read the options carefully and choose "I don\'t need it. (Fight with Leviamon)" for the second battle. "Thank you. (Leave the Dungeon)" ends the run.',
    ],
  },
  middleBosses: [],
  hiddenBosses: [
    {
      name: 'Rust Tyranomon',
      mechanics: ['Found on one of the 7 pathways of the 2nd floor (Waterspace Cave B1).'],
    },
    {
      name: 'Ranamon',
      mechanics: ['Last boss of the 4th floor (Waterspace Undersea B).'],
    },
  ],
  rewards: [
    'Digimental of the Deep Sea (Leviamon)',
    'D-ark of Envy (Leviamon)',
    "Leviamon's Essence (Leviamon)",
    'Human Spirit of Earth [Title] (Grottemon, 1F)',
    'Beast Spirit of Earth [Title] (Gigasmon, 1F)',
    'Human Spirit of Water [Title] (Ranamon, 4F)',
    "Leviamon's Essence shop: Lord Knightmon's Source of Power",
    "Leviamon's Essence shop: Dynasmon's Source of Power",
    "Leviamon's Essence shop: Alphamon's Source of Power",
    "Leviamon's Essence shop: Omegamon's Source of Power",
    "Leviamon's Essence shop: Leviamon Evolution Card 1",
    // Item name as the game writes it ("Marin"). The Digimon itself is shown as
    // "Marine Devimon" (owner's exception, see src/data/waterSpace.js).
    "Leviamon's Essence shop: Marin Devimon Evolution Card 1",
    "Leviamon's Essence shop: Gesomon Evolution Card 1",
    "Leviamon's Essence shop: Shakomon's Black Pearl",
    "Leviamon's Essence shop: [Tamer Title] Swimming",
  ],
  floors: [
    {
      name: 'Waterspace Cave 1F',
      steps: [
        "1F is a 'No Answer' cave puzzle: the leader checks the cave entrances one by one until they find the right cave. It stays the same from one server reset until the next (see Water Space today).",
        'A wrong cave = you fight a Gigasmon miniboss and get teleported to one of the alphabetic caves (A, B, C or D) at random.',
        'When the leader finds the right cave, everyone is sent down one straight path. All members must go through the portal to reach 2F.',
      ],
      bosses: [],
      mapImage: {
        src: `${IMAGES}/cave-1f.webp`,
        alt: 'Map of Waterspace Cave 1F with START at the top left, caves 1 to 4, and the points A to D.',
        caption:
          '1F cave map — START is at the top left. Cave 1 is at the top right, where its number is cut off at the edge of the image. A–D are the points where a wrong cave can send you.',
        width: 512,
        height: 346,
      },
    },
    {
      name: 'Waterspace Cave B1',
      steps: [
        "You land at the Terriermon NPC (marked START on the map). The 'right way' is different every single time you enter Waterspace.",
        'Rust Tyranomon hunt: split the 7 pathways among the party (e.g. A checks 1–2, B checks 3–4, C checks 5–6, D checks 7). Whoever finds Rust Tyranomon calls out its pathway, and the leader goes there and engages it.',
        "Finding the right way: a Gottsumon NPC at the end of each pathway tells you whether it's the right way.",
        'A wrong way spawns Gigasmon. To cheese it, when Gottsumon\'s line turns into "Argh!!! It\'s Gigasmon!!!", don\'t close the dialog: open your inventory and summon DigiMemory (B).',
        'Keep checking pathways until the right way is found, then talk to the Terriermon in the middle of the map to fight the floor boss. Beat it to reach 3F.',
      ],
      bosses: [],
      mapImage: {
        src: `${IMAGES}/cave-b1.webp`,
        alt: 'Map of Waterspace Cave B1 with START at the bottom right and 7 numbered pathways around the center, next to pictures of four Digimon found there.',
        caption: '2F map — 7 pathways radiate out, each ending at a Gottsumon NPC.',
        width: 591,
        height: 298,
      },
    },
    {
      name: 'Waterspace Undersea A',
      steps: [
        "'No Answer' silhouette mechanic: the leader stays at the start while each member checks one pathway at a time. A member can't leave a pathway until the leader fights one of the bosses on it.",
        'Members report the silhouette of the Digimon they find. Terriermon at the start gives the leader the first hint (which pathway holds a Digimon matching it).',
        'With a hint, the leader simply moves to the pathway whose Digimon matches it. The 9 possible Digimon and their locations are listed in Water Space today, at the top of this page.',
        'Answer 2 questions correctly to proceed to 4F.',
      ],
      bosses: [],
      mapImage: {
        src: `${IMAGES}/undersea-a.webp`,
        alt: 'Map of Waterspace Undersea A with START at the top and 9 numbered pathways.',
        caption:
          '3F (Undersea A) map — START at the top; 9 pathways, each holding one of the silhouette Digimon.',
        width: 438,
        height: 320,
      },
    },
    {
      name: 'Waterspace Undersea B',
      steps: [
        'Undersea B is a boss gauntlet: the leader moves to each boss pictured on the map.',
        'Every boss applies its own debuff, which is removed when you enter the next boss fight.',
      ],
      bosses: [
        {
          name: 'Otamamon',
          mechanics: [
            'Card Slash count cut to 10.',
            'Can evolve into Gekomon or Raremon — the lower its HP, the higher the Raremon chance (rank B, basically one-shot).',
          ],
        },
        {
          name: 'Submarimon',
          mechanics: [
            'Removes additional Characteristics (Strike of Fury / Killer / Provocation…).',
            'Deals huge damage at low HP.',
          ],
        },
        { name: 'Tylomon', mechanics: ["−50% of your Digimon's stats."] },
        {
          name: 'Gesomon',
          mechanics: [
            'Defensive cards unusable (Holy Orb, Holy Sevens, Defense Plug-In C…).',
            'Can blind you after an attack (cleared on its next attack).',
          ],
        },
        {
          name: 'Whamon',
          mechanics: ['Offensive cards unusable (Fenrir Sword, Excalibur, Accelerator…).'],
        },
        { name: 'Pukumon', mechanics: ['No Mega form allowed.'] },
        {
          name: 'Neptunemon',
          mechanics: [
            'No debuff.',
            'Can recall up to 4 previous bosses (random) to fight alongside him.',
          ],
        },
        {
          name: 'Ranamon',
          mechanics: [
            'No debuff.',
            'Below ~20% HP she can one-shot the whole party — or evolve into Calamaramon.',
          ],
        },
        {
          name: 'Calamaramon',
          mechanics: [
            'Reflects some damage to random allies.',
            'Absorbs hits above 6000 at low HP.',
          ],
        },
      ],
      mapImage: {
        src: `${IMAGES}/undersea-b.webp`,
        alt: 'Map of Waterspace Undersea B: a winding path from START through a portrait of each boss.',
        caption: '4F (Undersea B) map — a winding path through each debuff boss, ending at Ranamon.',
        width: 415,
        height: 262,
      },
    },
    {
      name: 'Waterspace Passage',
      steps: [
        '5F is a straight line. Party members should NOT move if possible (it reduces a bug that can stop the party from reaching the boss room).',
        'The leader walks straight ahead and fights 3 minibosses: 2 Tonosama Gekomon and 1 Jumbo Gamemon.',
        "Once the minibosses are down you're teleported to the Leviamon boss room.",
      ],
      bosses: [],
      mapImage: null,
    },
    {
      name: "Waterspace Boss's Room",
      steps: ['Fight Leviamon twice (see Final Boss).'],
      bosses: [],
      mapImage: null,
    },
  ],
  images: {
    entry: [
      {
        src: `${IMAGES}/entry-panel.webp`,
        alt: 'Instance Dungeon panel for Waterspace: entry requirements, bosses, rewards and entry location.',
        caption: 'The Instance Dungeon panel for Waterspace.',
        width: 583,
        height: 443,
      },
    ],
    rewards: [
      {
        src: `${IMAGES}/rewards-1.webp`,
        alt: 'Obtainable Rewards in the Instance Dungeon panel, first part.',
        caption: '',
        width: 263,
        height: 121,
      },
      {
        src: `${IMAGES}/rewards-2.webp`,
        alt: 'Obtainable Rewards in the Instance Dungeon panel, second part.',
        caption: '',
        width: 250,
        height: 59,
      },
      {
        src: `${IMAGES}/rewards-3.webp`,
        alt: 'Obtainable Rewards in the Instance Dungeon panel, third part.',
        caption: '',
        width: 242,
        height: 67,
      },
      {
        src: `${IMAGES}/essence-shop.webp`,
        alt: "Item list of the Leviamon's Essence shop, with the amount for each item.",
        caption: "Leviamon's Essence shop",
        width: 440,
        height: 237,
      },
    ],
  },
  credits: [
    { text: 'Floor mechanics: community written guide (player-tested).', url: null },
    { text: 'Dungeon guide infographic by NaiNaiDa.', url: null },
    { text: 'Undersea A (3F) map by BJ Resa.', url: null },
    { text: 'Undersea B (4F) map: community (author unknown).', url: null },
    { text: 'Helper · Digimon RPG — Waterspace', url: 'https://digimonrpghelper.com/' },
    {
      text: 'If you are the author of any content here and want it removed or credited differently, please open an issue on our GitHub.',
      url: 'https://github.com/oleneto92/digimon-rpg-wiki/issues',
    },
  ],
  status: 'in-progress',
}
