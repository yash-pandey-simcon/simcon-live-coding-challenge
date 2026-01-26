/**
 * Form validation utilities
 * Provides reusable validation functions for form fields
 */

export interface ValidationResult {
  isValid: boolean
  error?: string
}

/**
 * Validates an email address
 */
export function validateEmail(email: string): ValidationResult {
  const trimmedEmail = email.trim()

  if (!trimmedEmail) {
    return { isValid: false, error: 'Email is required' }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(trimmedEmail)) {
    return { isValid: false, error: 'Please enter a valid email address' }
  }

  return { isValid: true }
}

/**
 * Validates a required text field
 */
export function validateRequired(value: string, fieldName: string = 'This field'): ValidationResult {
  const trimmedValue = value.trim()

  if (!trimmedValue) {
    return { isValid: false, error: `${fieldName} is required` }
  }

  return { isValid: true }
}

/**
 * Validates minimum length for a text field
 */
export function validateMinLength(
  value: string,
  minLength: number,
  fieldName: string = 'This field'
): ValidationResult {
  const trimmedValue = value.trim()

  if (trimmedValue.length < minLength) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${minLength} characters`,
    }
  }

  return { isValid: true }
}

/**
 * Validates maximum length for a text field
 */
export function validateMaxLength(
  value: string,
  maxLength: number,
  fieldName: string = 'This field'
): ValidationResult {
  if (value.length > maxLength) {
    return {
      isValid: false,
      error: `${fieldName} must be no more than ${maxLength} characters`,
    }
  }

  return { isValid: true }
}

/**
 * Validates a complete form with multiple fields
 */
export function validateForm(formData: Record<string, string>): Record<string, string> {
  const errors: Record<string, string> = {}

  // Name validation
  if (formData.name !== undefined) {
    const nameResult = validateRequired(formData.name, 'Name')
    if (!nameResult.isValid && nameResult.error) {
      errors.name = nameResult.error
    }
  }

  // Email validation
  if (formData.email !== undefined) {
    const emailResult = validateEmail(formData.email)
    if (!emailResult.isValid && emailResult.error) {
      errors.email = emailResult.error
    }
  }

  // Message validation
  if (formData.message !== undefined) {
    const messageRequiredResult = validateRequired(formData.message, 'Message')
    if (!messageRequiredResult.isValid && messageRequiredResult.error) {
      errors.message = messageRequiredResult.error
    } else {
      const messageMinLengthResult = validateMinLength(formData.message, 10, 'Message')
      if (!messageMinLengthResult.isValid && messageMinLengthResult.error) {
        errors.message = messageMinLengthResult.error
      }
    }
  }

  return errors
}
