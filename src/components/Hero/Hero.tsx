import styles from './Hero.module.css'

export default function Hero() {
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
          {/* PROBLEM: Image without width/height causes CLS (Cumulative Layout Shift) */}
          {/* Issue #2: Add width and height attributes or use aspect-ratio CSS */}
          <img
            src="/images/hero-image.jpg"
            alt="SIMCON Dashboard"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  )
}
