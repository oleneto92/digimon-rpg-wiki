// Zhuqiaomon's Hideout
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "zhuqiaomons-hideout",
  name: "Zhuqiaomon's Hideout",
  description: "",
  entryLocation: {
    map: "East of Gekomon Forest",
    coordinates: "",
    npc: "Extraordinary Jijimon"
  },
  entryRequirements: {
    eqptPoint: 0,
    leaderLevel: 130,
    entrants: {
      min: null,
      max: null
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Coordinate Data (S)",
        quantity: null
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: [
      "Go with a small elite party rather than a large one.",
      "Leader Digimon species must not overlap."
    ]
  },
  tips: [],
  finalBoss: null,
  middleBosses: [],
  hiddenBosses: [],
  rewards: [],
  floors: [],
  images: {
    entry: [],
    rewards: []
  },
  credits: [],
  status: "in-progress"
}
