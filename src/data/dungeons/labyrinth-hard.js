// Labyrinth HARD
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "labyrinth-hard",
  name: "Labyrinth HARD",
  description: "",
  entryLocation: {
    map: "Digimon Labyrinth 3F",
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
        name: "Unidentified Invitation",
        quantity: null
      }
    ],
    tamerRank: "",
    otherConditions: []
  },
  tips: [],
  finalBoss: {
    name: "Barbamon",
    mechanics: []
  },
  middleBosses: [],
  hiddenBosses: [],
  rewards: [],
  floors: [
    {
      name: "Labyrinth HARD - 1F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Labyrinth HARD - 2F",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Labyrinth HARD - 3F",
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
