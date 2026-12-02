// Royal Base
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "royal-base",
  name: "Royal Base",
  description: "",
  entryLocation: {
    map: "Sky Dungeon 2F",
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
    otherConditions: [
      "All party members must have a teleporter corresponding to each floor."
    ]
  },
  finalBoss: null,
  middleBosses: [],
  hiddenBosses: [],
  rewards: [
    "Death-X-mon's Essence"
  ],
  floors: [
    {
      name: "Royal Base 1F",
      steps: [],
      mapImage: null
    },
    {
      name: "Royal Base 2F",
      steps: [],
      mapImage: null
    },
    {
      name: "Royal Base 3F",
      steps: [],
      mapImage: null
    }
  ],
  credits: [],
  status: "in-progress"
}
