# Interview Question Bank

**Internal document - move to Notion after setup**

---

## Quick Setup (5 min before interview)

1. **StackBlitz:** Go to [stackblitz.com](https://stackblitz.com) → Import from GitHub → Fork for this candidate
2. **Share link** when candidate joins the call (not before)
3. **After interview:** Save their fork for records (candidate name + date)

---

## Picking Questions by Seniority

| Level | Duration | What to Pick | Focus |
|-------|----------|--------------|-------|
| **Junior** | 45 min coding | 3-4 EASY | Visual bugs, basic fixes |
| **Mid-level** | 60 min coding | 2 EASY + 2 MEDIUM | Mix of visual + architecture |
| **Senior** | 75 min coding | 1 EASY + 2 MEDIUM + 2 HARD | Architecture + CMS patterns |

---

## Quick Reference Table

### EASY (2-5 min fix)

| ID | Issue | Nudge | Files |
|----|-------|-------|-------|
| B1 | Distorted images | "Do the images look right to you?" | `Hero.module.css`, `Features.module.css` |
| B2 | Section spacing inconsistent | "Do all sections feel balanced?" | `Testimonials.module.css` |
| C1 | Labels don't focus inputs | "Click on the word 'Name'" | `ContactForm.tsx` |
| C2 | No visible focus states | "Navigate with Tab key" | `Hero.module.css` |
| C3 | Text contrast too low | "Can you read the subtitle easily?" | `Hero.module.css` |
| E1 | Console warning (missing key) | "Check the browser console" | `Features.tsx` |

### MEDIUM (5-15 min fix)

| ID | Issue | Nudge | Files |
|----|-------|-------|-------|
| A1 | Form input lag | "Try typing in the contact form" | `ContactForm.tsx`, `PageContext.tsx` |
| B3 | Pricing card selection broken | "Click different pricing cards" | `Pricing.tsx` |
| B4 | Mobile grid too cramped | "Resize to 400px width" | `Features.module.css` |
| B5 | Mobile menu doesn't work | "Click the hamburger menu" | `Header.tsx` |
| D1 | Sections not data-driven | "How are sections ordered in App.tsx?" | `App.tsx`, `pageContent.json` |
| M1 | Debounced search | "Type in the Resources search box, watch console" | `Resources.tsx` |
| M2 | Error boundary (optional) | Enable env var, see section below | `Testimonials.tsx` |
| M3 | Race condition in fetch | "Type quickly, then clear search" | `Resources.tsx` |

### HARD (15-25 min)

| ID | Issue | Nudge | Files |
|----|-------|-------|-------|
| D2 | Conditional section rendering | "How would we personalize sections for different users?" | `App.tsx`, `pageContent.json` |
| D3 | Schema-driven form builder | "Make the form configurable via JSON" | `ContactForm.tsx`, `pageContent.json` |
| H1 | Optimistic UI with rollback | "Try the like buttons - feels slow?" | `Testimonials.tsx`, `api.ts` |
| H2 | Recursive content blocks | "Some content in Our Story section is missing" | `ContentBlocks.tsx` |

---

## Detailed Question Cards

### A1. Form Input Lag

| | |
|---|---|
| **Category** | Performance |
| **Difficulty** | MEDIUM |
| **Time** | 10-15 min |
| **Files** | `ContactForm.tsx`, `PageContext.tsx`, `formProcessing.ts` |

**Nudge Options:**
- Vague: "The page feels slow somewhere"
- Normal: "Try typing in the contact form. Notice anything?"
- Direct: "Why does the whole page re-render when you type?"

**What to Observe:**
- Do they use React DevTools Profiler?
- Do they identify context as the root cause?
- Do they understand why context causes re-renders?

**Red Flags:**
- Adding React.memo everywhere without understanding
- Can't explain why their fix works
- Doesn't test the fix

**Resources:** [React Profiler](https://react.dev/reference/react/Profiler)

---

### B1. Distorted Images

| | |
|---|---|
| **Category** | Visual / CSS |
| **Difficulty** | EASY |
| **Time** | 5-8 min |
| **Files** | `Hero.module.css`, `Features.module.css` |

**Nudge Options:**
- Vague: "Take a look at the page. Does anything look off visually?"
- Normal: "Look at the images. Do they look right to you?"
- Direct: "The images seem distorted. Why might that be?"

**What to Observe:**
- Do they notice the visual distortion?
- Do they know about aspect-ratio CSS property?
- Do they understand object-fit?

---

### B2. Inconsistent Section Spacing

| | |
|---|---|
| **Category** | Visual / CSS |
| **Difficulty** | EASY |
| **Time** | 2-3 min |
| **Files** | `Testimonials.module.css` |

**Nudge:** "Scroll through the page slowly. Do all sections feel balanced?"

**What to Observe:**
- Do they notice the visual inconsistency?
- Do they check CSS padding values?
- Do they think about design consistency?

---

### B3. Pricing Card Selection Not Working

| | |
|---|---|
| **Category** | React / State |
| **Difficulty** | MEDIUM |
| **Time** | 5-10 min |
| **Files** | `Pricing.tsx`, `Pricing.module.css` |

**Nudge Options:**
- Vague: "Try clicking on different pricing cards. What do you expect?"
- Normal: "Is there any state tracking which card is selected?"
- Direct: "The state is updating correctly. Why isn't the styling changing?"

**What to Observe:**
- Do they use React DevTools to check state?
- Do they identify the className disconnect?
- Do they understand state-to-UI binding?

---

### B4. Mobile Responsive Bug

| | |
|---|---|
| **Category** | Responsive Design |
| **Difficulty** | MEDIUM |
| **Time** | 3-5 min |
| **Files** | `Features.module.css` |

**Nudge:** "Resize to mobile width (400px). How do the feature cards look?"

**What to Observe:**
- Do they test responsive design?
- Do they understand breakpoints?
- Do they think mobile-first?

---

### B5. Mobile Menu Not Working

| | |
|---|---|
| **Category** | React / State |
| **Difficulty** | MEDIUM |
| **Time** | 10-15 min |
| **Files** | `Header.tsx`, `Header.module.css` |

**Nudge:** "Click the hamburger menu on mobile. What happens?"

**What to Observe:**
- Do they check if state is toggling?
- Do they realize the menu JSX is missing?
- Do they implement conditional rendering?

---

### C1. Form Labels Not Associated

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY |
| **Time** | 5 min |
| **Files** | `ContactForm.tsx` |

**Nudge:** "Click on the word 'Name' above the input. What should happen?"

**What to Observe:**
- Do they know labels should focus inputs?
- Do they know htmlFor/id pattern?
- Do they understand accessibility basics?

**Resources:** [W3C Form Labels](https://www.w3.org/WAI/tutorials/forms/labels/)

---

### C2. Missing Focus States

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY |
| **Time** | 3-5 min |
| **Files** | `Hero.module.css` |

**Nudge:** "Try navigating the page using only the Tab key. Can you tell where you are?"

**What to Observe:**
- Do they test keyboard navigation?
- Do they know about focus-visible?
- Do they understand WCAG requirements?

---

### C3. Color Contrast Issue

| | |
|---|---|
| **Category** | Accessibility |
| **Difficulty** | EASY |
| **Time** | 2 min |
| **Files** | `Hero.module.css` |

**Nudge:** "Can you read the subtitle text easily? Check the contrast."

**What to Observe:**
- Do they notice low contrast?
- Do they know about WCAG contrast ratios?
- Do they know how to check (DevTools, contrast checker)?

---

### D1. Data-Driven Section Rendering

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | MEDIUM |
| **Time** | 15-20 min |
| **Files** | `App.tsx`, `pageContent.json` |

**Nudge Options:**
- "Look at App.tsx - how are sections ordered?"
- "Check pageContent.json - there's an order field. Does it do anything?"
- "How would a marketer reorder sections without code changes?"

**What to Observe:**
- Do they understand data-driven rendering?
- Do they create a component registry?
- Do they handle unknown section types?
- Do they think about editor experience?

**This is the key CMS question** - reveals how they think about content vs presentation.

---

### D2. Conditional Section Rendering

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | HARD |
| **Time** | 10-15 min |
| **Files** | `App.tsx`, `pageContent.json` |

**Nudge:** "How would we show different sections to different users? Like hiding pricing for enterprise customers?"

**What to Observe:**
- Do they design a clean showWhen schema?
- Do they handle multiple conditions?
- Is the config understandable by non-devs?

---

### D3. Schema-Driven Form Builder

| | |
|---|---|
| **Category** | CMS / Architecture |
| **Difficulty** | HARD |
| **Time** | 15-20 min |
| **Files** | `ContactForm.tsx`, `pageContent.json` |

**Nudge:** "Make the contact form configurable via JSON. A marketer should be able to add/remove fields."

**What to Observe:**
- Do they design a clear field schema?
- Do they handle different input types?
- Do they maintain accessibility?
- Is validation still working?

---

### E1. Console Errors/Warnings

| | |
|---|---|
| **Category** | Code Quality |
| **Difficulty** | EASY |
| **Time** | 2-5 min |
| **Files** | `Features.tsx` |

**Nudge:** "Check the browser console. Are there any warnings?"

**What to Observe:**
- Do they check the console proactively?
- Do they understand the key prop warning?
- Do they fix it correctly?

---

### M1. Debounced Search

| | |
|---|---|
| **Category** | Performance / Async |
| **Difficulty** | MEDIUM |
| **Time** | 10-15 min |
| **Files** | `Resources.tsx` |

**Nudge Options:**
- Vague: "Try the search in the Resources section"
- Normal: "Watch the console while you type in the search"
- Direct: "How many API calls happen when you type 'hello'?"

**What to Observe:**
- Do they notice the excessive API calls?
- Do they know what debouncing is?
- Can they implement a useDebounce hook?
- Do they explain why cleanup (clearTimeout) matters?

**Red Flags:**
- Doesn't see the problem even with hints
- Can't explain debounce vs throttle

---

### M2. Error Boundary (Optional)

| | |
|---|---|
| **Category** | Error Handling |
| **Difficulty** | MEDIUM |
| **Time** | 10-15 min |
| **Files** | `Testimonials.tsx`, `api.ts` |

**Enabling:** Create a `.env.local` file in the project root with:
```
VITE_ENABLE_MALFORMED_DATA=true
```
Then restart the dev server (`npm run dev`).

**What Happens:** The API returns one testimonial with `name: null`, causing the avatar rendering (`name.charAt(0)`) to crash. This simulates receiving malformed data from a CMS API - a realistic production scenario.

**What to Observe:**
- Do they know about Error Boundaries?
- Can they create one from scratch (class component)?
- Do they design a helpful fallback UI?
- Do they discuss logging/monitoring?

**Two Valid Solutions:**
1. **Error Boundary** - Wrap component to catch errors gracefully
2. **Defensive rendering** - Use optional chaining (`name?.charAt(0)`) to handle null

Both approaches are valid and test different skills!

---

### M3. Race Condition in Data Fetching

| | |
|---|---|
| **Category** | Async Patterns |
| **Difficulty** | MEDIUM |
| **Time** | 10-15 min |
| **Files** | `Resources.tsx` |

**Nudge Options:**
- Vague: "Type something, then quickly clear it. What happens?"
- Normal: "What if the first request takes longer than the second?"
- Direct: "How do you handle stale responses in useEffect?"

**What to Observe:**
- Do they understand race conditions?
- Do they know about cleanup functions in useEffect?
- Can they implement cancelled flag or AbortController?

---

### H1. Optimistic UI with Rollback

| | |
|---|---|
| **Category** | UX Patterns |
| **Difficulty** | HARD |
| **Time** | 15-20 min |
| **Files** | `Testimonials.tsx`, `api.ts` |

**Nudge Options:**
- Vague: "Try the like buttons. How does it feel?"
- Normal: "Is the 1 second delay acceptable for a like button?"
- Direct: "What if we updated the UI before the API responds?"

**What to Observe:**
- Do they understand optimistic UI?
- Can they implement rollback on failure?
- Do they replace alert() with better UX?
- Can they explain when optimistic UI is appropriate?

---

### H2. Recursive Content Blocks

| | |
|---|---|
| **Category** | CMS Architecture |
| **Difficulty** | HARD |
| **Time** | 15-25 min |
| **Files** | `ContentBlocks.tsx` |

**Nudge Options:**
- Vague: "Look at the Our Story section. Is all content showing?"
- Normal: "Check the console for warnings about block types"
- Direct: "How would you render blocks that contain other blocks?"

**What to Observe:**
- Do they understand recursive rendering?
- Can they implement a renderBlock function that calls itself?
- Do they handle unknown block types?
- Do they discuss depth limiting?

**Key Insight:** This is THE core pattern for all block editors (Gutenberg, Contentful, Notion, etc.)

---

## Suggested Combinations

### Junior Interview (45 min coding)
**Pick 3-4 easy issues:**
- B1 (Distorted) + B2 (Spacing) + C1 (Labels) + E1 (Console)
- Focus on: Visual observation, basic debugging, HTML/CSS fundamentals

### Mid-Level Interview (60 min coding)
**Pick 2 easy + 2 medium:**
- Option A: C1 (Labels) + E1 (Console) + M1 (Debounce) + M3 (Race Condition)
- Option B: A1 (Form Lag) + B3 (Pricing Selection) + C1 (Labels) + D1 (Data-Driven)
- Focus on: Performance debugging, async patterns, React fundamentals

### Senior Interview (75 min coding)
**Pick 1 easy + 2 medium + 1-2 hard:**
- Option A: E1 (Console) + M1 (Debounce) + H1 (Optimistic UI) + H2 (Recursive)
- Option B: A1 (Form Lag) + D1 (Data-Driven) + D2 (Conditional) + H2 (Recursive)
- Focus on: Architecture, CMS patterns, async thinking

---

## Time Management During Interview

| Time | What Should Be Happening |
|------|--------------------------|
| 0-5 min | Setup, intro, share link |
| 5-15 min | Candidate explores codebase |
| 15-60 min | Debugging phase (2-3 issues) |
| 60-85 min | Feature implementation (1 feature) |
| 85-90 min | Wrap-up discussion |

**Intervention triggers:**
- Stuck for 5+ min on one thing → Offer hint
- At 50 min with only 1 issue fixed → Suggest moving on
- At 65 min not started feature → Must start now

---

## Notes

- Link to [SOLUTIONS.md](./SOLUTIONS.md) for detailed answers
- After interview, document in scorecard with specific evidence
- Save candidate's fork for review
