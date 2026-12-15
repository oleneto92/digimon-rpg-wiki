import { ATTRIBUTES, SEA_A_BEHAVIORS, SEA_A_DIGIMON, STAGES } from '../data/waterSpace.js'
import styles from './SeaAReference.module.css'

// What each of the 9 Sea A Digimon does in battle. It has no location numbers
// on purpose: those change every day and are shown by WaterSpaceToday.
function SeaAReference() {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Digimon</th>
          <th scope="col">Battle behavior</th>
        </tr>
      </thead>
      <tbody>
        {STAGES.map((stage, row) =>
          ATTRIBUTES.map((attribute, column) => (
            <tr key={SEA_A_DIGIMON[row][column]}>
              <th scope="row">
                {SEA_A_DIGIMON[row][column]}
                <span className={styles.type}>
                  {stage} · {attribute}
                </span>
              </th>
              <td>{SEA_A_BEHAVIORS[row][column]}</td>
            </tr>
          )),
        )}
      </tbody>
    </table>
  )
}

export default SeaAReference
