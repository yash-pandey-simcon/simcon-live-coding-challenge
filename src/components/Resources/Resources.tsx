import { useState, useEffect } from 'react'
import { fetchResources } from '../../utils/api'
import type { Resource } from '../../utils/api'
import styles from './Resources.module.css'

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState<string>('')

  useEffect(() => {
    console.log('Fetching resources for:', searchTerm, category)

    setLoading(true)
    setError(null)

    fetchResources({ search: searchTerm, category: category || undefined })
      .then((result) => {
        if (result.success && result.data) {
          setResources(result.data)
        } else {
          setError(result.error || 'Unknown error')
        }
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to fetch resources')
        setLoading(false)
      })
  }, [searchTerm, category])

  return (
    <section id="resources" className={styles.resources}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Resources</h2>
        <p className={styles.sectionSubtitle}>
          Helpful guides, tutorials, and documentation
        </p>

        <div className={styles.filters}>
          <input
            type="search"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={styles.categorySelect}
          >
            <option value="">All Categories</option>
            <option value="docs">Documentation</option>
            <option value="blog">Blog</option>
            <option value="case-study">Case Studies</option>
            <option value="video">Videos</option>
          </select>
        </div>

        {loading && (
          <div className={styles.loading}>Loading resources...</div>
        )}

        {error && <div className={styles.error}>{error}</div>}

        {!loading && !error && resources.length === 0 && (
          <div className={styles.empty}>No resources found</div>
        )}

        <div className={styles.grid}>
          {resources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              className={styles.card}
            >
              <div className={styles.imageContainer}>
                <img
                  src={resource.image}
                  alt=""
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{resource.category}</span>
                <h3 className={styles.title}>{resource.title}</h3>
                <p className={styles.description}>{resource.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
