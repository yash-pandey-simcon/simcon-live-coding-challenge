import { createContext, useContext, useState, type ReactNode } from 'react'
import { processFormData } from '../utils/formProcessing'

interface FormData {
  name: string
  email: string
  message: string
}

// User context for conditional section rendering (D2)
// This simulates user data that would come from auth/session in a real app
interface UserContext {
  userType: 'free' | 'premium' | 'enterprise'
  region: 'US' | 'EU' | 'APAC'
  isLoggedIn: boolean
}

interface PageContextType {
  formData: FormData
  setFormData: (data: FormData) => void
  updateFormField: (field: keyof FormData, value: string) => void

  // Other page state
  isMenuOpen: boolean
  setIsMenuOpen: (isOpen: boolean) => void

  // User context for conditional rendering
  // Use this with pageContent.json showWhen conditions
  userContext: UserContext
}

const PageContext = createContext<PageContextType | undefined>(undefined)

export function PageProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // User context - simulates auth/session data for conditional rendering
  // Candidates can use this with pageContent.json showWhen conditions
  const userContext: UserContext = {
    userType: 'free',
    region: 'US',
    isLoggedIn: false,
  }

  const processedFormData = processFormData(formData)

  const updateFormField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <PageContext.Provider
      value={{
        formData: processedFormData,
        setFormData,
        updateFormField,
        isMenuOpen,
        setIsMenuOpen,
        userContext,
      }}
    >
      {children}
    </PageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePageContext() {
  const context = useContext(PageContext)
  if (context === undefined) {
    throw new Error('usePageContext must be used within a PageProvider')
  }
  return context
}
