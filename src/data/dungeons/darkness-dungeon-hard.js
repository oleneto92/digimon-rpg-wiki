// Darkness Dungeon HARD
// Values come from the game's text files (Language/*_US.bin) or stay empty.
// Never invent values. Coordinates and entry items will be confirmed by the owner
// from the in-game screen.
export default {
  id: "darkness-dungeon-hard",
  name: "Darkness Dungeon HARD",
  description: "",
  entryLocation: {
    map: "Darkness Dungeon 3F",
    coordinates: "",
    npc: "Altar of Darkness"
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
        name: "Teleport : Darkness Dungeon 3F",
        quantity: 10
      }
    ],
    tamerRank: "Robust Tamer",
    otherConditions: [
      "Every party member must have 10 \"Teleport : Darkness Dungeon 3F\".",
      "All party members must be gathered on the Darkness Dungeon 3F.",
      "The Leader Digimon of the party members must not overlap."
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
