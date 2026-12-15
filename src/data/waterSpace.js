// Water Space calendar.
// Source: the owner's Water Space PDF (kept private, not in this repository).
// The calendar repeats every year, so there is no year here.
//
// Each month has 9 patterns. Each pattern has:
//   days   - the days of the month that use it
//   route  - the cave to take at the 1F exit (1–4)
//   matrix - the Sea A location (1–9) where each Digimon is found.
//            Rows are STAGES and columns are ATTRIBUTES (same order as below),
//            so matrix[0][2] is the location of the Rookie Virus Digimon.
//
// Fixes applied to the PDF while entering the data:
//   - April, pattern 3: "Hiayaryumon" -> Hisyaryumon
//   - April, pattern 6: "Shakomo" -> Shakomon
//   - January, pattern 9: the PDF labels it "Day 8/19"; it is day 9
//     (same as every other month, confirmed by the owner).
//
// February/March, April/October and June/December are identical in the
// original source. This is intentional: the rotation was made by hand.

export const STAGES = ['Rookie', 'Champion', 'Ultimate']
export const ATTRIBUTES = ['Vaccine', 'Data', 'Virus']

// The Digimon for each stage and attribute, in the same row/column order
// as the matrix.
// Intentional exception to the "game's own wording" rule, decided by the owner:
// the game (Digimon_US.bin) writes "Whamon(Champion)" and "Marin Devimon".
// Keep "Whamon" and "Marine Devimon" as in the source PDF. Do not "fix" them.
export const SEA_A_DIGIMON = [
  ['Swimmon', 'Kamemon', 'Shakomon'],
  ['Whamon', 'Seadramon', 'Gekomon'],
  ['Hisyaryumon', 'Mega Seadramon', 'Marine Devimon'],
]

// How each Digimon behaves in battle, in the same row/column order as above.
// Source: the community guide credited on the Waterspace page.
export const SEA_A_BEHAVIORS = [
  [
    'Misses on its 1st, 4th, 7th attack (M−A−A−M−A−A…)',
    'Misses on its 1st, 3rd, 5th attack (M−A−M−A…)',
    "Becomes 'Hard' and reduces the damage it takes",
  ],
  ['No special behavior', 'No special behavior', 'No special behavior'],
  [
    'No special behavior',
    'Ignores Provocation, attacks the last hitter',
    'Ignores Provocation, attacks the last hitter',
  ],
]

// The 9 day-groups are the same every month and together cover days 1–31.
const DAY_GROUPS = [
  [1, 10, 11, 12, 21, 23],
  [2, 13, 20, 24, 31],
  [3, 14, 25, 30],
  [4, 15, 22, 26],
  [5, 16, 27],
  [6, 17, 28],
  [7, 18, 29],
  [8, 19],
  [9],
]

// Keyed by month number (1 = January ... 12 = December).
export const WATER_SPACE_CALENDAR = {
  // January
  1: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[9, 3, 1], [6, 4, 2], [7, 5, 8]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[9, 1, 4], [3, 2, 6], [5, 7, 8]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 1, matrix: [[4, 9, 6], [1, 5, 7], [2, 3, 8]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 1, matrix: [[9, 2, 3], [1, 7, 4], [8, 6, 5]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 3, matrix: [[3, 9, 6], [5, 8, 4], [7, 2, 1]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 4, matrix: [[6, 3, 5], [9, 2, 4], [1, 8, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
  ],
  // February
  2: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[9, 2, 3], [1, 7, 4], [8, 6, 5]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 3, matrix: [[3, 9, 6], [5, 8, 4], [7, 2, 1]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 4, matrix: [[6, 3, 5], [9, 2, 4], [1, 8, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
  ],
  // March
  3: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[9, 2, 3], [1, 7, 4], [8, 6, 5]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 3, matrix: [[3, 9, 6], [5, 8, 4], [7, 2, 1]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 4, matrix: [[6, 3, 5], [9, 2, 4], [1, 8, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
  ],
  // April
  4: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
  ],
  // May
  5: [
    { pattern: 1, days: DAY_GROUPS[0], route: 4, matrix: [[6, 3, 5], [9, 2, 4], [1, 8, 7]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
  ],
  // June
  6: [
    { pattern: 1, days: DAY_GROUPS[0], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 4, matrix: [[4, 1, 6], [5, 7, 3], [9, 2, 8]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 3, matrix: [[6, 1, 7], [4, 8, 3], [2, 5, 9]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 2, matrix: [[5, 4, 2], [8, 6, 3], [9, 1, 7]] },
  ],
  // July
  7: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 4, matrix: [[4, 1, 6], [5, 7, 3], [9, 2, 8]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 3, matrix: [[6, 1, 7], [4, 8, 3], [2, 5, 9]] },
  ],
  // August
  8: [
    { pattern: 1, days: DAY_GROUPS[0], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 4, matrix: [[4, 1, 6], [5, 7, 3], [9, 2, 8]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 3, matrix: [[6, 1, 7], [4, 8, 3], [2, 5, 9]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 2, matrix: [[5, 4, 2], [8, 6, 3], [9, 1, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[6, 2, 3], [4, 7, 9], [8, 1, 5]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 4, matrix: [[2, 9, 6], [7, 5, 4], [1, 3, 8]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 3, matrix: [[3, 6, 1], [9, 4, 2], [5, 8, 7]] },
  ],
  // September
  9: [
    { pattern: 1, days: DAY_GROUPS[0], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 4, matrix: [[4, 1, 6], [5, 7, 3], [9, 2, 8]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 3, matrix: [[6, 1, 7], [4, 8, 3], [2, 5, 9]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[5, 4, 2], [8, 6, 3], [9, 1, 7]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[6, 2, 3], [4, 7, 9], [8, 1, 5]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 4, matrix: [[2, 9, 6], [7, 5, 4], [1, 3, 8]] },
  ],
  // October
  10: [
    { pattern: 1, days: DAY_GROUPS[0], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
  ],
  // November
  11: [
    { pattern: 1, days: DAY_GROUPS[0], route: 3, matrix: [[3, 9, 6], [5, 8, 4], [7, 2, 1]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 4, matrix: [[6, 3, 5], [9, 2, 4], [1, 8, 7]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 1, matrix: [[3, 7, 4], [5, 8, 1], [6, 2, 9]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 2, matrix: [[3, 1, 4], [8, 2, 7], [5, 6, 9]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 1, matrix: [[1, 2, 8], [4, 5, 9], [3, 6, 7]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
  ],
  // December
  12: [
    { pattern: 1, days: DAY_GROUPS[0], route: 4, matrix: [[2, 3, 9], [6, 5, 4], [8, 1, 7]] },
    { pattern: 2, days: DAY_GROUPS[1], route: 2, matrix: [[6, 5, 4], [9, 8, 3], [7, 1, 2]] },
    { pattern: 3, days: DAY_GROUPS[2], route: 2, matrix: [[6, 3, 1], [4, 9, 2], [8, 5, 7]] },
    { pattern: 4, days: DAY_GROUPS[3], route: 2, matrix: [[7, 3, 9], [4, 2, 6], [5, 1, 8]] },
    { pattern: 5, days: DAY_GROUPS[4], route: 3, matrix: [[7, 4, 8], [9, 1, 6], [3, 2, 5]] },
    { pattern: 6, days: DAY_GROUPS[5], route: 4, matrix: [[1, 6, 5], [3, 9, 8], [2, 7, 4]] },
    { pattern: 7, days: DAY_GROUPS[6], route: 4, matrix: [[4, 1, 6], [5, 7, 3], [9, 2, 8]] },
    { pattern: 8, days: DAY_GROUPS[7], route: 3, matrix: [[6, 1, 7], [4, 8, 3], [2, 5, 9]] },
    { pattern: 9, days: DAY_GROUPS[8], route: 2, matrix: [[5, 4, 2], [8, 6, 3], [9, 1, 7]] },
  ],
}
