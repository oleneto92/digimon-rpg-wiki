import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getGameDate } from './gameDay.js'

// All test times are written in UTC ("Z"), so the tests give the same result
// on any computer, whatever its own timezone is.
// Pacific Standard Time (winter) = UTC-8, Pacific Daylight Time (summer) = UTC-7.

test('winter: 5:59 AM PST is still the previous game day', () => {
  assert.deepEqual(getGameDate(new Date('2026-01-15T13:59:00Z')), { year: 2026, month: 1, day: 14 })
})

test('winter: 6:00 AM PST starts the new game day', () => {
  assert.deepEqual(getGameDate(new Date('2026-01-15T14:00:00Z')), { year: 2026, month: 1, day: 15 })
})

test('summer: 5:59 AM PDT is still the previous game day', () => {
  assert.deepEqual(getGameDate(new Date('2026-07-15T12:59:00Z')), { year: 2026, month: 7, day: 14 })
})

test('summer: 6:00 AM PDT starts the new game day', () => {
  assert.deepEqual(getGameDate(new Date('2026-07-15T13:00:00Z')), { year: 2026, month: 7, day: 15 })
})

test('just after midnight Pacific is still the previous game day', () => {
  // 00:30 PST on Jan 15
  assert.deepEqual(getGameDate(new Date('2026-01-15T08:30:00Z')), { year: 2026, month: 1, day: 14 })
})

test('before reset on the 1st goes back to the last day of the previous month', () => {
  // 5:00 AM PST on March 1, 2026 -> February 28
  assert.deepEqual(getGameDate(new Date('2026-03-01T13:00:00Z')), { year: 2026, month: 2, day: 28 })
})

test('leap year: before reset on March 1 goes back to February 29', () => {
  assert.deepEqual(getGameDate(new Date('2028-03-01T13:00:00Z')), { year: 2028, month: 2, day: 29 })
})

test('before reset on January 1 goes back to December 31 of the previous year', () => {
  assert.deepEqual(getGameDate(new Date('2027-01-01T13:00:00Z')), { year: 2026, month: 12, day: 31 })
})

test('daylight saving starts (Mar 8, 2026): reset is at 13:00 UTC', () => {
  // On this day 6:00 AM is already PDT (UTC-7). A fixed UTC-8 offset would get this wrong.
  assert.deepEqual(getGameDate(new Date('2026-03-08T12:59:00Z')), { year: 2026, month: 3, day: 7 })
  assert.deepEqual(getGameDate(new Date('2026-03-08T13:00:00Z')), { year: 2026, month: 3, day: 8 })
})

test('daylight saving ends (Nov 1, 2026): reset is at 14:00 UTC', () => {
  // On this day 6:00 AM is back to PST (UTC-8).
  assert.deepEqual(getGameDate(new Date('2026-11-01T13:59:00Z')), { year: 2026, month: 10, day: 31 })
  assert.deepEqual(getGameDate(new Date('2026-11-01T14:00:00Z')), { year: 2026, month: 11, day: 1 })
})
