import { useState, useEffect } from 'react'
import styles from './Testimonials.module.css'
import { usePageContext } from '../../context/PageContext'
import { likeTestimonial, fetchTestimonials } from '../../utils/api'
import type { Testimonial } from '../../utils/api'

export default function Testimonials() {
  const { formData } = usePageContext()
  void formData // Suppress unused warning - the re-render still happens!

  // State for testimonials fetched from API
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  // State for likes
  const [likes, setLikes] = useState<Record<number, number>>({})
  const [loadingLike, setLoadingLike] = useState<number | null>(null)

  // Fetch testimonials on mount
  useEffect(() => {
    fetchTestimonials().then((result) => {
      if (result.success && result.data) {
        setTestimonials(result.data)
        // Initialize likes from fetched data
        setLikes(
          Object.fromEntries(result.data.map((t) => [t.id, t.likes || 0]))
        )
      }
      setLoading(false)
    })
  }, [])

  const handleLike = async (id: number) => {
    setLoadingLike(id)

    const result = await likeTestimonial(String(id))

    if (result.success) {
      setLikes((prev) => ({
        ...prev,
        [id]: (prev[id] || 0) + 1,
      }))
    } else {
      alert(result.error)
    }

    setLoadingLike(null)
  }

  if (loading) {
    return (
      <section id="testimonials" className={styles.testimonials}>
        <div className={styles.container}>
          <p>Loading testimonials...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          Trusted by marketing teams worldwide
        </h2>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <p className={styles.content}>"{testimonial.content}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  {testimonial.name.charAt(0).toUpperCase()}
                </div>
                <div className={styles.authorInfo}>
                  <p className={styles.name}>{testimonial.name}</p>
                  <p className={styles.role}>
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
              <button
                className={styles.likeButton}
                onClick={() => handleLike(testimonial.id)}
                disabled={loadingLike === testimonial.id}
              >
                {loadingLike === testimonial.id ? (
                  'Liking...'
                ) : (
                  <>
                    <span className={styles.likeIcon}>
                      {likes[testimonial.id] > 0 ? '❤️' : '🤍'}
                    </span>
                    <span>{likes[testimonial.id] || 0}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
