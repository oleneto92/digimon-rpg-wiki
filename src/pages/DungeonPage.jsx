import { Link, useParams } from 'react-router'
import GuideImage from '../components/GuideImage.jsx'
import SeaAReference from '../components/SeaAReference.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import WaterSpaceToday from '../components/WaterSpaceToday.jsx'
import { DUNGEONS } from '../data/dungeons/index.js'
import { getRequirementRows } from '../utils/dungeon.js'
import styles from './DungeonPage.module.css'

// The calendar is valid ONLY for the normal Waterspace, never for
// Waterspace Solo (CLAUDE.md), so we check the exact id.
const WATER_SPACE_TODAY_DUNGEON_ID = 'waterspace'

// Boss names with their mechanics. Used by the boss sections and by each floor.
function BossList({ bosses }) {
  return (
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
  )
}

// One boss section (final, middle or hidden). Hidden when there are no bosses.
function BossSection({ title, bosses }) {
  if (bosses.length === 0) return null
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <BossList bosses={bosses} />
    </section>
  )
}

// One floor: its map, the steps in order and the bosses found there.
function Floor({ floor }) {
  return (
    <section className={styles.floor}>
      <h3>{floor.name}</h3>
      {floor.mapImage && <GuideImage image={floor.mapImage} />}
      {floor.steps.length > 0 && (
        <ol>
          {floor.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {floor.bosses.length > 0 && (
        <>
          <h4>Bosses</h4>
          <BossList bosses={floor.bosses} />
        </>
      )}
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
          <h3>Sea A Digimon</h3>
          <SeaAReference />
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
          {dungeon.images.entry.map((image) => (
            <GuideImage key={image.src} image={image} />
          ))}
        </section>
      )}

      {dungeon.tips.length > 0 && (
        <section className={styles.section}>
          <h2>Tips</h2>
          <ul>
            {dungeon.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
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
          {dungeon.images.rewards.map((image) => (
            <GuideImage key={image.src} image={image} />
          ))}
        </section>
      )}

      {dungeon.floors.length > 0 && (
        <section className={styles.section}>
          <h2>Floors</h2>
          {dungeon.floors.map((floor) => (
            <Floor key={floor.name} floor={floor} />
          ))}
        </section>
      )}

      {/* Credits are always shown, at the end of the page (CLAUDE.md rule 3). */}
      <section className={`${styles.section} ${styles.credits}`}>
        <h2>Credits</h2>
        {dungeon.credits.length > 0 ? (
          <ul>
            {dungeon.credits.map((credit) => (
              <li key={credit.text}>
                {credit.url ? <a href={credit.url}>{credit.text}</a> : credit.text}
              </li>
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
