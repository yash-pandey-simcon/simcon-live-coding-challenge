import { useState } from 'react'
import { usePageContext } from '../../context/PageContext'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  // PROBLEM #1: Using PageContext for form state causes entire page to re-render
  // Performance Issue: Form state should be local to this component
  const { formData, updateFormField } = usePageContext()

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    // Simple validation
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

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
        <p className={styles.sectionSubtitle}>
          Have questions? We'd love to hear from you.
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          {/* PROBLEM #2: Accessibility - Labels not properly associated with inputs */}
          {/* Issue #4: Missing htmlFor/id associations, placeholder-only labels */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Name</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => updateFormField('name', e.target.value)}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <input
              type="email"
              className={styles.input}
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => updateFormField('email', e.target.value)}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Message</label>
            <textarea
              className={styles.textarea}
              placeholder="Tell us about your project..."
              rows={5}
              value={formData.message}
              onChange={(e) => updateFormField('message', e.target.value)}
            />
            {errors.message && <span className={styles.error}>{errors.message}</span>}
          </div>

          {/* PROBLEM #3: Button should have explicit type="submit" */}
          <button
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}
