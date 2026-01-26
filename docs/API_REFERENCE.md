# API Reference

This document describes the available utilities, data structures, and patterns in the codebase.

---

## Data Structures

### pageContent.json Structure

Located at `src/data/pageContent.json`

```typescript
{
  "site": {
    "name": string,
    "tagline": string
  },
  "sections": Array<Section>
}
```

### Section Object

```typescript
{
  "id": string,              // Unique identifier
  "type": string,            // Component type: "hero", "features", "testimonials", etc.
  "order": number,           // Display order (1-based)
  "enabled": boolean,        // Whether section should be shown
  "content": object          // Section-specific content (varies by type)
}
```

### Section Types

**hero**
```typescript
{
  "title": string,
  "subtitle": string,
  "primaryCta": { "text": string, "href": string },
  "secondaryCta": { "text": string, "href": string },
  "image": string,
  "imageAlt": string
}
```

**features**
```typescript
{
  "title": string,
  "subtitle": string,
  "features": Array<{
    "id": string,
    "title": string,
    "description": string,
    "image": string
  }>
}
```

**testimonials**
```typescript
{
  "title": string,
  "testimonials": Array<{
    "id": string,
    "name": string,
    "role": string,
    "company": string,
    "content": string
  }>
}
```

**pricing**
```typescript
{
  "title": string,
  "subtitle": string,
  "plans": Array<{
    "id": string,
    "name": string,
    "price": string,
    "period": string,
    "popular"?: boolean,
    "features": string[]
  }>
}
```

**contact**
```typescript
{
  "title": string,
  "subtitle": string,
  "fields": Array<{
    "id": string,
    "type": "text" | "email" | "textarea",
    "label": string,
    "placeholder": string,
    "required": boolean
  }>
}
```

---

## Utility Functions

### Form Validation (`src/utils/formValidation.ts`)

#### `validateEmail(email: string): ValidationResult`
Validates an email address format.

```typescript
const result = validateEmail('user@example.com')
if (!result.isValid) {
  console.error(result.error)
}
```

#### `validateRequired(value: string, fieldName?: string): ValidationResult`
Checks if a field has a value.

```typescript
const result = validateRequired(formData.name, 'Name')
```

#### `validateMinLength(value: string, minLength: number, fieldName?: string): ValidationResult`
Ensures minimum character count.

```typescript
const result = validateMinLength(message, 10, 'Message')
```

#### `validateMaxLength(value: string, maxLength: number, fieldName?: string): ValidationResult`
Ensures maximum character count.

#### `validateForm(formData: Record<string, string>): Record<string, string>`
Validates an entire form object, returns errors keyed by field name.

```typescript
const errors = validateForm({ name: '', email: 'invalid', message: 'Hi' })
// Returns: { name: 'Name is required', email: 'Please enter a valid email', ... }
```

---

### API Functions (`src/utils/api.ts`)

#### `submitContactForm(formData: FormSubmissionData): Promise<ApiResponse>`
Simulates form submission with a 1.5s delay.

```typescript
const response = await submitContactForm({ name, email, message })
if (response.success) {
  console.log('Form submitted:', response.data)
} else {
  console.error('Error:', response.error)
}
```

#### `fetchPageContent(): Promise<ApiResponse>`
Fetches page content configuration (currently reads from static JSON).

#### `checkEmailAvailability(email: string): Promise<ApiResponse<boolean>>`
Checks if an email is available (mock implementation).

---

## Context API

### PageContext (`src/context/PageContext.tsx`)

Provides global page state.

**Available via `usePageContext()` hook:**

```typescript
const {
  formData,           // { name, email, message }
  setFormData,        // (data: FormData) => void
  updateFormField,    // (field: keyof FormData, value: string) => void
  isMenuOpen,         // boolean
  setIsMenuOpen       // (isOpen: boolean) => void
} = usePageContext()
```

**Usage:**
```typescript
import { usePageContext } from '../context/PageContext'

function MyComponent() {
  const { formData, updateFormField } = usePageContext()

  return (
    <input
      value={formData.name}
      onChange={(e) => updateFormField('name', e.target.value)}
    />
  )
}
```

---

## Component Patterns

### CSS Modules

All components use CSS Modules for scoped styling.

**Component structure:**
```
components/
  MyComponent/
    MyComponent.tsx
    MyComponent.module.css
```

**Usage:**
```typescript
import styles from './MyComponent.module.css'

export default function MyComponent() {
  return <div className={styles.container}>Content</div>
}
```

---

## Common Patterns for Fixes

### Component Registry Pattern (for Content Architecture)

Map section types to components:

```typescript
const SECTION_COMPONENTS = {
  hero: Hero,
  features: Features,
  testimonials: Testimonials,
  // ...
}

// Then render dynamically:
{sections.map((section) => {
  const Component = SECTION_COMPONENTS[section.type]
  return <Component key={section.id} {...section.content} />
})}
```

### Image CLS Fix Patterns

**Option 1: Explicit dimensions**
```tsx
<img src="/image.jpg" width={800} height={600} alt="Description" />
```

**Option 2: aspect-ratio CSS**
```css
.image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

**Option 3: Padding-top hack**
```css
.imageContainer {
  position: relative;
  padding-top: 56.25%; /* 16:9 aspect ratio */
}

.image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

### Form Accessibility Pattern

```tsx
<div>
  <label htmlFor="email-input">
    Email
  </label>
  <input
    id="email-input"
    type="email"
    value={email}
    onChange={handleChange}
    aria-required="true"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? "email-error" : undefined}
  />
  {errors.email && (
    <span id="email-error" role="alert">
      {errors.email}
    </span>
  )}
</div>
```

---

## TypeScript Types

### Interfaces Available

```typescript
// From PageContext
interface FormData {
  name: string
  email: string
  message: string
}

// From formValidation
interface ValidationResult {
  isValid: boolean
  error?: string
}

// From api
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

interface FormSubmissionData {
  name: string
  email: string
  message: string
}
```

---

## Performance Debugging Tips

### React DevTools Profiler

1. Open React DevTools
2. Go to Profiler tab
3. Click record (blue circle)
4. Interact with the app
5. Stop recording
6. Analyze which components re-rendered and why

### Common Performance Issues

- **Props changing unnecessarily:** Use React.memo or useMemo
- **Context value changing:** Memoize context value
- **State in wrong place:** Move state closer to where it's used
- **Expensive calculations:** Use useMemo
- **Event handlers recreated:** Use useCallback

---

## File Structure Quick Reference

```
src/
├── components/          # All UI components
│   ├── Header/
│   ├── Hero/
│   ├── Features/
│   ├── Testimonials/
│   ├── Pricing/
│   ├── ContactForm/
│   └── Footer/
├── context/             # React Context providers
│   └── PageContext.tsx
├── data/                # Static JSON data
│   └── pageContent.json
├── utils/               # Utility functions
│   ├── formValidation.ts
│   └── api.ts
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

---

## Need More Help?

- Check HINTS.md for issue-specific hints
- Use console.log debugging liberally
- Ask your interviewer for clarification
- Review React documentation: https://react.dev
