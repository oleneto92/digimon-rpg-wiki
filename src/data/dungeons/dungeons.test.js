import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { DUNGEONS } from './index.js'

// Data checks: every dungeon file must follow the model in CLAUDE.md,
// so all dungeon pages can be drawn the same way.

const FIELDS = [
  'id', 'name', 'description', 'entryLocation', 'entryRequirements',
  'finalBoss', 'middleBosses', 'hiddenBosses', 'rewards', 'floors',
  'credits', 'status',
]
const REQUIREMENT_FIELDS = [
  'eqptPoint', 'leaderLevel', 'entrants', 'requiredBit',
  'entryItem', 'tamerRank', 'otherConditions',
]

test('there are 15 dungeons and every file is in the index', () => {
  const files = readdirSync(new URL('.', import.meta.url))
    .filter((file) => file.endsWith('.js') && file !== 'index.js' && !file.endsWith('.test.js'))
  assert.equal(DUNGEONS.length, 15)
  assert.deepEqual(
    files.map((file) => file.replace('.js', '')).sort(),
    DUNGEONS.map((dungeon) => dungeon.id).sort(),
  )
})

test('ids are unique', () => {
  const ids = DUNGEONS.map((dungeon) => dungeon.id)
  assert.equal(new Set(ids).size, ids.length)
})

for (const dungeon of DUNGEONS) {
  test(`${dungeon.id} follows the data model`, () => {
    assert.deepEqual(Object.keys(dungeon), FIELDS)
    assert.deepEqual(Object.keys(dungeon.entryLocation), ['map', 'coordinates', 'npc'])
    assert.deepEqual(Object.keys(dungeon.entryRequirements), REQUIREMENT_FIELDS)
    assert.deepEqual(Object.keys(dungeon.entryRequirements.entrants), ['min', 'max'])
    assert.ok(['complete', 'in-progress'].includes(dungeon.status))
    for (const list of ['middleBosses', 'hiddenBosses', 'rewards', 'floors', 'credits']) {
      assert.ok(Array.isArray(dungeon[list]), list)
    }
  })
}
