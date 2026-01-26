import { usePageContext } from '../../context/PageContext'
import styles from './Header.module.css'

export default function Header() {
  const { isMenuOpen, setIsMenuOpen } = usePageContext()

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>SIMCON</h1>
        </div>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><a href="#features">Features</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <button
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </header>
  )
}
