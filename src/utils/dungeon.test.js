import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatEntrants, formatEntryItem, getRequirementRows } from './dungeon.js'

test('formatEntrants covers every min/max combination', () => {
  assert.equal(formatEntrants({ min: null, max: null }), null)
  assert.equal(formatEntrants({ min: 1, max: 1 }), '1')
  assert.equal(formatEntrants({ min: null, max: 5 }), 'Up to 5')
  assert.equal(formatEntrants({ min: 2, max: null }), '2 or more')
  assert.equal(formatEntrants({ min: 2, max: 5 }), '2–5')
})

test('formatEntryItem shows the quantity only when known', () => {
  assert.equal(formatEntryItem({ name: 'Ground Zero', quantity: 15 }), 'Ground Zero x15')
  assert.equal(formatEntryItem({ name: 'Unidentified Invitation', quantity: null }), 'Unidentified Invitation')
})

const EMPTY = {
  eqptPoint: null,
  leaderLevel: null,
  entrants: { min: null, max: null },
  requiredBit: null,
  entryItem: [],
  tamerRank: '',
  otherConditions: [],
}

test('getRequirementRows returns nothing when every field is empty', () => {
  assert.deepEqual(getRequirementRows(EMPTY), [])
})

test('getRequirementRows keeps only filled fields, in panel order', () => {
  const rows = getRequirementRows({
    ...EMPTY,
    eqptPoint: 0,
    leaderLevel: 140,
    tamerRank: 'Robust Tamer',
    requiredBit: 1000000,
    entryItem: [{ name: 'Ground Zero', quantity: 15 }],
  })
  assert.deepEqual(rows, [
    { label: 'EQPT Point', value: '0+' },
    { label: 'Leader Digimon Level', value: 'Lv. 140+' },
    { label: 'Tamer Rank', value: 'Robust Tamer or higher' },
    { label: 'Required Bit', value: '1,000,000 Bit' },
    { label: 'Entry Item', value: 'Ground Zero x15' },
  ])
})
