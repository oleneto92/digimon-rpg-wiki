import { Link, NavLink, Outlet } from 'react-router'
import Footer from './Footer.jsx'
import styles from './Layout.module.css'

// The frame shared by every page: header with navigation, the page itself
// (<Outlet /> is where React Router draws the current route), and the footer.
function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.siteName}>
          Digimon RPG Wiki
        </Link>
        <nav className={styles.nav}>
          {/* `end` makes Home active only on "/", not on every page. */}
          <NavLink to="/" end className={styles.navLink}>
            Home
          </NavLink>
          <NavLink to="/dungeons" className={styles.navLink}>
            Dungeons
          </NavLink>
          <NavLink to="/calculator" className={styles.navLink}>
            Calculator
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
