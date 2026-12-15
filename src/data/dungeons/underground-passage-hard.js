// Underground Passage HARD
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "underground-passage-hard",
  name: "Underground Passage HARD",
  description: "",
  entryLocation: {
    map: "",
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
      name: "Underground Passage - HARD B1F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Underground Passage - HARD B2F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Underground Passage - HARD B3F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Underground Passage - HARD B4F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Underground Passage - HARD B5F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Underground Passage - HARD B6F",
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
