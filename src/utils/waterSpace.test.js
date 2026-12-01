import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findPattern } from './waterSpace.js'
import { WATER_SPACE_CALENDAR } from '../data/waterSpace.js'

test('finds the pattern that contains the day', () => {
  const pattern = findPattern(WATER_SPACE_CALENDAR, 1, 21)
  assert.equal(pattern.pattern, 1)
  assert.equal(pattern.route, 1)
})

test('January 9 uses pattern 9 (the PDF labels it "Day 8/19")', () => {
  assert.equal(findPattern(WATER_SPACE_CALENDAR, 1, 9).pattern, 9)
  assert.equal(findPattern(WATER_SPACE_CALENDAR, 1, 19).pattern, 8)
})

test('returns undefined for a day or month that does not exist', () => {
  assert.equal(findPattern(WATER_SPACE_CALENDAR, 1, 32), undefined)
  assert.equal(findPattern(WATER_SPACE_CALENDAR, 13, 1), undefined)
})

// Data checks: catch typing mistakes in src/data/waterSpace.js.

test('calendar has all 12 months with 9 patterns each', () => {
  for (let month = 1; month <= 12; month++) {
    assert.equal(WATER_SPACE_CALENDAR[month].length, 9, `month ${month}`)
  }
})

test('every day 1–31 of every month matches exactly one pattern', () => {
  for (let month = 1; month <= 12; month++) {
    for (let day = 1; day <= 31; day++) {
      const matches = WATER_SPACE_CALENDAR[month].filter((p) => p.days.includes(day))
      assert.equal(matches.length, 1, `month ${month}, day ${day}`)
    }
  }
})

test('every pattern has a route 1–4 and uses each Sea A location 1–9 once', () => {
  for (let month = 1; month <= 12; month++) {
    for (const p of WATER_SPACE_CALENDAR[month]) {
      const label = `month ${month}, pattern ${p.pattern}`
      assert.ok(p.route >= 1 && p.route <= 4, label)
      const locations = p.matrix.flat().sort((a, b) => a - b)
      assert.deepEqual(locations, [1, 2, 3, 4, 5, 6, 7, 8, 9], label)
    }
  }
})
