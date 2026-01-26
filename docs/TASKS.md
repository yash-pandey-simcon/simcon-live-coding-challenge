# Live Coding Challenge: Marketing Site Performance & Architecture

## Welcome!

You'll be working on a pre-built React marketing website for SIMCON, a fictional CMS platform. The site works, but has several issues that need fixing. This challenge tests your ability to debug real-world problems and think like a CMS developer.

**Duration:** 90 minutes total
- **Phase 1 (45-50 min):** Fix 2-3 critical issues
- **Phase 2 (30-35 min):** Implement 1 feature
- **Phase 3 (5-10 min):** Discussion and wrap-up

---

## Phase 1: Fix Critical Issues (Priority: High)

Explore the codebase and identify issues. We've intentionally included several common problems. You should fix **2-3 of the most critical issues** you find.

### Issue #1: Performance - Form Input Lag ⚡ CRITICAL

**Symptoms:**
- Typing in the contact form feels sluggish
- The entire page seems to re-render on every keystroke
- Open React DevTools Profiler to observe the problem

**Your Task:**
- Identify why the form is causing performance issues
- Fix the root cause without breaking functionality
- Verify the fix works (typing should be smooth)

**Where to look:**
- Contact form component
- Context/state management
- Component re-render patterns

---

### Issue #2: Cumulative Layout Shift (CLS) 📏 HIGH PRIORITY

**Symptoms:**
- Page content "jumps" when images load
- Layout shifts are visible, especially on slower connections
- This is a Core Web Vital metric that affects SEO

**Your Task:**
- Identify which images are causing layout shift
- Fix the CLS issues (multiple approaches are valid)
- Verify images no longer cause content to jump

**Where to look:**
- Hero section
- Features section
- Image elements without proper sizing

---

### Issue #3: Content Architecture 🏗️ MEDIUM PRIORITY

**Symptoms:**
- Section order is hardcoded in `App.tsx`
- Editors can't reorder sections without developer help
- There's a `pageContent.json` file that isn't being used effectively

**Your Task:**
- Make section order driven by data, not code
- Use the `pageContent.json` to control which sections appear and in what order
- Think about how a CMS editor would want to manage this

**Where to look:**
- `App.tsx` (hardcoded component order)
- `src/data/pageContent.json` (unused section ordering data)
- Component registry pattern (create a mapping of types to components)

---

### Issue #4: Accessibility ♿ MEDIUM PRIORITY

**Symptoms:**
- Form inputs lack proper labels
- Keyboard navigation doesn't work correctly
- Screen reader experience is poor

**Your Task:**
- Add proper label associations (htmlFor/id)
- Ensure keyboard navigation works
- Fix any ARIA issues you find

**Where to look:**
- Contact form component
- Label and input associations

---

## Phase 2: Feature Implementation (Choose 1)

Once you've fixed 2-3 issues, implement **ONE** of these features. Choose the one that interests you most.

### Option A: Conditional Section Rendering

**Goal:** Allow sections to be shown/hidden based on simple conditions

**Requirements:**
- Add support for a `showWhen` field in section config
- Example: `"showWhen": { "userType": "premium" }`
- Demonstrate it working with at least one section

**Example use case:** Hide pricing for logged-in users, show different hero for different regions

---

### Option B: Configurable Stats/CTA Section

**Goal:** Create a new reusable section type driven by JSON config

**Requirements:**
- Build a new Stats or CTA section component
- Make it fully configurable via `pageContent.json`
- Add it to the component registry
- No hardcoded content in the component

**Example config:**
```json
{
  "type": "stats",
  "content": {
    "stats": [
      { "value": "10k+", "label": "Happy Customers" },
      { "value": "99.9%", "label": "Uptime" }
    ]
  }
}
```

---

### Option C: Dynamic Form Builder

**Goal:** Make the contact form schema-driven

**Requirements:**
- Read form fields from `pageContent.json`
- Dynamically render inputs based on config
- Support at least: text, email, textarea
- Maintain validation

**Why this matters:** CMS editors should be able to add/remove/reorder form fields without code changes.

---

## Phase 3: Discussion (Final 5-10 minutes)

Be ready to discuss:
- Trade-offs in your solutions
- What you would do differently with more time
- How you approached debugging
- Questions you have about the codebase

---

## Tips for Success

### Debugging Strategy
1. **Start with observation:** Run the app, interact with it, notice problems
2. **Use the tools:** React DevTools, browser DevTools, console logs
3. **Read the code:** Understand before changing
4. **Think aloud:** Explain your thought process

### Time Management
- Don't aim for perfection - working solutions over perfect solutions
- If stuck on one issue for >15 minutes, move to another
- Comment your code to explain key decisions
- Test your changes before moving on

### What We're Evaluating
- **Problem identification:** Can you spot the issues?
- **Debugging approach:** Systematic vs. random trial-and-error
- **Code quality:** Readable, maintainable solutions
- **CMS thinking:** Do you understand editor needs?
- **Communication:** Can you explain your decisions?

### It's Okay To
- Ask clarifying questions
- Look up documentation
- Use AI tools (but be ready to explain the code)
- Not finish everything

### Red Flags
- Making random changes without understanding
- Not testing your fixes
- Over-engineering simple problems
- Ignoring accessibility

---

## Getting Help

If you're stuck:
1. Ask your interviewer for a hint (we have tiered hints ready)
2. Use console.log debugging
3. Check the API_REFERENCE.md for available utilities
4. Review React DevTools output

Good luck! Remember, we're interested in how you think and work, not just the final code.
