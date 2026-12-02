import { Link } from 'react-router'
import StatusBadge from '../components/StatusBadge.jsx'
import { DUNGEONS } from '../data/dungeons/index.js'
import styles from './DungeonListPage.module.css'

// Lists every dungeon. Each card links to that dungeon's page.
function DungeonListPage() {
  return (
    <article>
      <h1>Dungeons</h1>
      <p>Choose a dungeon to see its guide.</p>

      <ul className={styles.list}>
        {DUNGEONS.map((dungeon) => (
          <li key={dungeon.id}>
            <Link to={`/dungeons/${dungeon.id}`} className={styles.card}>
              <span className={styles.name}>{dungeon.name}</span>
              <StatusBadge status={dungeon.status} />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default DungeonListPage
