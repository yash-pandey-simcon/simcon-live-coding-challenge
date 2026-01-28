# Your Mission

## Phase 1: Fix Critical Issues (45 min)

Explore the codebase and fix **2-3 issues** you find. The site works but has intentional problems.

### Things to Look For

**Performance**
- Does the page feel responsive everywhere?
- Are there unnecessary re-renders?

**Visual/Layout**
- Does everything look balanced and aligned?
- How does the page behave on mobile?
- Do images load smoothly?

**Accessibility**
- Can you navigate using only the keyboard?
- Do form elements work correctly?
- Is the contrast sufficient?

**Code Quality**
- Are there console warnings?
- Is the code well-structured?

**Data Fetching & Async**
- Does search/filtering feel responsive?
- Are there race conditions in data loading?
- How are errors handled?

---

## Phase 2: Build a Feature (30 min)

Pick **ONE** feature to implement:

### Option A: Conditional Section Visibility

Make sections show/hide based on conditions (like user type or region).

```json
{
  "type": "pricing",
  "showWhen": { "userType": "free" }
}
```

### Option B: New Stats Section

Create a configurable Stats component driven entirely by JSON.

```json
{
  "type": "stats",
  "content": {
    "items": [
      { "value": "10k+", "label": "Customers" }
    ]
  }
}
```

### Option C: Schema-Driven Form

Make the contact form configurable via JSON so editors can add/remove fields.

---

## Phase 3: Discussion (10 min)

Be ready to discuss:
- Trade-offs in your solutions
- What you'd do differently with more time
- How you approached debugging

---

## Resources

- [API_REFERENCE.md](API_REFERENCE.md) - Available utilities
- [HINTS.md](HINTS.md) - Tiered hints if you get stuck
- Your interviewer - Ask questions!

---

## Tips

- **Observe first** - Run the app, interact with it, notice problems
- **Use DevTools** - React DevTools and browser DevTools are your friends
- **Test your fixes** - Verify changes work before moving on
- **Think aloud** - Explain your thought process
- **Ask for hints** - We have tiered hints ready if you're stuck

Good luck!
