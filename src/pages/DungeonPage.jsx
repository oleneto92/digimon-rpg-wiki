import { Link, useParams } from 'react-router'
import StatusBadge from '../components/StatusBadge.jsx'
import WaterSpaceToday from '../components/WaterSpaceToday.jsx'
import { DUNGEONS } from '../data/dungeons/index.js'
import { getRequirementRows } from '../utils/dungeon.js'
import styles from './DungeonPage.module.css'

// The calendar is valid ONLY for the normal Waterspace, never for
// Waterspace Solo (CLAUDE.md), so we check the exact id.
const WATER_SPACE_TODAY_DUNGEON_ID = 'waterspace'

// One boss section (final, middle or hidden). Hidden when there are no bosses.
function BossSection({ title, bosses }) {
  if (bosses.length === 0) return null
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <ul>
        {bosses.map((boss) => (
          <li key={boss.name}>
            <strong>{boss.name}</strong>
            {boss.mechanics.length > 0 && (
              <ul>
                {boss.mechanics.map((mechanic) => (
                  <li key={mechanic}>{mechanic}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

function DungeonPage() {
  // useParams reads the ":id" part of the URL, e.g. /dungeons/waterspace.
  const { id } = useParams()
  const dungeon = DUNGEONS.find((item) => item.id === id)

  if (!dungeon) {
    return (
      <article>
        <h1>Dungeon not found</h1>
        <p>
          <Link to="/dungeons">Back to the dungeon list</Link>
        </p>
      </article>
    )
  }

  const { entryLocation, entryRequirements } = dungeon
  const locationRows = [
    { label: 'Map', value: entryLocation.map },
    { label: 'Coordinates', value: entryLocation.coordinates },
    { label: 'NPC', value: entryLocation.npc },
  ].filter((row) => row.value)
  const requirementRows = getRequirementRows(entryRequirements)
  const hasRequirements = requirementRows.length > 0 || entryRequirements.otherConditions.length > 0

  return (
    <article>
      <p className={styles.back}>
        <Link to="/dungeons">← All dungeons</Link>
      </p>

      <header className={styles.header}>
        <h1>{dungeon.name}</h1>
        <StatusBadge status={dungeon.status} />
      </header>

      {dungeon.description && <p>{dungeon.description}</p>}

      {dungeon.id === WATER_SPACE_TODAY_DUNGEON_ID && (
        <section className={`${styles.section} ${styles.highlight}`}>
          <h2>Water Space today</h2>
          <WaterSpaceToday headingLevel={3} />
        </section>
      )}

      {locationRows.length > 0 && (
        <section className={styles.section}>
          <h2>Entry Location</h2>
          <dl className={styles.details}>
            {locationRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {hasRequirements && (
        <section className={styles.section}>
          <h2>Entry Requirements</h2>
          <dl className={styles.details}>
            {requirementRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          {entryRequirements.otherConditions.length > 0 && (
            <ul>
              {entryRequirements.otherConditions.map((condition) => (
                <li key={condition}>{condition}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      <BossSection title="Final Boss" bosses={dungeon.finalBoss ? [dungeon.finalBoss] : []} />
      <BossSection title="Middle Boss" bosses={dungeon.middleBosses} />
      <BossSection title="Hidden Boss" bosses={dungeon.hiddenBosses} />

      {dungeon.rewards.length > 0 && (
        <section className={styles.section}>
          <h2>Obtainable Rewards</h2>
          <ul>
            {dungeon.rewards.map((reward) => (
              <li key={reward}>{reward}</li>
            ))}
          </ul>
        </section>
      )}

      {dungeon.floors.length > 0 && (
        <section className={styles.section}>
          <h2>Floors</h2>
          <ol>
            {dungeon.floors.map((floor) => (
              <li key={floor.name}>
                {floor.name}
                {floor.steps.length > 0 && (
                  <ol>
                    {floor.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Credits are always shown, at the end of the page (CLAUDE.md rule 3). */}
      <section className={`${styles.section} ${styles.credits}`}>
        <h2>Credits</h2>
        {dungeon.credits.length > 0 ? (
          <ul>
            {dungeon.credits.map((credit) => (
              <li key={credit}>{credit}</li>
            ))}
          </ul>
        ) : (
          <p>No community guide credited yet.</p>
        )}
      </section>
    </article>
  )
}

export default DungeonPage
