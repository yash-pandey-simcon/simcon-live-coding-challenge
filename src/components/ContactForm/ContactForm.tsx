import { useState } from 'react'

import styles from './ContactForm.module.css'
import { processFormData } from '../../utils/formProcessing'

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const [userDate, setUserDate] = useState({
    name: '',
    email: '',
    message: '',
  })

  console.log('user', userDate)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    // Simple validation
    const newErrors: Record<string, string> = {}
    if (!userDate.name.trim()) newErrors.name = 'Name is required'
    if (!userDate.email.trim()) newErrors.email = 'Email is required'
    if (!userDate.message.trim()) newErrors.message = 'Message is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsSubmitting(false)
      return
    }

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
    }, 1000)

    try {
      const date = await processFormData(userDate)
      if (date) {
        console.log('Processed form data:', date)
      } else {
        throw new Error('No data to process')
      }
    } catch (error) {
      setSubmitStatus('error')
      console.error(error)
    }
  }

  if (submitStatus === 'success') {
    return (
      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.successMessage}>
            <h3>Thank you for your message!</h3>
            <p>We'll get back to you soon.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Get in touch</h2>
        <p className={styles.sectionSubtitle}>Have questions? We'd love to hear from you.</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Name</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Your name"
              value={userDate.name}
              onChange={(e) => setUserDate({ ...userDate, name: e.target.value })}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <input
              type="email"
              className={styles.input}
              placeholder="your.email@example.com"
              value={userDate.email}
              onChange={(e) => setUserDate({ ...userDate, email: e.target.value })}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Message</label>
            <textarea
              className={styles.textarea}
              placeholder="Tell us about your project..."
              rows={5}
              value={userDate.message}
              onChange={(e) => setUserDate({ ...userDate, message: e.target.value })}
            />
            {errors.message && <span className={styles.error}>{errors.message}</span>}
          </div>

          <button className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}
