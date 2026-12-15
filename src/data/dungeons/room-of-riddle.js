// Room of Riddle
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "room-of-riddle",
  name: "Room of Riddle",
  description: "",
  entryLocation: {
    map: "North of Square World",
    coordinates: "",
    npc: ""
  },
  entryRequirements: {
    eqptPoint: null,
    leaderLevel: null,
    entrants: {
      min: null,
      max: null
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Riddle Stone Plate",
        quantity: null
      }
    ],
    tamerRank: "",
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
