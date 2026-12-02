// Pure helpers that turn dungeon data into text for the dungeon page.
// Empty values return null, so the page can simply skip them.

export function formatEntrants({ min, max }) {
  if (min === null && max === null) return null
  if (min === max) return String(min)
  if (min === null) return `Up to ${max}`
  if (max === null) return `${min} or more`
  return `${min}–${max}`
}

export function formatEntryItem({ name, quantity }) {
  return quantity === null ? name : `${name} x${quantity}`
}

// Returns the filled-in requirements as [{ label, value }], in the order of
// the game's Instance Dungeon panel. Labels use the game's own wording.
export function getRequirementRows(requirements) {
  const { eqptPoint, leaderLevel, tamerRank, entrants, requiredBit, entryItem } = requirements

  const rows = [
    { label: 'EQPT Point', value: eqptPoint === null ? null : `${eqptPoint}+` },
    { label: 'Leader Digimon Level', value: leaderLevel === null ? null : `Lv. ${leaderLevel}+` },
    { label: 'Tamer Rank', value: tamerRank ? `${tamerRank} or higher` : null },
    { label: 'Number of entrants', value: formatEntrants(entrants) },
    {
      label: 'Required Bit',
      value: requiredBit === null ? null : `${requiredBit.toLocaleString('en-US')} Bit`,
    },
    {
      label: 'Entry Item',
      value: entryItem.length === 0 ? null : entryItem.map(formatEntryItem).join(', '),
    },
  ]

  return rows.filter((row) => row.value !== null)
}
