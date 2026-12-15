// Spiral Mountain
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "spiral-mountain",
  name: "Spiral Mountain",
  description: "",
  entryLocation: {
    map: "Babamon Village",
    coordinates: "",
    npc: "Pillar of Dimension"
  },
  entryRequirements: {
    eqptPoint: 0,
    leaderLevel: 140,
    entrants: {
      min: 2,
      max: 2
    },
    requiredBit: null,
    entryItem: [
      {
        name: "Ground Zero",
        quantity: 15
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: [
      "2-person party",
      "Leader Digimon cannot be duplicated.",
      "Digimon cannot be repeatedly summoned (leader, tamed).",
      "Hold 15 each of Ground Zeroes."
    ]
  },
  tips: [],
  finalBoss: null,
  middleBosses: [],
  hiddenBosses: [],
  rewards: [],
  floors: [
    {
      name: "Spiral Mountain 1",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Spiral Mountain 2",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Spiral Mountain 3",
      steps: [],
      bosses: [],
      mapImage: null
    },
    {
      name: "Spiral Mountain 4",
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
