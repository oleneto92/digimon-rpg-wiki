import { ATTRIBUTES, SEA_A_DIGIMON, STAGES } from '../data/waterSpace.js'
import styles from './SeaAMatrix.module.css'

// 3×3 grid: rows are stages, columns are attributes.
// Each cell shows the Sea A location number and the Digimon found there.
// A <table> is used because this is real tabular data (it also helps
// screen readers announce the row and column of each cell).
function SeaAMatrix({ matrix }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">
            <span className="visually-hidden">Stage</span>
          </th>
          {ATTRIBUTES.map((attribute) => (
            <th key={attribute} scope="col">
              {attribute}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {STAGES.map((stage, row) => (
          <tr key={stage}>
            <th scope="row">{stage}</th>
            {ATTRIBUTES.map((attribute, column) => (
              <td key={attribute}>
                <span className={styles.location}>{matrix[row][column]}</span>
                <span className={styles.digimon}>{SEA_A_DIGIMON[row][column]}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default SeaAMatrix
