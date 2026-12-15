import SeaAMatrix from './SeaAMatrix.jsx'
import SeaAReference from './SeaAReference.jsx'
import { useWaterSpaceToday } from './useWaterSpaceToday.js'
import styles from './WaterSpaceToday.module.css'

// The daily answers inside the Waterspace guide, with the guide's own labels.
// It must NOT be used on Waterspace Solo (CLAUDE.md).
function AnswersOfTheDay() {
  const { pattern, dateLabel } = useWaterSpaceToday()

  return (
    <>
      <p>
        Waterspace 1F and 3F are daily &ldquo;No Answer&rdquo; puzzles — the correct cave on 1F
        and the silhouette order on 3F (Undersea A) change every day.
      </p>
      <p>
        The solution below is computed from today&apos;s date in Pacific time (resets 6:00 AM PT,
        same as the Daily World Buff). Pick the listed cave on 1F, then match each numbered
        silhouette on 3F (Undersea A) to the Digimon shown.
      </p>
      <p>
        Game day: <strong>{dateLabel}</strong>
      </p>

      {pattern ? (
        <>
          <p className={styles.route}>1F → Enter Cave {pattern.route}</p>
          <h3>3F (Undersea A)</h3>
          <p>The number is the position of each Digimon on 3F (Undersea A).</p>
          <SeaAMatrix matrix={pattern.matrix} />
        </>
      ) : (
        <p>No Water Space data for {dateLabel}.</p>
      )}

      <h3>Battle behavior</h3>
      <SeaAReference />
    </>
  )
}

export default AnswersOfTheDay
