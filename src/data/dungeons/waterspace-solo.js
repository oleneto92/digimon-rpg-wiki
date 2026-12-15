// Waterspace Solo
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "waterspace-solo",
  name: "Waterspace Solo",
  description: "",
  entryLocation: {
    map: "West of Wind Valley",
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
    entryItem: [],
    tamerRank: "",
    otherConditions: []
  },
  tips: [],
  finalBoss: null,
  middleBosses: [],
  hiddenBosses: [],
  rewards: [],
  floors: [
    {
      name: "Waterspace Cave - SOLO",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Waterspace Undersea - SOLO",
      steps: [],
      bosses: [],
      mapImage: null
    }
  ],
  images: {
    entry: [],
    rewards: []
  },
  credits: [],
  status: "in-progress"
}
