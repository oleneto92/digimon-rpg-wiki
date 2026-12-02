// Waterspace
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "waterspace",
  name: "Waterspace",
  description: "",
  entryLocation: {
    map: "West of Square World",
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
  finalBoss: null,
  middleBosses: [],
  hiddenBosses: [],
  rewards: [],
  floors: [
    {
      name: "Waterspace Cave 1F",
      steps: [
        "Pillar of Light: Undersea requires 5 Death-X-mon's Essences (Teleport to Waterspace Undersea A). Passage requires 10 Death-X-mon's Essences (Teleport to Waterspace Passage). Death-X-mon's Essence is a Royal Base reward."
      ],
      mapImage: null
    },
    {
      name: "Waterspace Cave B1",
      steps: [],
      mapImage: null
    },
    {
      name: "Waterspace Undersea A",
      steps: [],
      mapImage: null
    },
    {
      name: "Waterspace Undersea B",
      steps: [],
      mapImage: null
    },
    {
      name: "Waterspace Passage",
      steps: [],
      mapImage: null
    },
    {
      name: "Waterspace Boss's Room",
      steps: [],
      mapImage: null
    }
  ],
  credits: [],
  status: "in-progress"
}
