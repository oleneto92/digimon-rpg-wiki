import SeaAMatrix from './SeaAMatrix.jsx'
import { useWaterSpaceToday } from './useWaterSpaceToday.js'
import styles from './WaterSpaceToday.module.css'

// Today's cave route and Sea A grid, shown on the /water-space page.
// `headingLevel` lets the page keep its headings in order (h2 under an h1, etc.).
function WaterSpaceToday({ headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  const { pattern, dateLabel } = useWaterSpaceToday()

  return (
    <div>
      <p className={styles.date}>
        Game day: <strong>{dateLabel}</strong>
        <br />
        <small>The game day resets at 6:00 AM Pacific time.</small>
      </p>

      {pattern ? (
        <>
          <section className={styles.section}>
            <Heading>Cave route</Heading>
            <p className={styles.route}>Cave {pattern.route}</p>
          </section>

          <section className={styles.section}>
            <Heading>Sea A locations</Heading>
            <p>The number is the position of each Digimon on 3F (Undersea A).</p>
            <SeaAMatrix matrix={pattern.matrix} />
          </section>
        </>
      ) : (
        <p>No Water Space data for {dateLabel}.</p>
      )}
    </div>
  )
}

export default WaterSpaceToday
