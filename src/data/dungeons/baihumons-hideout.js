// Baihumon's Hideout
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "baihumons-hideout",
  name: "Baihumon's Hideout",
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
      min: 1,
      max: 1
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Coordinate Data (W)",
        quantity: null
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: [
      "Not in a party."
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
