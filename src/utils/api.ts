/**
 * Mock API utilities for form submission and data fetching
 * Simulates network requests with realistic delays
 */

export interface FormSubmissionData {
  name: string
  email: string
  message: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Simulates submitting a contact form
 * Returns a promise that resolves after a delay
 */
export async function submitContactForm(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _formData: FormSubmissionData
): Promise<ApiResponse<{ id: string; timestamp: string }>> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Simulate occasional errors (10% of the time)
  if (Math.random() < 0.1) {
    return {
      success: false,
      error: 'Something went wrong. Please try again.',
    }
  }

  // Success response
  return {
    success: true,
    data: {
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
    },
  }
}

/**
 * Simulates fetching page content data
 */
export async function fetchPageContent(): Promise<ApiResponse<unknown>> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  try {
    const response = await fetch('/src/data/pageContent.json')
    const data = await response.json()

    return {
      success: true,
      data,
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return {
      success: false,
      error: 'Failed to load page content',
    }
  }
}

/**
 * Simulates checking email availability
 */
export async function checkEmailAvailability(email: string): Promise<ApiResponse<boolean>> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  // Simulate some emails being taken
  const takenEmails = ['test@example.com', 'demo@simcon.com']
  const isTaken = takenEmails.includes(email.toLowerCase())

  return {
    success: true,
    data: !isTaken,
  }
}

/**
 * Testimonial type for the Testimonials section
 */
export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  likes?: number
}

// Mock testimonials data
const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    company: 'TechCorp',
    content:
      'SIMCON transformed how we manage our website. We can now launch campaigns in hours, not weeks.',
    likes: 24,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Content Manager',
    company: 'StartupXYZ',
    content:
      "The best CMS we've ever used. Intuitive, fast, and our developers love the API.",
    likes: 18,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'VP of Marketing',
    company: 'GrowthCo',
    content:
      'Finally, a CMS that marketing teams can actually use without bothering developers.',
    likes: 31,
  },
]

/**
 * Simulates fetching testimonials from an API
 * When VITE_ENABLE_MALFORMED_DATA=true, returns one testimonial with null name
 * This is used to test Error Boundary (M2 task)
 */
export async function fetchTestimonials(): Promise<ApiResponse<Testimonial[]>> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  let data = [...testimonialData]

  // When env var is set, corrupt one testimonial to test error handling
  // This simulates receiving malformed data from a CMS API
  if (import.meta.env.VITE_ENABLE_MALFORMED_DATA === 'true') {
    data[2] = { ...data[2], name: null as unknown as string }
  }

  return {
    success: true,
    data,
  }
}

/**
 * Simulates liking a testimonial
 * Has a 30% failure rate to test error handling
 */
export async function likeTestimonial(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _id: string
): Promise<ApiResponse<{ likes: number }>> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Simulate occasional failures (30% of the time) to test rollback
  if (Math.random() < 0.3) {
    return {
      success: false,
      error: 'Failed to save like. Please try again.',
    }
  }

  // Success response with random like count
  return {
    success: true,
    data: {
      likes: Math.floor(Math.random() * 50) + 1,
    },
  }
}

/**
 * Resource type for the Resources section
 */
export interface Resource {
  id: string
  title: string
  description: string
  category: string
  image: string
  url: string
}

// Mock resources data
const allResources: Resource[] = [
  {
    id: '1',
    title: 'Getting Started Guide',
    description: 'Learn the basics of SIMCON in 10 minutes',
    category: 'docs',
    image: 'https://picsum.photos/seed/docs1/400/300',
    url: '#',
  },
  {
    id: '2',
    title: 'API Documentation',
    description: 'Full API reference for developers',
    category: 'docs',
    image: 'https://picsum.photos/seed/api1/400/300',
    url: '#',
  },
  {
    id: '3',
    title: 'Best Practices for Marketing Teams',
    description: 'Tips from experts on maximizing your CMS workflow',
    category: 'blog',
    image: 'https://picsum.photos/seed/blog1/400/300',
    url: '#',
  },
  {
    id: '4',
    title: 'Case Study: TechCorp',
    description: 'How TechCorp grew their content output by 10x',
    category: 'case-study',
    image: 'https://picsum.photos/seed/case1/400/300',
    url: '#',
  },
  {
    id: '5',
    title: 'Video Tutorial: Page Builder',
    description: 'Step-by-step walkthrough of the drag-and-drop editor',
    category: 'video',
    image: 'https://picsum.photos/seed/video1/400/300',
    url: '#',
  },
  {
    id: '6',
    title: 'Webinar: Content Strategy 2024',
    description: 'Live Q&A session with our content experts',
    category: 'video',
    image: 'https://picsum.photos/seed/webinar1/400/300',
    url: '#',
  },
]

/**
 * Simulates fetching resources with optional search/filter
 * Used to demonstrate debouncing and race condition issues
 */
export async function fetchResources(options?: {
  search?: string
  category?: string
}): Promise<ApiResponse<Resource[]>> {
  // Simulate network delay (variable to demonstrate race conditions)
  const delay = 500 + Math.random() * 500
  await new Promise((resolve) => setTimeout(resolve, delay))

  let results = [...allResources]

  // Filter by search term
  if (options?.search) {
    const term = options.search.toLowerCase()
    results = results.filter(
      (r) =>
        r.title.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term)
    )
  }

  // Filter by category
  if (options?.category) {
    results = results.filter((r) => r.category === options.category)
  }

  // Simulate occasional errors (10% of the time)
  if (Math.random() < 0.1) {
    return {
      success: false,
      error: 'Failed to load resources. Please try again.',
    }
  }

  return {
    success: true,
    data: results,
  }
}
