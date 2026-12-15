// Under Forest
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "under-forest",
  name: "Under Forest",
  description: "",
  entryLocation: {
    map: "",
    coordinates: "",
    npc: "Deramon"
  },
  entryRequirements: {
    eqptPoint: null,
    leaderLevel: 140,
    entrants: {
      min: null,
      max: null
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Forest Terminal Ticket",
        quantity: 1
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: []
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
