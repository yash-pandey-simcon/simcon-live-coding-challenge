# Hints for Common Issues

This file contains tiered hints for each issue. Try to solve problems on your own first, but don't hesitate to use hints if you're stuck. Hints progress from subtle guidance to more specific direction.

---

## Issue #1: Performance - Form Input Lag

### Tier 1: Observational Question
- What behavior are you trying to change?
- Which components re-render when you type in the form?
- What data is being updated on each keystroke?

### Tier 2: Diagnostic Tool
- Have you tried React DevTools Profiler?
- Record a session while typing in the form
- Look at which components re-render and why

### Tier 3: Architectural Hint
- Does the entire page need to know about form state?
- Where is form state currently stored?
- What's the relationship between PageContext and the ContactForm?

### Tier 4: Specific Guidance
- Form state is currently in PageContext, which causes all consumers to re-render
- Solution options:
  1. Move form state to local component state
  2. Create a separate FormContext
  3. Use useReducer with local state
- The simplest fix: keep form state in ContactForm component only

---

## Issue #2: Cumulative Layout Shift (CLS)

### Tier 1: Observational Question
- When do you see the content "jump"?
- Which elements are causing the shift?
- What happens when images load?

### Tier 2: Diagnostic Tool
- Try throttling your network in DevTools (Fast 3G)
- Watch the page load carefully
- Inspect the img elements - what attributes are present/missing?

### Tier 3: Architectural Hint
- Images without dimensions cause the browser to reflow the layout when they load
- The browser needs to know how much space to reserve
- Look at the Hero and Features component image elements

### Tier 4: Specific Guidance
- Images are missing width/height attributes
- Solutions (pick one):
  1. Add `width` and `height` attributes to `<img>` tags
  2. Use `aspect-ratio` CSS property on the image
  3. Use the padding-top percentage trick for responsive aspect ratios
- Example: `<img src="..." alt="..." width={1920} height={1080} />`
- Or CSS: `.heroImage { width: 100%; aspect-ratio: 16 / 9; }`

---

## Issue #3: Content Architecture

### Tier 1: Observational Question
- How does App.tsx determine which sections to render?
- Where is the section data stored?
- How would an editor change the section order without code?

### Tier 2: Diagnostic Tool
- Look at `App.tsx` - how are components rendered?
- Look at `pageContent.json` - what data is available?
- Notice the `order` field in each section?

### Tier 3: Architectural Hint
- Components are hardcoded in App.tsx
- pageContent.json has section order data but it's not being used
- You need to map section types (strings) to React components
- Pattern: Component Registry or Component Mapping

### Tier 4: Specific Guidance
Create a mapping object:
```typescript
const SECTION_COMPONENTS = {
  header: Header,
  hero: Hero,
  features: Features,
  // etc.
}
```

Then in App.tsx:
1. Import/load pageContent.json
2. Sort sections by order
3. Filter enabled sections
4. Map over sections and render dynamically:
```typescript
{sections.map((section) => {
  const Component = SECTION_COMPONENTS[section.type]
  if (!Component) return null
  return <Component key={section.id} {...section.content} />
})}
```

---

## Issue #4: Accessibility

### Tier 1: Observational Question
- Try navigating the form with only your keyboard (Tab key)
- Can you tell which field is focused?
- Try using a screen reader - what does it announce?
- Are labels properly connected to inputs?

### Tier 2: Diagnostic Tool
- Inspect the form elements in DevTools
- Check if inputs have associated labels
- Look for `htmlFor` on labels and `id` on inputs
- Do they match?

### Tier 3: Architectural Hint
- Labels need `htmlFor` attribute that matches input `id`
- Each form field needs a unique ID
- Consider adding ARIA attributes for better screen reader support
- Button should have explicit `type="submit"`

### Tier 4: Specific Guidance
For each input:
```tsx
<label htmlFor="name-input">Name</label>
<input
  id="name-input"
  type="text"
  value={formData.name}
  onChange={handleChange}
  aria-required="true"
  aria-invalid={!!errors.name}
/>
{errors.name && (
  <span id="name-error" role="alert">
    {errors.name}
  </span>
)}
```

Also add to input if there's an error:
```tsx
aria-describedby={errors.name ? "name-error" : undefined}
```

---

## Feature: Conditional Section Rendering

### Tier 1: Design Question
- How would you represent conditions in JSON?
- Where would condition evaluation logic live?
- What are valid true/false conditions?

### Tier 2: Implementation Hint
- Add a `showWhen` field to section config
- Check the condition before rendering
- Start simple: `showWhen: { featureFlag: "premium" }`

### Tier 3: Specific Guidance
```typescript
// In section config
{
  "type": "pricing",
  "showWhen": { "userType": "free" }  // only show for free users
}

// In component
const shouldShow = (section) => {
  if (!section.showWhen) return true
  // Evaluate condition - you can simulate with constants for demo
  const context = { userType: "free" } // hardcoded for demo
  return Object.entries(section.showWhen).every(
    ([key, value]) => context[key] === value
  )
}
```

---

## Feature: Dynamic Stats Section

### Tier 1: Design Question
- What props does a Stats component need?
- How do you map JSON data to component props?
- Where does this fit in the component registry?

### Tier 2: Implementation Hint
```typescript
// Add to pageContent.json
{
  "type": "stats",
  "content": {
    "stats": [
      { "value": "10k+", "label": "Happy Customers" },
      { "value": "99.9%", "label": "Uptime" },
      { "value": "24/7", "label": "Support" }
    ]
  }
}
```

Create `Stats.tsx` component that accepts stats array prop

### Tier 3: Specific Guidance
```typescript
// components/Stats/Stats.tsx
interface Stat {
  value: string
  label: string
}

export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section className={styles.stats}>
      <div className={styles.grid}>
        {stats.map((stat, index) => (
          <div key={index} className={styles.stat}>
            <div className={styles.value}>{stat.value}</div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

Then add to component registry in App.tsx

---

## Feature: Dynamic Form Builder

### Tier 1: Design Question
- How do you render different input types dynamically?
- How does validation work with dynamic fields?
- Where is the form schema stored?

### Tier 2: Implementation Hint
- Field config already exists in pageContent.json under contact section
- Read `fields` array from config
- Map over fields to render inputs
- Use a switch/if statement for different input types

### Tier 3: Specific Guidance
```typescript
const renderField = (field) => {
  switch (field.type) {
    case 'text':
    case 'email':
      return (
        <input
          key={field.id}
          id={field.id}
          type={field.type}
          placeholder={field.placeholder}
          required={field.required}
        />
      )
    case 'textarea':
      return (
        <textarea
          key={field.id}
          id={field.id}
          placeholder={field.placeholder}
          required={field.required}
        />
      )
    default:
      return null
  }
}

return (
  <form>
    {fields.map(field => (
      <div key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        {renderField(field)}
      </div>
    ))}
  </form>
)
```

---

## General Debugging Tips

### When Stuck
1. Read error messages carefully
2. console.log the data you're working with
3. Check types (TypeScript errors are helpful)
4. Simplify - test one small change at a time
5. Ask your interviewer for a hint!

### Common Mistakes
- Forgetting to import components
- Typos in property names
- Not handling null/undefined data
- Forgetting keys in lists
- Not testing changes before moving on

### Red Flags to Avoid
- Making random changes hoping something works
- Not understanding why a fix works
- Skipping testing
- Over-complicating simple problems

---

## Additional Resources

- React Docs: https://react.dev
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- Web.dev CLS Guide: https://web.dev/cls/
- MDN ARIA: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA

Remember: It's completely fine to ask for hints. We're evaluating how you work through problems, not expecting you to know everything instantly.
