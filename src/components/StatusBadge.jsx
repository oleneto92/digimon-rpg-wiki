import styles from './StatusBadge.module.css'

const LABELS = {
  'complete': 'Complete',
  'in-progress': 'In progress',
}

// Shows whether a dungeon guide is finished or still being written.
function StatusBadge({ status }) {
  return (
    <span className={`${styles.badge} ${styles[status] ?? ''}`}>
      {LABELS[status] ?? status}
    </span>
  )
}

export default StatusBadge
