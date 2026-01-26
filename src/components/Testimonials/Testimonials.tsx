import styles from './Testimonials.module.css'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    company: 'TechCorp',
    content: 'SIMCON transformed how we manage our website. We can now launch campaigns in hours, not weeks.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Content Manager',
    company: 'StartupXYZ',
    content: 'The best CMS we\'ve ever used. Intuitive, fast, and our developers love the API.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Trusted by marketing teams worldwide</h2>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <p className={styles.content}>"{testimonial.content}"</p>
              <div className={styles.author}>
                <p className={styles.name}>{testimonial.name}</p>
                <p className={styles.role}>{testimonial.role} at {testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
