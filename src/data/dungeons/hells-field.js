// Hell's Field
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "hells-field",
  name: "Hell's Field",
  description: "",
  entryLocation: {
    map: "",
    coordinates: "",
    npc: "Baalmon"
  },
  entryRequirements: {
    eqptPoint: 4200,
    leaderLevel: 130,
    entrants: {
      min: null,
      max: null
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Hell's Field Ticket",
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
