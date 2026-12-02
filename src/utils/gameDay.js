// The game day does not start at midnight: it resets at 6:00 AM Pacific time.
// We use the IANA timezone name (not a fixed UTC offset) so daylight saving
// time is handled automatically by the browser.
export const GAME_DAY_RESET = {
  hour: 6,
  timeZone: 'America/Los_Angeles',
}

// Returns the current game date as { year, month, day } (month is 1–12).
// `now` is passed in instead of read inside, so the function is pure and
// easy to test with any date.
export function getGameDate(now, reset = GAME_DAY_RESET) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: reset.timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    hourCycle: 'h23', // hours 0–23, so midnight is 0 and not 24
  })

  // formatToParts gives us each piece of the local date separately,
  // e.g. [{ type: 'month', value: '3' }, { type: 'day', value: '8' }, ...]
  const parts = formatter.formatToParts(now)
  const getPart = (type) => Number(parts.find((part) => part.type === type).value)

  const year = getPart('year')
  const month = getPart('month')
  const day = getPart('day')
  const hour = getPart('hour')

  if (hour >= reset.hour) {
    return { year, month, day }
  }

  // Before the reset hour, it is still the previous game day.
  // Date.UTC handles month and year rollover for us (day 0 = last day of
  // the previous month, month -1 = December of the previous year).
  const previous = new Date(Date.UTC(year, month - 1, day - 1))
  return {
    year: previous.getUTCFullYear(),
    month: previous.getUTCMonth() + 1,
    day: previous.getUTCDate(),
  }
}
