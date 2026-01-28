import styles from './Hero.module.css'
import { usePageContext } from '../../context/PageContext'

export default function Hero() {
  const { formData } = usePageContext()
  void formData // Suppress unused warning - the re-render still happens!

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Build Faster with SIMCON
          </h1>
          <p className={styles.subtitle}>
            The modern CMS platform that helps marketing teams move at the speed of thought.
            No code required, just creativity.
          </p>
          <div className={styles.cta}>
            <button className={styles.primaryButton}>Get Started</button>
            <button className={styles.secondaryButton}>Watch Demo</button>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <img
            src="/images/hero-image.jpg"
            alt="SIMCON Dashboard"
            className={styles.heroImage}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
