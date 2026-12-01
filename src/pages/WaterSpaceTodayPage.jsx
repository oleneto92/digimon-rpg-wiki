import { useEffect, useState } from 'react'
import SeaAMatrix from '../components/SeaAMatrix.jsx'
import { WATER_SPACE_CALENDAR } from '../data/waterSpace.js'
import { getGameDate } from '../utils/gameDay.js'
import { findPattern } from '../utils/waterSpace.js'
import styles from './WaterSpaceTodayPage.module.css'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const ONE_MINUTE = 60 * 1000

function WaterSpaceTodayPage() {
  const [now, setNow] = useState(() => new Date())

  // Players often leave the page open while playing, so we refresh the clock
  // every minute. That way the page switches to the new game day at the reset
  // without a reload. The cleanup function stops the timer when the page closes.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), ONE_MINUTE)
    return () => clearInterval(timer)
  }, [])

  const gameDate = getGameDate(now)
  const pattern = findPattern(WATER_SPACE_CALENDAR, gameDate.month, gameDate.day)
  const dateLabel = `${MONTH_NAMES[gameDate.month - 1]} ${gameDate.day}`

  return (
    <article>
      <h1>Water Space today</h1>
      <p className={styles.date}>
        Game day: <strong>{dateLabel}</strong>
        <br />
        <small>The game day resets at 6:00 AM Pacific time.</small>
      </p>

      {pattern ? (
        <>
          <section className={styles.section}>
            <h2>Cave route</h2>
            <p className={styles.route}>Cave {pattern.route}</p>
          </section>

          <section className={styles.section}>
            <h2>Sea A locations</h2>
            <p>Location number inside the cave for each Digimon.</p>
            <SeaAMatrix matrix={pattern.matrix} />
          </section>
        </>
      ) : (
        <p>No Water Space data for {dateLabel}.</p>
      )}
    </article>
  )
}

export default WaterSpaceTodayPage
