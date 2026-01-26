import { createContext, useContext, useState, type ReactNode } from 'react'

// PROBLEM: This context holds ALL page state, including form state
// This causes the entire page to re-render on every form input change
// Performance Issue #1: Form state should be local or in a separate context

interface FormData {
  name: string
  email: string
  message: string
}

interface PageContextType {
  // Form state - PROBLEM: Should not be in page-level context
  formData: FormData
  setFormData: (data: FormData) => void
  updateFormField: (field: keyof FormData, value: string) => void

  // Other page state
  isMenuOpen: boolean
  setIsMenuOpen: (isOpen: boolean) => void
}

const PageContext = createContext<PageContextType | undefined>(undefined)

export function PageProvider({ children }: { children: ReactNode }) {
  // PROBLEM: Form state at the top level causes all consumers to re-render
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const updateFormField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <PageContext.Provider
      value={{
        formData,
        setFormData,
        updateFormField,
        isMenuOpen,
        setIsMenuOpen,
      }}
    >
      {children}
    </PageContext.Provider>
  )
}

export function usePageContext() {
  const context = useContext(PageContext)
  if (context === undefined) {
    throw new Error('usePageContext must be used within a PageProvider')
  }
  return context
}
