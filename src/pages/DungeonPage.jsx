import { Link, useParams } from 'react-router'
import AnswersOfTheDay from '../components/AnswersOfTheDay.jsx'
import GuideImage from '../components/GuideImage.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { DUNGEONS } from '../data/dungeons/index.js'
import { getRequirementRows } from '../utils/dungeon.js'
import styles from './DungeonPage.module.css'

// The calendar is valid ONLY for the normal Waterspace, never for
// Waterspace Solo (CLAUDE.md), so we check the exact id.
const DAILY_ANSWERS_DUNGEON_ID = 'waterspace'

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

// One boss group (final, middle or hidden). Hidden when there are no bosses.
function BossGroup({ title, bosses }) {
  if (bosses.length === 0) return null
  return (
    <>
      <h3>{title}</h3>
      <BossList bosses={bosses} />
    </>
  )
}

// One floor: its map, the steps in order and the bosses found there.
function Floor({ floor }) {
  return (
    <section className={styles.section}>
      <h2>{floor.name}</h2>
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
          <h3>Bosses</h3>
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
  const entryRows = [...locationRows, ...requirementRows]

  return (
    <article>
      <p className={styles.back}>
        <Link to="/dungeons">← All dungeons</Link>
      </p>

      <header className={styles.header}>
        <h1>{dungeon.name}</h1>
        <StatusBadge status={dungeon.status} />
      </header>

      {/* Section order follows the owner's guide document. */}
      {dungeon.description && (
        <section className={styles.section}>
          <h2>Overview</h2>
          <p className={styles.overview}>{dungeon.description}</p>
        </section>
      )}

      <section className={styles.section}>
        <h2>Entry &amp; Requirements</h2>
        <dl className={styles.details}>
          {entryRows.map((row) => (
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
        {dungeon.tips.length > 0 && (
          <>
            <h3>Tips</h3>
            <ul>
              {dungeon.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </>
        )}
        <BossGroup title="Final Boss" bosses={dungeon.finalBoss ? [dungeon.finalBoss] : []} />
        <BossGroup title="Middle Boss" bosses={dungeon.middleBosses} />
        <BossGroup title="Hidden Boss" bosses={dungeon.hiddenBosses} />
      </section>

      {dungeon.id === DAILY_ANSWERS_DUNGEON_ID && (
        <section className={`${styles.section} ${styles.highlight}`}>
          <h2>Answers of the Day</h2>
          <AnswersOfTheDay />
        </section>
      )}

      {dungeon.floors.map((floor) => (
        <Floor key={floor.name} floor={floor} />
      ))}

      {dungeon.rewards.length > 0 && (
        <section className={styles.section}>
          <h2>Rewards</h2>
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

      {/* Credits are always shown, at the end of the page (CLAUDE.md rule 3). */}
      <section className={`${styles.section} ${styles.credits}`}>
        <h2>Sources &amp; Credits</h2>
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
