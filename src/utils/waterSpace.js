// Finds the Water Space pattern for a given month (1–12) and day (1–31).
// The calendar is passed in, so the function stays pure and testable.
// Returns undefined if no pattern covers that day.
export function findPattern(calendar, month, day) {
  const patterns = calendar[month] ?? []
  return patterns.find((pattern) => pattern.days.includes(day))
}
