// Xuanwumon's Hideout
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "xuanwumons-hideout",
  name: "Xuanwumon's Hideout",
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
      max: 5
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Coordinate Data (N)",
        quantity: null
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: [
      "Leader Digimon must not overlap each other."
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
