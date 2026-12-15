import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { DUNGEONS } from './index.js'

// Data checks: every dungeon file must follow the model in CLAUDE.md,
// so all dungeon pages can be drawn the same way.

const FIELDS = [
  'id', 'name', 'description', 'entryLocation', 'entryRequirements', 'tips',
  'finalBoss', 'middleBosses', 'hiddenBosses', 'rewards', 'floors',
  'images', 'credits', 'status',
]
const REQUIREMENT_FIELDS = [
  'eqptPoint', 'leaderLevel', 'entrants', 'requiredBit',
  'entryItem', 'tamerRank', 'otherConditions',
]
const FLOOR_FIELDS = ['name', 'steps', 'bosses', 'mapImage']
const IMAGE_FIELDS = ['src', 'alt', 'caption', 'width', 'height']
const PUBLIC_FOLDER = new URL('../../../public/', import.meta.url)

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
    for (const list of ['tips', 'middleBosses', 'hiddenBosses', 'rewards', 'floors', 'credits']) {
      assert.ok(Array.isArray(dungeon[list]), list)
    }
    for (const floor of dungeon.floors) {
      assert.deepEqual(Object.keys(floor), FLOOR_FIELDS)
    }
    for (const credit of dungeon.credits) {
      assert.deepEqual(Object.keys(credit), ['text', 'url'])
    }

    // Every image needs a description and a real file inside public/.
    assert.deepEqual(Object.keys(dungeon.images), ['entry', 'rewards'])
    const maps = dungeon.floors.map((floor) => floor.mapImage).filter((image) => image !== null)
    for (const image of [...maps, ...dungeon.images.entry, ...dungeon.images.rewards]) {
      assert.deepEqual(Object.keys(image), IMAGE_FIELDS)
      assert.ok(image.alt, image.src)
      assert.ok(existsSync(new URL(image.src.slice(1), PUBLIC_FOLDER)), image.src)
    }
  })
}
