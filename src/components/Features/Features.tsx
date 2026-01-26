import styles from './Features.module.css'

const features = [
  {
    id: 1,
    title: 'Drag & Drop Editor',
    description: 'Build beautiful pages without writing code. Our visual editor makes it easy.',
    image: '/images/feature-1.jpg',
  },
  {
    id: 2,
    title: 'Lightning Fast',
    description: 'Optimized for speed. Your pages load instantly, keeping visitors engaged.',
    image: '/images/feature-2.jpg',
  },
  {
    id: 3,
    title: 'SEO Optimized',
    description: 'Built-in SEO tools help you rank higher and reach more customers.',
    image: '/images/feature-3.jpg',
  },
]

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Everything you need to succeed</h2>
        <p className={styles.sectionSubtitle}>
          Powerful features designed for modern marketing teams
        </p>
        <div className={styles.grid}>
          {features.map((feature) => (
            <div key={feature.id} className={styles.card}>
              <div className={styles.imageContainer}>
                {/* PROBLEM: Images without width/height cause CLS */}
                {/* Issue #2: Same CLS issue as Hero */}
                <img
                  src={feature.image}
                  alt={feature.title}
                  className={styles.featureImage}
                />
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
