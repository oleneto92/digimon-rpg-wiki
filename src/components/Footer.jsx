import styles from './Footer.module.css'

// Required on every page (CLAUDE.md rule 4).
function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Digimon RPG Wiki is an unofficial fan project. It is not affiliated with
        the game&apos;s developer or publisher.
      </p>
    </footer>
  )
}

export default Footer
