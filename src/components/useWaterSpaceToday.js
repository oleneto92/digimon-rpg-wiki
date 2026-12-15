import { useEffect, useState } from 'react'
import { WATER_SPACE_CALENDAR } from '../data/waterSpace.js'
import { getGameDate } from '../utils/gameDay.js'
import { findPattern } from '../utils/waterSpace.js'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const ONE_MINUTE = 60 * 1000

// Today's Water Space pattern and date. Shared by the Water Space today page
// and by "Answers of the Day" on the Waterspace page, which show the same data
// with different labels.
export function useWaterSpaceToday() {
  const [now, setNow] = useState(() => new Date())

  // Players often leave the page open while playing, so we refresh the clock
  // every minute. That way the page switches to the new game day at the reset
  // without a reload. The cleanup function stops the timer when the page closes.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), ONE_MINUTE)
    return () => clearInterval(timer)
  }, [])

  const { month, day } = getGameDate(now)
  return {
    pattern: findPattern(WATER_SPACE_CALENDAR, month, day),
    dateLabel: `${MONTH_NAMES[month - 1]} ${day}`,
  }
}
