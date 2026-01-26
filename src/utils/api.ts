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
