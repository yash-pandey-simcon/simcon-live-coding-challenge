# Interviewer Solutions Manual

**Purpose:** Comprehensive guide for any developer to conduct this interview, even without prior experience with this codebase.

---

## Quick Reference Table

| ID | Issue | Difficulty | Category | Primary File |
|----|-------|------------|----------|--------------|
| A1 | Form input lag | MEDIUM | Performance | [ContactForm.tsx:6-8](../src/components/ContactForm/ContactForm.tsx#L6-L8) |
| B1 | Distorted images | EASY | Visual | [Hero.module.css:91-99](../src/components/Hero/Hero.module.css#L91-L99), [Features.module.css:50-55](../src/components/Features/Features.module.css#L50-L55) |
| B2 | Section spacing | EASY | Visual | [Testimonials.module.css:2-3](../src/components/Testimonials/Testimonials.module.css#L2-L3) |
| B3 | Pricing card click selection | MEDIUM | React/State | [Pricing.tsx:53-67](../src/components/Pricing/Pricing.tsx#L53-L67) |
| B4 | Mobile grid cramped | MEDIUM | Visual | [Features.module.css:85-91](../src/components/Features/Features.module.css#L85-L91) |
| B5 | Mobile menu broken | MEDIUM | React/Integration | [Header.tsx](../src/components/Header/Header.tsx), [MobileMenu.tsx](../src/components/Header/MobileMenu.tsx) |
| C1 | Labels not associated | EASY | Accessibility | [ContactForm.tsx:62-95](../src/components/ContactForm/ContactForm.tsx#L62-L95) |
| C2 | No focus states | EASY | Accessibility | [Hero.module.css:59-85](../src/components/Hero/Hero.module.css#L59-L85) |
| C3 | Low contrast text | EASY | Accessibility | [Hero.module.css:31-32](../src/components/Hero/Hero.module.css#L31-L32) |
| D1 | Hardcoded sections | MEDIUM | Architecture | [App.tsx](../src/App.tsx) |
| D2 | Conditional rendering | HARD | Architecture | [App.tsx](../src/App.tsx), [PageContext.tsx](../src/context/PageContext.tsx) |
| D3 | Schema-driven form | HARD | Architecture | [ContactForm.tsx](../src/components/ContactForm/ContactForm.tsx) |
| E1 | Missing key prop | EASY | Code Quality | [Features.tsx:40-41](../src/components/Features/Features.tsx#L40-L41) |
| M1 | Debounced search | MEDIUM | Performance | [Resources.tsx:16-37](../src/components/Resources/Resources.tsx#L16-L37) |
| M2 | Error boundary (optional) | MEDIUM | Error Handling | [Testimonials.tsx:16-17](../src/components/Testimonials/Testimonials.tsx#L16-L17) |
| M3 | Race condition fix | MEDIUM | Async Patterns | [Resources.tsx:16-37](../src/components/Resources/Resources.tsx#L16-L37) |
| H1 | Optimistic UI | HARD | UX Patterns | [Testimonials.tsx:60-76](../src/components/Testimonials/Testimonials.tsx#L60-L76) |
| H2 | Recursive content | HARD | CMS Architecture | [ContentBlocks.tsx:13-77](../src/components/ContentBlocks/ContentBlocks.tsx#L13-L77) |

---

## Scoring Guide (Use for All Issues)

| Score | Label | Criteria |
|-------|-------|----------|
| 4 | Exceeds | Identifies issue quickly, explains root cause, implements clean solution, discusses alternatives, verifies fix |
| 3 | Meets | Identifies issue, implements working solution, can explain why it works, tests the fix |
| 2 | Below | Needs significant hints, solution works but messy, limited understanding |
| 1 | Poor | Can't identify issue even with hints, random changes, can't explain code |

---

# PERFORMANCE ISSUES

---

## A1. Form Input Lag

### Quick Reference

| | |
|---|---|
| **Category** | Performance |
| **Difficulty** | MEDIUM (10-15 min) |
| **Files** | [ContactForm.tsx:6-8](../src/components/ContactForm/ContactForm.tsx#L6-L8) |
| | [PageContext.tsx:15-28](../src/context/PageContext.tsx#L15-L28) |
| | [formProcessing.ts:6-11](../src/utils/formProcessing.ts#L6-L11) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Typing in the contact form feels sluggish/laggy
- Noticeable delay between keystrokes and characters appearing
- Page might flicker or feel unresponsive while typing

**Tools to Use:**
- **React DevTools Profiler:** Record while typing -> Shows Hero, Features, Pricing, Testimonials ALL re-rendering on every keystroke
- **Performance tab:** Shows ~300ms scripting time on each input event
- **console.log debugging:** Adding `console.log('Hero rendered')` to each component shows they all fire on each keystroke

**Nudges (Vague -> Specific):**
1. "The page feels slow somewhere" (very vague)
2. "Try typing in the contact form. Notice anything?" (points to area)
3. "Why might typing be so slow? What's happening on each keystroke?" (prompts investigation)
4. "Try the React DevTools Profiler while typing" (tool guidance)
5. "Where is the form state stored? What happens when context updates?" (direct hint)

### Root Cause

**The Problem:**
Form state is stored in `PageContext`, a page-level React Context. When the user types, `updateFormField` is called, which updates the context. Since context updates cause ALL consumers to re-render, Hero, Features, Pricing, and Testimonials all re-render on every keystroke - even though they don't use form data.

Additionally, `formProcessing.ts` has a 300ms blocking loop that runs on every form state change.

**Code Location:**
```tsx
// src/components/ContactForm/ContactForm.tsx:6-8
const { formData, updateFormField } = usePageContext() // <- Uses page-level context

// src/context/PageContext.tsx:15-28
// Form state is mixed with other page state, causing cascading re-renders

// src/utils/formProcessing.ts:6-11
while (performance.now() - start < 300) {
  // 300ms BLOCKING loop on every keystroke!
}
```

**Why This Happens:**
React Context triggers re-renders in ALL consuming components when any value changes. Since form state changes on every keystroke, and multiple unrelated components consume this context, the entire page re-renders constantly.

### Real-World Impact

- **User Experience:** Frustrating typing experience, users may abandon the form
- **Business Impact:** Lower form completion rates, lost leads/conversions
- **Industry Context:** Input latency >100ms is noticeable; >300ms feels broken. This is one of the most common performance anti-patterns in React applications.

### Solution

**Expected Fix:**
```tsx
// ContactForm.tsx - Use local state instead of context
// BEFORE (line 6-8):
const { formData, updateFormField } = usePageContext()

// AFTER:
import { useState } from 'react'

const [formData, setFormData] = useState({ name: '', email: '', message: '' })

const handleChange = (field: keyof typeof formData, value: string) => {
  setFormData(prev => ({ ...prev, [field]: value }))
}

// Then update onChange handlers to use handleChange instead of updateFormField
```

**Step-by-Step:**
1. Open [ContactForm.tsx](../src/components/ContactForm/ContactForm.tsx)
2. Add `useState` to the React import
3. Remove `formData` and `updateFormField` from the `usePageContext()` destructure
4. Add local state: `const [formData, setFormData] = useState({ name: '', email: '', message: '' })`
5. Create local handler: `const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))`
6. Update all `onChange` handlers from `updateFormField('name', e.target.value)` to `handleChange('name', e.target.value)`

### What to Observe

**Exceeds Expectations (Score 4):**
- Opens React DevTools Profiler before investigating
- Identifies context as the root cause (not just symptoms)
- Mentions the 300ms delay in formProcessing.ts as a secondary issue
- Discusses multiple solutions (local state, separate context, useReducer)
- Verifies fix with Profiler showing isolated re-renders

**Meets Expectations (Score 3):**
- Identifies the problem after some exploration
- Implements working solution with local state
- Can explain why context was causing the issue
- Tests that typing is now smooth

**Red Flags (Score 1-2):**
- Adds `React.memo` to Hero/Features/etc. without understanding root cause
- Tries random things like `useMemo` or `useCallback` without clear reasoning
- Can't explain why their fix works
- Doesn't verify the fix

### Common Mistakes

1. **Wrapping components in React.memo** - Doesn't solve the problem if they're still consuming context
2. **Using useCallback for updateFormField** - Doesn't help since the context value object still changes
3. **Not noticing the 300ms blocking loop** - The formProcessing.ts issue is a bonus find
4. **Only partially fixing** - Needs to remove context consumption AND add local state

### Alternative Solutions

1. **Create separate FormContext** - Isolates form state from page state (good for forms used by multiple components)
2. **Use useReducer** - Better for complex form state with many fields
3. **Use a form library** - react-hook-form, formik avoid re-render issues entirely

### References

- [React State Management](https://react.dev/learn/managing-state)
- [Before You Use Context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context)
- [React Profiler](https://react.dev/reference/react/Profiler)

---

# VISUAL/CSS ISSUES

---

## B1. Distorted Images (Fixed CSS Height)

### Quick Reference

| | |
|---|---|
| **Category** | Visual / CSS |
| **Difficulty** | EASY (5-8 min) |
| **Files** | [Hero.module.css:91-99](../src/components/Hero/Hero.module.css#L91-L99) |
| | [Features.module.css:50-55](../src/components/Features/Features.module.css#L50-L55) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Hero image looks visibly squished/distorted (very flat)
- Feature card images also look squished/distorted
- Multiple images affected - immediately noticeable on page load

**Nudges (Vague -> Specific):**
1. "Take a look at the page. Does anything look off visually?" (very vague)
2. "Look at the images. Do they look right to you?" (points to area)
3. "The images seem distorted. Why might that be?" (confirms issue)
4. "Check the CSS for the images - look at the height property" (direct hint)

### Root Cause

**The Problem:**
Multiple images have CSS with `width: 100%` combined with a fixed pixel `height`, forcing them into the wrong aspect ratio.

**Code Locations:**

**Hero Image (16:9 -> squished):**
```css
/* src/components/Hero/Hero.module.css:91-99 */
.heroImage {
  width: 100%;
  height: 150px;  /* <- PROBLEM: 16:9 image forced into flat rectangle */
}
```

**Feature Images (4:3 -> squished):**
```css
/* src/components/Features/Features.module.css:50-55 */
.featureImage {
  width: 100%;
  height: 120px;  /* <- PROBLEM: 4:3 images forced into flat rectangles */
}
```

**Why This Happens:**
When you set both `width: 100%` and a fixed pixel `height`, the browser stretches or compresses the image to fit those exact dimensions. Since the container width varies by viewport but height is fixed, the aspect ratio breaks.

### Real-World Impact

- **User Experience:** Distorted images look unprofessional and hurt brand perception
- **Business Impact:** Poor visual quality reduces trust and conversions
- **Industry Context:** This is a common CSS mistake - using fixed heights on responsive images

### Solution

**For Hero Image (16:9):**
```css
/* Hero.module.css */
.heroImage {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 1rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
}
```

**For Feature Images (4:3):**
```css
/* Features.module.css */
.featureImage {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}
```

**Alternative - Remove fixed height:**
```css
.heroImage, .featureImage {
  max-width: 100%;
  height: auto;  /* Let images maintain natural aspect ratio */
}
```

**Step-by-Step:**
1. Open [Hero.module.css](../src/components/Hero/Hero.module.css)
2. Find `.heroImage` - replace `height: 150px` with `aspect-ratio: 16/9` and add `object-fit: cover`
3. Open [Features.module.css](../src/components/Features/Features.module.css)
4. Find `.featureImage` - replace `height: 120px` with `aspect-ratio: 4/3` and add `object-fit: cover`
5. Verify all images no longer look distorted

### What to Observe

**Exceeds Expectations (Score 4):**
- Notices the distortion immediately without hints
- Knows `aspect-ratio` and `object-fit` CSS properties
- Explains why `object-fit: cover` vs `contain` matters
- Discusses responsive image best practices
- Mentions this pattern helps prevent CLS (Cumulative Layout Shift)

**Meets Expectations (Score 3):**
- Identifies the fixed height as the cause
- Implements one of the solutions correctly
- Can explain why the image was distorted
- Tests the fix visually

**Red Flags (Score 1-2):**
- Doesn't notice the distortion even when looking at the page
- Tries random CSS changes without understanding the cause
- Doesn't know what aspect ratio means

### Common Mistakes

1. **Just removing height** - Works but may cause CLS without aspect-ratio
2. **Using `object-fit` without `aspect-ratio`** - Won't work; object-fit needs explicit dimensions
3. **Adding `!important`** - Hack that doesn't address root cause

### Alternative Solutions

1. **Use `object-fit: contain`** - Shows entire image with letterboxing instead of cropping
2. **Use responsive images with srcset** - Different images for different screen sizes
3. **Use a container div with padding-bottom hack** - Older technique: `padding-bottom: 56.25%` for 16:9

### References

- [MDN: aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)
- [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
- [Smashing Magazine: Setting Height And Width On Images](https://www.smashingmagazine.com/2020/03/setting-height-width-images-important-again/)

---

## B2. Inconsistent Section Spacing

### Quick Reference

| | |
|---|---|
| **Category** | Visual / CSS |
| **Difficulty** | EASY (2-3 min) |
| **Files** | [Testimonials.module.css:2-3](../src/components/Testimonials/Testimonials.module.css#L2-L3) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Testimonials section is OBVIOUSLY cramped - everything is squished together
- The title "Trusted by marketing teams..." is jammed against the cards below (no margin)
- Cards touch each other with no gap between them
- The whole section looks unprofessionally tight compared to other sections

**Nudges (Vague -> Specific):**
1. "Scroll through the page slowly. Does everything look right?" (very vague)
2. "Look at the testimonials section. Does the spacing look correct?" (points to issue)
3. "Check the padding, margins, and grid gap in the CSS" (direct hint)

### Root Cause

**The Problem:**
Multiple spacing issues make this section obviously cramped:
1. Section has NO vertical padding (`padding: 0 2rem`) - content touches section edges
2. Section title has NO bottom margin (`margin: 0`) - title touches the cards
3. Grid has NO gap (`gap: 0`) - cards touch each other

**Code Location:**
```css
/* src/components/Testimonials/Testimonials.module.css */
.testimonials {
  padding: 0 2rem; /* <- ZERO vertical padding! */
  background: white;
}

.sectionTitle {
  margin: 0; /* <- NO margin - title touches cards! */
}

.grid {
  gap: 0; /* <- NO gap - cards touch each other! */
}
```

### Solution

```css
/* Testimonials.module.css */
.testimonials {
  padding: 80px 2rem; /* Add vertical padding to match other sections */
  background: white;
}

.sectionTitle {
  margin: 0 0 3rem 0; /* Add margin below title */
}

.grid {
  gap: 2rem; /* Add gap between cards */
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Notices the issue quickly through visual inspection
- Suggests using CSS variables for consistent spacing: `--section-padding: 80px 2rem;`
- Checks all sections for consistency proactively
- Discusses design systems and spacing scales

**Meets Expectations (Score 3):**
- Identifies the inconsistency after prompted
- Fixes the padding value
- Verifies fix visually

---

## B3. Pricing Card Click Selection Not Working

### Quick Reference

| | |
|---|---|
| **Category** | React / State Management |
| **Difficulty** | MEDIUM (5-10 min) |
| **Files** | [Pricing.tsx:53-67](../src/components/Pricing/Pricing.tsx#L53-L67) |
| | [Pricing.module.css:45-56](../src/components/Pricing/Pricing.module.css#L45-L56) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Click on different pricing cards - the highlight doesn't move
- The "Professional" card stays highlighted no matter which card you click
- Cards are clickable (cursor changes) but nothing visual happens

**Tools to Use:**
- React DevTools: Watch `selectedPlan` state change when clicking cards
- Console: Add `console.log(selectedPlan)` to see state updating
- Browser DevTools: Notice className doesn't change

**Nudges (Vague -> Specific):**
1. "Try clicking on different pricing cards. What do you expect to happen?" (vague)
2. "Is there any state tracking which card is selected?" (points to state)
3. "The state is updating correctly. Why isn't the styling changing?" (reveals issue)
4. "Look at the className - what's it using for the conditional?" (direct hint)

### Root Cause

**The Problem:**
The component has `selectedPlan` state that updates when cards are clicked, but the `className` uses `plan.popular` (a static boolean from the data) instead of checking `selectedPlan`. The state changes but the UI never reflects it.

**Code Location:**
```tsx
// src/components/Pricing/Pricing.tsx:53-67
const [selectedPlan, setSelectedPlan] = useState<string>('professional')
void selectedPlan // State updates but isn't used in className!

// In the map:
<div
  key={plan.id}
  className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
  // BUG: className uses plan.popular (static), not selectedPlan!
  onClick={() => setSelectedPlan(plan.id)}
>
```

**Why This Happens:**
- `plan.popular` is a boolean in the data that's always `true` for Professional
- `selectedPlan` state updates correctly on click
- But `className` never reads `selectedPlan` - it only checks `plan.popular`
- Classic disconnect between state and UI

### Real-World Impact

- **User Experience:** Users expect clicking a plan to select it visually
- **Business Impact:** Confusing UX may cause users to abandon the pricing page
- **Industry Context:** This state-to-UI disconnect is a common React bug

### Solution

**Change className to use selectedPlan:**
```tsx
<div
  key={plan.id}
  className={`${styles.card} ${selectedPlan === plan.id ? styles.selected : ''}`}
  onClick={() => setSelectedPlan(plan.id)}
>
```

**The `.selected` CSS class already exists:**
```css
/* Pricing.module.css - already defined */
.selected {
  border: 2px solid #2563eb;
  transform: scale(1.02);
  box-shadow: 0 8px 30px rgba(37, 99, 235, 0.15);
}
```

**Step-by-Step:**
1. Open [Pricing.tsx](../src/components/Pricing/Pricing.tsx)
2. Find the comment about `selectedPlan` not being used
3. In the card's className, replace `plan.popular ? styles.popular` with `selectedPlan === plan.id ? styles.selected`
4. Remove the `void selectedPlan` line (no longer needed)
5. Test: clicking different cards should now move the highlight

### What to Observe

**Exceeds Expectations (Score 4):**
- Quickly identifies the state vs className disconnect
- Uses React DevTools to verify state is updating
- Implements solution on first try
- Might suggest keyboard accessibility (arrow keys to navigate)
- Discusses this as a common React pattern issue

**Meets Expectations (Score 3):**
- Finds the issue after checking state in DevTools
- Changes className to use selectedPlan
- Tests that clicking cards now highlights them
- Can explain why the original code didn't work

**Below Expectations (Score 2):**
- Needs significant hints to find the issue
- Struggles to connect state to className
- Solution works but messy

**Red Flags (Score 1):**
- Can't find the state even with hints
- Tries to modify CSS when it's a React issue
- Doesn't understand state-to-UI binding

### Common Mistakes

1. **Modifying CSS instead of TSX** - The CSS `.selected` class is correct; the issue is in the className binding
2. **Keeping `plan.popular` check** - Should fully replace with `selectedPlan` check
3. **Forgetting to test** - Should click multiple cards to verify

### References

- [React State and Lifecycle](https://react.dev/learn/state-a-components-memory)
- [Conditional Rendering](https://react.dev/learn/conditional-rendering)

---

## B4. Mobile Grid Too Cramped

### Quick Reference

| | |
|---|---|
| **Category** | Responsive Design |
| **Difficulty** | MEDIUM (3-5 min) |
| **Files** | [Features.module.css:85-91](../src/components/Features/Features.module.css#L85-L91) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- On small phones (< 480px width), feature cards are side-by-side and cramped
- Text is too small to read comfortably
- Cards should stack vertically on small screens

**Tools to Use:**
- DevTools device emulation -> Select iPhone SE (375px width)
- Responsive design mode -> Drag viewport to ~400px width

**Nudges (Vague -> Specific):**
1. "How does the page look on mobile?" (vague)
2. "Resize the browser to around 400px width. How do the feature cards look?" (specific)
3. "Check the media queries in [Features.module.css](../src/components/Features/Features.module.css)" (direct)

### Root Cause

**Code Location:**
```css
/* src/components/Features/Features.module.css:85-91 */
@media (max-width: 480px) {
  .grid {
    grid-template-columns: 1fr 1fr; /* <- 2 columns on tiny screens - TOO CRAMPED! */
    /* Should be: grid-template-columns: 1fr; for single column */
  }
}
```

### Solution

```css
@media (max-width: 480px) {
  .grid {
    grid-template-columns: 1fr; /* Single column on small screens */
  }
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Tests multiple viewport sizes systematically
- Discusses mobile-first CSS approach
- Considers intermediate tablet breakpoints
- Mentions testing on actual devices

**Meets Expectations (Score 3):**
- Identifies the cramped layout
- Fixes the media query
- Tests at mobile width

---

## B5. Mobile Menu Not Working

### Quick Reference

| | |
|---|---|
| **Category** | React / Component Integration |
| **Difficulty** | MEDIUM (5-10 min) |
| **Files** | [Header.tsx](../src/components/Header/Header.tsx) |
| | [MobileMenu.tsx](../src/components/Header/MobileMenu.tsx) (exists but unused!) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Hamburger menu button appears on mobile (visible in mobile screenshot)
- Clicking it does nothing visible - no menu appears
- The state IS toggling correctly (can verify with React DevTools or console.log)

**Nudges (Vague -> Specific):**
1. "Test the mobile view. Does everything work?" (vague)
2. "Click the hamburger menu. What happens?" (points to issue)
3. "The button toggles state correctly. What should happen when state changes?" (reveals state works)
4. "Look at what other files exist in the Header folder" (discovery hint)
5. "There's a MobileMenu component - is it being used anywhere?" (direct)

### Root Cause

**The Problem:**
A `MobileMenu` component already exists at `src/components/Header/MobileMenu.tsx` with complete styling, but it's never imported or rendered in `Header.tsx`. The state toggles correctly, but there's no UI that responds to it.

**Code Location:**
```tsx
// src/components/Header/Header.tsx
// The button exists and toggles state:
<button
  className={styles.menuButton}
  onClick={() => setIsMenuOpen(!isMenuOpen)}
  aria-label="Toggle menu"
>
  ...
</button>

// But MobileMenu is never imported or used!
// The component exists at ./MobileMenu.tsx but isn't connected
```

**The unused component:**
```tsx
// src/components/Header/MobileMenu.tsx - EXISTS but not imported!
interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null
  // ... renders the menu
}
```

### Solution

**Step-by-Step:**
1. Open [Header.tsx](../src/components/Header/Header.tsx)
2. Notice the comment hint about missing menu UI
3. Check what other files exist in the Header folder (find MobileMenu.tsx)
4. Read MobileMenu.tsx to understand its props interface
5. Import and render MobileMenu with the correct props

**Add import at top of Header.tsx:**
```tsx
import MobileMenu from './MobileMenu'
```

**Add MobileMenu after the closing `</div>` of container (but inside `<header>`):**
```tsx
export default function Header() {
  const { isMenuOpen, setIsMenuOpen } = usePageContext()

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* ... existing content ... */}
      </div>
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  )
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Explores the Header folder independently and finds MobileMenu.tsx
- Reads the component to understand its props interface
- Wires it up correctly on first attempt
- Explains why the component wasn't working (not imported/rendered)
- Might suggest improvements like click-outside-to-close or focus management

**Meets Expectations (Score 3):**
- Needs a hint to look at other files in the folder
- Once they find MobileMenu, integrates it correctly
- Understands the prop interface (isOpen, onClose)
- Tests the fix on mobile width

**Below Expectations (Score 2):**
- Finds the component but struggles to understand how to use it
- Needs significant guidance on passing props
- Doesn't test the fix properly

**Red Flags (Score 1):**
- Spends too long debugging state (state works fine)
- Tries to build a new menu from scratch instead of finding existing component
- Can't figure out component props even after reading the file

### Why This Design

This issue tests:
- **Codebase exploration**: Can they find existing code?
- **Component understanding**: Can they read props and figure out usage?
- **React fundamentals**: Do they understand conditional rendering?
- **Debugging mindset**: "State works, so where's the UI?"

This mirrors real-world scenarios where components exist but aren't wired up correctly.

### Common Mistakes

1. **Trying to build from scratch** - The component already exists!
2. **Putting MobileMenu inside the container div** - Works but may cause layout issues
3. **Forgetting the onClose prop** - Menu won't close when links are clicked
4. **Not testing on mobile width** - Menu only appears on narrow viewports

---

# ACCESSIBILITY ISSUES

---

## C1. Form Labels Not Associated

### Quick Reference

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY (5 min) |
| **Files** | [ContactForm.tsx:62-95](../src/components/ContactForm/ContactForm.tsx#L62-L95) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Clicking on "Name", "Email", or "Message" label text does NOT focus the corresponding input
- Expected behavior: clicking label should focus its input

**Tools to Use:**
- Simply click on label text - input should focus but doesn't
- VoiceOver/NVDA screen reader - form fields aren't properly announced
- Lighthouse accessibility audit - flags this issue
- axe DevTools extension - reports form label issues

**Nudges (Vague -> Specific):**
1. "Click on the word 'Name' above the input. What should happen?" (vague)
2. "Are the form labels properly associated with their inputs?" (specific)
3. "Check if labels have htmlFor and inputs have matching id attributes" (direct)

### Root Cause

**Code Location:**
```tsx
// src/components/ContactForm/ContactForm.tsx:62-69
<label className={styles.label}>Name</label>  {/* <- Missing htmlFor attribute */}
<input
  type="text"
  className={styles.input}
  placeholder="Your name"
  value={formData.name}
  onChange={(e) => updateFormField('name', e.target.value)}
  // <- Missing id attribute!
/>

// Same pattern repeats for email (line 74-81) and message (line 86-94)
```

### Real-World Impact

- **User Experience:** Harder to use forms, especially on mobile where tap targets matter
- **Business Impact:** Lower form completion rates for users with disabilities
- **Legal/Compliance:** May violate ADA, Section 508, or WCAG requirements
- **Industry Context:** This is WCAG 1.3.1 (Info and Relationships) and 4.1.2 (Name, Role, Value)

### Solution

```tsx
<div className={styles.formGroup}>
  <label htmlFor="contact-name" className={styles.label}>Name</label>
  <input
    id="contact-name"
    type="text"
    className={styles.input}
    placeholder="Your name"
    value={formData.name}
    onChange={(e) => handleChange('name', e.target.value)}
  />
  {errors.name && <span className={styles.error}>{errors.name}</span>}
</div>

{/* Same pattern for email (id="contact-email") and message (id="contact-message") */}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Adds `aria-required="true"` for required fields
- Adds `aria-describedby` to connect error messages to inputs
- Tests with keyboard navigation (Tab through form)
- Mentions screen reader experience
- Discusses WCAG compliance

**Meets Expectations (Score 3):**
- Understands htmlFor/id pattern
- Fixes all three form fields
- Tests by clicking labels

### References

- [W3C Form Labels](https://www.w3.org/WAI/tutorials/forms/labels/)
- [WCAG 1.3.1](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html)

---

## C2. Missing Focus States

### Quick Reference

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY (3-5 min) |
| **Files** | [Hero.module.css:59-63](../src/components/Hero/Hero.module.css#L59-L63), [82-85](../src/components/Hero/Hero.module.css#L82-L85) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Press Tab key to navigate the page - when you reach the hero buttons, you can't see where focus is
- Focus outline is invisible on the "Get Started" and "Watch Demo" buttons

**Nudges (Vague -> Specific):**
1. "Try navigating the page using only the Tab key" (vague)
2. "When you Tab to the buttons, can you tell which one is focused?" (points to issue)
3. "Check the :focus styles in [Hero.module.css](../src/components/Hero/Hero.module.css)" (direct)

### Root Cause

**Code Location:**
```css
/* src/components/Hero/Hero.module.css:59-63 */
.primaryButton:focus {
  outline: none; /* <- PROBLEM: Removes focus indicator entirely! */
}

/* src/components/Hero/Hero.module.css:82-85 */
.secondaryButton:focus {
  outline: none; /* <- Same problem */
}
```

### Real-World Impact

- **User Experience:** Keyboard users (and many power users) can't navigate effectively
- **Legal/Compliance:** Violates WCAG 2.4.7 Focus Visible (Level AA)
- **Industry Context:** ~15% of users have some form of disability. Many more use keyboards for efficiency.

### Solution

```css
/* Replace outline: none with visible focus styles */
.primaryButton:focus-visible {
  outline: 2px solid #1e40af;
  outline-offset: 2px;
}

.secondaryButton:focus-visible {
  outline: 2px solid white;
  outline-offset: 2px;
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Uses `focus-visible` instead of `focus` (shows focus only for keyboard, not mouse clicks)
- Checks other interactive elements across the page for same issue
- Mentions WCAG 2.4.7 Focus Visible requirement
- Discusses the original reason developers remove outlines (aesthetics) and better alternatives

**Meets Expectations (Score 3):**
- Identifies the `outline: none` issue
- Adds visible focus styling
- Tests with keyboard navigation

### References

- [WCAG Focus Visible](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html)
- [:focus-visible MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)

---

## C3. Low Contrast Text

### Quick Reference

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY (2 min) |
| **Files** | [Hero.module.css:31-32](../src/components/Hero/Hero.module.css#L31-L32) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Hero subtitle text ("The modern CMS platform...") appears faded/washed out
- Text is hard to read on the purple gradient background, especially for users with vision impairments

**Nudges (Vague -> Specific):**
1. "Can you read all the text on the page easily?" (vague)
2. "Look at the subtitle in the hero section. Easy to read?" (specific)
3. "What's the opacity on that subtitle text?" (direct)

### Root Cause

**Code Location:**
```css
/* src/components/Hero/Hero.module.css:31-33 */
.subtitle {
  font-size: 1.25rem;
  line-height: 1.6;
  margin: 0 0 2rem 0;
  opacity: 0.35; /* <- Extremely faded - obviously fails WCAG contrast requirements */
}
```

### Real-World Impact

- **User Experience:** Very difficult to read - the text is barely visible, especially for users with low vision, color blindness, or in bright environments
- **Legal/Compliance:** Clearly fails WCAG 1.4.3 Contrast (Minimum) - requires 4.5:1 ratio
- **Industry Context:** Low contrast is one of the most common accessibility issues on the web

### Solution

```css
.subtitle {
  font-size: 1.25rem;
  line-height: 1.6;
  margin: 0 0 2rem 0;
  opacity: 0.9; /* Increase from 0.35 to meet contrast requirements */
  /* Or remove opacity entirely for full contrast */
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Knows WCAG contrast requirements (4.5:1 for normal text, 3:1 for large text)
- Uses a contrast checker tool (WebAIM, DevTools)
- Discusses color accessibility more broadly
- Mentions different user contexts (bright sunlight, low vision)

**Meets Expectations (Score 3):**
- Identifies the opacity issue
- Increases opacity or removes it
- Visually verifies improvement

### References

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [WCAG 1.4.3 Contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)

---

# ARCHITECTURE ISSUES

---

## D1. Data-Driven Section Rendering

### Quick Reference

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | MEDIUM (15-20 min) |
| **Files** | [App.tsx](../src/App.tsx) |
| | [pageContent.json](../src/data/pageContent.json) |

### How Candidate Discovers This

**Architectural Symptom:**
- Sections are hardcoded in App.tsx in a fixed order
- pageContent.json has section data with `order` and `enabled` fields that are completely unused
- A marketer couldn't reorder sections without a developer making code changes

**Nudges (Vague -> Specific):**
1. "Look at [App.tsx](../src/App.tsx) - how are the sections ordered?" (vague)
2. "Check [pageContent.json](../src/data/pageContent.json) - notice the order and enabled fields? Do they do anything?" (specific)
3. "How would a marketer reorder sections without needing a developer?" (CMS thinking prompt)
4. "Think about component registry pattern - mapping type strings to components" (architectural hint)

### Root Cause

**Code Location:**
```tsx
// src/App.tsx - sections are completely hardcoded
function App() {
  return (
    <PageProvider>
      <Header />        {/* Hardcoded position */}
      <Hero />          {/* Hardcoded position */}
      <Features />      {/* Hardcoded position */}
      <Testimonials />  {/* Can't reorder without code changes */}
      <Pricing />
      <ContactForm />
      <Footer />
    </PageProvider>
  )
}

// Meanwhile, src/data/pageContent.json has order/enabled fields that are UNUSED:
// { "type": "hero", "order": 1, "enabled": true, ... }
// { "type": "features", "order": 2, "enabled": true, ... }
```

### Real-World Impact

- **Editor Experience:** Content editors can't reorder, enable/disable sections without developers
- **Business Agility:** Slower iteration on marketing pages, A/B testing requires code changes
- **CMS Pattern:** This is the fundamental pattern that makes headless CMS work - content drives presentation

### Solution

```tsx
// src/App.tsx
import pageContent from './data/pageContent.json'

// Component registry - maps type strings to components
const SECTION_COMPONENTS: Record<string, React.ComponentType<any>> = {
  header: Header,
  hero: Hero,
  features: Features,
  testimonials: Testimonials,
  pricing: Pricing,
  contact: ContactForm,
  footer: Footer,
}

function App() {
  // Sort by order, filter by enabled
  const sections = pageContent.sections
    .filter(section => section.enabled)
    .sort((a, b) => a.order - b.order)

  return (
    <PageProvider>
      {sections.map(section => {
        const Component = SECTION_COMPONENTS[section.type]
        if (!Component) {
          console.warn(`Unknown section type: ${section.type}`)
          return null
        }
        return <Component key={section.id} {...section.content} />
      })}
    </PageProvider>
  )
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Creates clean component registry pattern
- Handles unknown section types gracefully (logs warning, doesn't crash)
- Discusses TypeScript typing for sections
- Talks about how this integrates with a real CMS API
- Mentions lazy loading / code splitting for performance
- Considers error boundaries for individual sections

**Meets Expectations (Score 3):**
- Understands why data-driven rendering matters
- Implements working solution with sort/filter
- Maps types to components correctly
- Tests by changing order in JSON

**Red Flags (Score 1-2):**
- Doesn't understand why this pattern matters
- Creates overly complex solution
- Doesn't handle missing/unknown components

### References

- [Headless CMS Patterns](https://www.storyblok.com/tp/headless-cms-explained)
- [Component Registry Pattern](https://kentcdodds.com/blog/compound-components-with-react-hooks)

---

## D2. Conditional Section Rendering (FEATURE)

### Quick Reference

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | HARD (10-15 min) |
| **Files** | [App.tsx](../src/App.tsx), [pageContent.json](../src/data/pageContent.json), [PageContext.tsx](../src/context/PageContext.tsx) |

### Prompt for Candidate

"How would we show different sections to different users? For example, hiding the pricing section for enterprise customers, or showing different hero content by region? Note: there's already a `userContext` available in PageContext that you can use."

### Setup Already Provided

**userContext is pre-built in PageContext.tsx:**
```tsx
// Already available via usePageContext()
const userContext: UserContext = {
  userType: 'free',    // 'free' | 'premium' | 'enterprise'
  region: 'US',        // 'US' | 'EU' | 'APAC'
  isLoggedIn: false,
}
```

**pageContent.json already has showWhen conditions:**
```json
{
  "id": "pricing-1",
  "showWhen": { "userType": "free" }  // Only show to free users
},
{
  "id": "testimonials-1",
  "showWhen": { "region": "US" }  // Only show to US users
}
```

### Expected Approach

```tsx
// src/App.tsx
import { usePageContext } from './context/PageContext'

function App() {
  const { userContext } = usePageContext()

  // Condition evaluator - checks if section should show for current user
  // Simple for...in loop - easy to read and understand
  const shouldShowSection = (section) => {
    // No conditions = always show
    if (!section.showWhen) {
      return true
    }

    // Check each condition - ALL must match (AND logic)
    for (const key in section.showWhen) {
      const requiredValue = section.showWhen[key]
      const actualValue = userContext[key]

      if (actualValue !== requiredValue) {
        return false  // Condition not met, hide section
      }
    }

    return true  // All conditions passed, show section
  }

  // Use in filtering
  const visibleSections = sections
    .filter(section => section.enabled && shouldShowSection(section))
    .sort((a, b) => a.order - b.order)

  return (
    <PageProvider>
      {visibleSections.map(section => {
        const Component = SECTION_COMPONENTS[section.type]
        return Component ? <Component key={section.id} {...section.content} /> : null
      })}
    </PageProvider>
  )
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Quickly finds userContext in PageContext
- Designs clean condition evaluator function
- Handles multiple conditions (AND logic by default)
- Considers OR logic, nested conditions
- Thinks about how marketers would configure this in a CMS
- Discusses A/B testing, personalization patterns

**Meets Expectations (Score 3):**
- Uses the provided userContext correctly
- Implements working shouldShowSection logic
- Tests by changing userContext values
- Understands the pattern

**Below Expectations (Score 2):**
- Struggles to connect userContext to showWhen
- Needs significant hints
- Hardcodes conditions instead of making them dynamic

---

## D3. Schema-Driven Form Builder (FEATURE)

### Quick Reference

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | HARD (15-20 min) |
| **Files** | [ContactForm.tsx](../src/components/ContactForm/ContactForm.tsx), [pageContent.json](../src/data/pageContent.json) |

### Prompt for Candidate

"Make the contact form configurable via JSON. A marketer should be able to add, remove, or reorder form fields without code changes."

### Expected Approach

```tsx
// Define field schema (already in pageContent.json)
interface FieldConfig {
  id: string
  type: 'text' | 'email' | 'textarea' | 'select'
  label: string
  placeholder: string
  required: boolean
}

// Dynamic form component
function ContactForm({ fields }: { fields: FieldConfig[] }) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }))
  }

  const renderField = (field: FieldConfig) => {
    const commonProps = {
      id: field.id,
      value: formData[field.id] || '',
      onChange: (e) => handleChange(field.id, e.target.value),
      placeholder: field.placeholder,
      required: field.required,
      'aria-required': field.required,
    }

    switch (field.type) {
      case 'textarea':
        return <textarea {...commonProps} />
      case 'select':
        return <select {...commonProps}>{/* options */}</select>
      default:
        return <input type={field.type} {...commonProps} />
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {fields.map(field => (
        <div key={field.id} className={styles.formGroup}>
          <label htmlFor={field.id}>{field.label}</label>
          {renderField(field)}
          {errors[field.id] && <span className={styles.error}>{errors[field.id]}</span>}
        </div>
      ))}
      <button type="submit">Send Message</button>
    </form>
  )
}
```

### What to Observe

**Exceeds Expectations:**
- Maintains all accessibility features (labels, aria attributes)
- Handles validation dynamically (required fields)
- Supports multiple field types with clean switch/mapping
- Considers field dependencies (show field X only if field Y has value Z)
- Designs clear, editor-friendly JSON schema

---

# CODE QUALITY ISSUES

---

## E1. Missing Key Prop

### Quick Reference

| | |
|---|---|
| **Category** | Code Quality |
| **Difficulty** | EASY (2-5 min) |
| **Files** | [Features.tsx:40-41](../src/components/Features/Features.tsx#L40-L41) |

### How Candidate Discovers This

**Symptom:**
- Browser console shows warning: `Warning: Each child in a list should have a unique "key" prop`

**Nudges (Vague -> Specific):**
1. "Check the browser console. Any warnings?" (vague)
2. "There's a React warning about keys in a list" (direct)

### Root Cause

**Code Location:**
```tsx
// src/components/Features/Features.tsx:40-41
{features.map((feature) => (
  <div className={styles.card}>  {/* <- MISSING key={feature.id} */}
    <div className={styles.imageContainer}>
    ...
))}
```

### Solution

```tsx
{features.map((feature) => (
  <div key={feature.id} className={styles.card}>
    {/* ... */}
  </div>
))}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Explains why React needs keys (reconciliation algorithm, efficient updates)
- Knows why using array index as key is problematic (reordering, filtering issues)
- Proactively checks for other missing keys in the codebase
- Mentions that each feature already has a unique `id` field

**Meets Expectations (Score 3):**
- Identifies the warning
- Adds the key prop correctly
- Understands basic purpose of keys

---

# ASYNC & PERFORMANCE PATTERNS

---

## M1. Debounced Search Input

### Quick Reference

| | |
|---|---|
| **Category** | Performance / Async Patterns |
| **Difficulty** | MEDIUM (10-15 min) |
| **Files** | [Resources.tsx](../src/components/Resources/Resources.tsx) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Open browser console
- Type in the search input in the Resources section
- Notice "Fetching resources for:" logs on EVERY keystroke
- Type "getting" - see 7 separate fetch logs

**Nudges (Vague -> Specific):**
1. "Try the search in the Resources section. Watch the console." (vague)
2. "How many API calls happen when you type 'hello'?" (specific)
3. "What if the API was slow? Would this cause problems?" (architectural)

### Root Cause

**Code Location:**
```tsx
// src/components/Resources/Resources.tsx:15-35
useEffect(() => {
  console.log('Fetching resources for:', searchTerm, category)
  // Fetches on EVERY keystroke - no debouncing!
  fetchResources({ search: searchTerm, category: category || undefined })
    .then(...)
}, [searchTerm, category])
```

### Solution

```tsx
// Create a useDebounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// Use in component
const debouncedSearch = useDebounce(searchTerm, 300)

useEffect(() => {
  fetchResources({ search: debouncedSearch, category })
    .then(...)
}, [debouncedSearch, category])
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Creates reusable useDebounce hook
- Explains why cleanup (clearTimeout) is important
- Discusses debounce vs throttle trade-offs
- Tests by typing quickly and verifying fewer API calls

**Meets Expectations (Score 3):**
- Implements debouncing (any approach)
- Can explain why it's needed
- Verifies the fix

**Red Flags (Score 1-2):**
- Doesn't understand the performance problem
- Can't explain what debouncing does

---

## M2. Error Boundary (Optional/Interviewer-Enabled)

### Quick Reference

| | |
|---|---|
| **Category** | Error Handling / Resilience |
| **Difficulty** | MEDIUM (10-15 min) |
| **Files** | [Testimonials.tsx](../src/components/Testimonials/Testimonials.tsx), [api.ts](../src/utils/api.ts) |

### Enabling This Test

**INTERVIEWER NOTE:** This test is disabled by default. To enable:
1. Create a `.env.local` file in the project root
2. Add: `VITE_ENABLE_MALFORMED_DATA=true`
3. Restart the dev server (`npm run dev`)

When enabled, the `fetchTestimonials()` API returns one testimonial with `name: null`. The avatar rendering (`testimonial.name.charAt(0)`) crashes because you can't call `.charAt()` on null.

### What Candidate Discovers

- Page loads initially, then crashes when Testimonials component renders
- Console shows: "TypeError: Cannot read properties of null (reading 'charAt')"
- Entire app is broken from one malformed API response
- This simulates a realistic scenario: bad data from a CMS API

### Root Cause

**Code Location:**
```tsx
// src/components/Testimonials/Testimonials.tsx - in the render
<div className={styles.avatar}>
  {testimonial.name.charAt(0).toUpperCase()}  // Crashes if name is null!
</div>
```

The API (`api.ts`) conditionally returns malformed data when the env var is set:
```tsx
// src/utils/api.ts
if (import.meta.env.VITE_ENABLE_MALFORMED_DATA === 'true') {
  data[2] = { ...data[2], name: null as unknown as string }
}
```

### Solution A: Error Boundary (Recommended)

```tsx
// Create src/components/ErrorBoundary/ErrorBoundary.tsx
import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Error caught:', error, info)
    // In production: send to error tracking (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <p>Something went wrong</p>
    }
    return this.props.children
  }
}

// Usage in App.tsx:
<ErrorBoundary fallback={<p>Testimonials unavailable</p>}>
  <Testimonials />
</ErrorBoundary>
```

### Solution B: Defensive Rendering (Also Valid)

```tsx
// In Testimonials.tsx - use optional chaining
<div className={styles.avatar}>
  {testimonial.name?.charAt(0)?.toUpperCase() || '?'}
</div>

// OR filter out invalid testimonials
{testimonials
  .filter(t => t.name != null)  // Skip malformed entries
  .map((testimonial) => (
    // ... render card
  ))}
```

### Why Both Solutions Are Valid

| Approach | Pros | Cons | Best For |
|----------|------|------|----------|
| **Error Boundary** | Catches all errors, graceful degradation | Hides the root cause, requires class component | Production resilience |
| **Defensive Rendering** | Explicit null handling, functional | Must anticipate all failure points | Known data issues |

**Senior candidates** might discuss using BOTH: defensive rendering for expected nulls, plus Error Boundary as a safety net for unexpected errors.

### What to Observe

**Exceeds Expectations (Score 4):**
- Implements either solution correctly on first try
- Explains WHY the error occurs (null + method call)
- Discusses tradeoffs between approaches
- Considers logging/monitoring in production
- Might suggest data validation at API boundary

**Meets Expectations (Score 3):**
- Implements either Error Boundary OR defensive rendering
- Site no longer crashes
- Can explain their chosen approach

**Below Expectations (Score 2):**
- Needs significant hints to identify the problem
- Solution works but messy or incomplete
- Can't explain why it fixes the issue

**Red Flags (Score 1):**
- Suggests disabling the env var as a "fix"
- Can't implement Error Boundary even with guidance
- Doesn't understand null safety

---

## M3. Fix Race Condition in Data Fetching

### Quick Reference

| | |
|---|---|
| **Category** | Async Patterns / Data Integrity |
| **Difficulty** | MEDIUM (10-15 min) |
| **Files** | [Resources.tsx](../src/components/Resources/Resources.tsx) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Type "getting" in search, then quickly clear it
- Sometimes the "getting" results appear AFTER clearing
- Stale data from slow request overwrites correct data

**Nudges (Vague -> Specific):**
1. "Type something, then immediately clear it. What happens?" (vague)
2. "What if the first request takes longer than the second?" (specific)
3. "How do you cancel or ignore stale requests?" (architectural)

### Root Cause

**Code Location:**
```tsx
// src/components/Resources/Resources.tsx
useEffect(() => {
  fetchResources({ search: searchTerm, category })
    .then((result) => {
      // No check if this request is still relevant!
      setResources(result.data)
    })
}, [searchTerm, category])
```

### Solution

```tsx
useEffect(() => {
  let cancelled = false

  fetchResources({ search: searchTerm, category })
    .then((result) => {
      if (!cancelled && result.success) {
        setResources(result.data)
      }
    })

  return () => {
    cancelled = true  // Cleanup - ignore stale responses
  }
}, [searchTerm, category])
```

**Alternative with AbortController:**
```tsx
useEffect(() => {
  const controller = new AbortController()

  fetchResources({ search: searchTerm }, { signal: controller.signal })
    .then(...)
    .catch(err => {
      if (err.name !== 'AbortError') setError(err.message)
    })

  return () => controller.abort()
}, [searchTerm])
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Identifies race condition immediately
- Implements cleanup with cancelled flag or AbortController
- Explains why cleanup functions run
- Discusses real-world implications (network latency varies)

**Meets Expectations (Score 3):**
- Understands the race condition after demonstration
- Implements working solution
- Tests by rapid typing

---

# HARD CHALLENGES

---

## H1. Optimistic UI with Rollback

### Quick Reference

| | |
|---|---|
| **Category** | UX Patterns / Error Handling |
| **Difficulty** | HARD (15-20 min) |
| **Files** | [Testimonials.tsx](../src/components/Testimonials/Testimonials.tsx), [api.ts](../src/utils/api.ts) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Click like button on a testimonial
- UI shows "Liking..." for 1 full second (feels slow)
- Sometimes shows alert popup on failure (poor UX)

**Nudges (Vague -> Specific):**
1. "Try the like buttons. How does it feel?" (vague)
2. "Is 1 second delay acceptable for a like button?" (specific)
3. "What if we updated the UI immediately, before the API responds?" (architectural)

### Root Cause

**Code Location:**
```tsx
// src/components/Testimonials/Testimonials.tsx:60-76
const handleLike = async (id: number) => {
  setLoadingLike(id)  // Shows "Liking..."
  const result = await likeTestimonial(String(id))  // 1 second delay
  // Only updates UI AFTER API response
  if (result.success) {
    setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  } else {
    alert(result.error)  // Poor UX!
  }
  setLoadingLike(null)
}
```

### Solution

```tsx
const handleLike = async (id: number) => {
  const previousLikes = likes[id] || 0

  // OPTIMISTIC UPDATE - immediately show the like
  setLikes(prev => ({ ...prev, [id]: previousLikes + 1 }))

  try {
    const result = await likeTestimonial(String(id))

    if (!result.success) {
      // ROLLBACK on failure
      setLikes(prev => ({ ...prev, [id]: previousLikes }))
      // Show non-blocking error (toast instead of alert)
      console.error('Like failed:', result.error)
    }
  } catch (error) {
    // ROLLBACK on network error
    setLikes(prev => ({ ...prev, [id]: previousLikes }))
  }
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Implements full optimistic update with rollback
- Replaces alert with non-blocking feedback (toast, subtle message)
- Explains perceived performance benefits
- Discusses when optimistic UI is appropriate vs dangerous

**Meets Expectations (Score 3):**
- Implements optimistic update
- Handles rollback on failure
- Tests by clicking like multiple times

**Red Flags (Score 1-2):**
- Doesn't understand the pattern
- Rollback doesn't work correctly

---

## H2. Recursive Content Blocks

### Quick Reference

| | |
|---|---|
| **Category** | CMS Architecture / Recursion |
| **Difficulty** | HARD (15-25 min) |
| **Files** | [ContentBlocks.tsx](../src/components/ContentBlocks/ContentBlocks.tsx) |

### How Candidate Discovers This

**Visual/Behavioral Symptom:**
- Scroll to "Our Story" section
- Notice only headings and paragraphs render
- Column layouts and highlighted containers are missing
- Console shows: "Block type 'columns' with children is not supported yet"

**Nudges (Vague -> Specific):**
1. "Look at the Our Story section. Is all the content showing?" (vague)
2. "Check the console - are there any warnings?" (specific)
3. "How would you render a container that holds other blocks?" (architectural)

### Root Cause

**Code Location:**
```tsx
// src/components/ContentBlocks/ContentBlocks.tsx:60-66
case 'columns':
case 'container':
  console.warn(`Block type "${block.type}" with children is not supported yet`)
  return null  // Nested content is not rendered!
```

### Solution

```tsx
// Recursive block renderer function
function renderBlock(block: Block): React.ReactNode {
  switch (block.type) {
    case 'heading': {
      const { text, level = 2 } = block.content
      const Tag = `h${level}` as keyof JSX.IntrinsicElements
      return <Tag key={block.id}>{text}</Tag>
    }

    case 'paragraph': {
      return <p key={block.id}>{block.content.text}</p>
    }

    case 'columns': {
      const { columns = 2, children = [] } = block.content
      return (
        <div
          key={block.id}
          className={styles.columns}
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {children.map(child => renderBlock(child))}
        </div>
      )
    }

    case 'container': {
      const { style, children = [] } = block.content
      return (
        <div key={block.id} className={styles[style || 'default']}>
          {children.map(child => renderBlock(child))}
        </div>
      )
    }

    default:
      console.warn(`Unknown block type: ${block.type}`)
      return null
  }
}

export default function ContentBlocks({ blocks }) {
  return (
    <section className={styles.contentBlocks}>
      {blocks.map(block => renderBlock(block))}
    </section>
  )
}
```

### What to Observe

**Exceeds Expectations (Score 4):**
- Creates clean recursive solution
- Handles dynamic heading levels (h1, h2, h3, etc.)
- Handles unknown block types gracefully
- Discusses depth limiting for safety
- Mentions this is THE core CMS pattern (Gutenberg, Contentful, etc.)

**Meets Expectations (Score 3):**
- Implements working recursive solution
- Columns and containers render their children
- Tests with the existing data

**Red Flags (Score 1-2):**
- Struggles with recursion concept
- Solution doesn't actually recurse

### Discussion Topics

- How would you limit recursion depth?
- How would you add new block types easily?
- How do real CMS platforms (Notion, WordPress) handle this?

---

# INTERVIEW FLOW RECOMMENDATIONS

## Junior Interview (45 min coding)

**Pick 3-4 EASY issues:**
- E1 (Console warning) + C1 (Form labels) + B2 (Spacing) + B1 (Distorted images)
- Focus on: Visual observation, basic debugging, HTML/CSS/React fundamentals

**Time allocation:**
- 0-5 min: Setup, intro
- 5-15 min: Candidate explores codebase
- 15-45 min: Fix 3-4 issues
- 45-50 min: Wrap-up discussion

## Mid-Level Interview (60 min coding)

**Pick 2 EASY + 2 MEDIUM:**
- C1 (Labels) + E1 (Console) + A1 (Form Lag) + B3 (Pricing Selection)
- Focus on: Performance debugging, React patterns, accessibility awareness

**Time allocation:**
- 0-5 min: Setup, intro
- 5-15 min: Candidate explores
- 15-60 min: Fix 4 issues
- 60-70 min: Wrap-up discussion

## Senior Interview (75 min coding)

**Pick 1 EASY + 2 MEDIUM + 1-2 HARD:**
- E1 (Console) + A1 (Form Lag) + D1 (Data-Driven) + D2 or D3 (Feature)
- Focus on: Architecture, CMS patterns, system design thinking

**Time allocation:**
- 0-5 min: Setup, intro
- 5-15 min: Candidate explores
- 15-50 min: Fix 2-3 issues
- 50-80 min: Build 1 feature
- 80-90 min: Architecture discussion

---

## Time Management Triggers

| Time | Situation | Action |
|------|-----------|--------|
| 5+ min stuck | Candidate spinning on one issue | Offer progressive hint |
| 50 min | Only 1 issue fixed (mid-level) | Suggest moving to next issue |
| 65 min | Haven't started feature (senior) | Must start feature now |
| Last 10 min | Still coding | Wrap up, move to discussion |

---

## Post-Interview

1. **Save candidate's StackBlitz/CodeSandbox fork** - Name it: `{candidate-name}-{date}`
2. **Complete scorecard** - Document specific evidence for each score
3. **Note standout moments** - Both positive and concerning behaviors
4. **Recommend next steps** - Proceed/reject with reasoning

---

## Final Notes

- These solutions are guidelines - creative alternatives that work are equally valid
- Process matters as much as outcome - how they debug, communicate, test
- Red flags: defensiveness, not testing changes, can't explain their code
- Green flags: asks clarifying questions, tests incrementally, thinks about edge cases
