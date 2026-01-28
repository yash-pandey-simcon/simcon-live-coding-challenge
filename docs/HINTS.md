# Hints for Common Issues

This file contains hints to help guide your debugging process. Try to solve problems on your own first, but use these hints if you get stuck.

**Philosophy:** These hints teach you *how to think* about problems, not what the answer is. If you need more specific guidance, ask your interviewer.

---

## Issue #1: Performance - Form Input Lag

### Tier 1: What to Observe
- What behavior feels wrong?
- Which parts of the page seem to update when you type?
- Is the lag consistent or intermittent?

### Tier 2: How to Investigate
- Open React DevTools Profiler
- Record a session while typing in the form
- Look at which components re-render and how often
- Check the flamegraph for expensive operations

---

## Issue #2: Visual Layout Issues

### Tier 1: What to Observe
- Scroll through the entire page slowly
- Do all sections feel visually balanced?
- Are there any elements that look squished or stretched?
- How do images appear as they load?

### Tier 2: How to Investigate
- Use DevTools to throttle your network (Fast 3G)
- Watch the page load in slow motion
- Inspect elements - what CSS properties are applied?
- Check for fixed dimensions vs. responsive units

---

## Issue #3: Content Architecture

### Tier 1: What to Observe
- How does the app decide which sections to show?
- Where is section data stored?
- If a marketer wanted to reorder sections, what would they need to change?

### Tier 2: How to Investigate
- Open `App.tsx` - how are components rendered?
- Open `pageContent.json` - what data is available?
- Are there any fields in the JSON that seem unused?

---

## Issue #4: Accessibility

### Tier 1: What to Observe
- Navigate the entire page using only the Tab key
- Can you always see which element is focused?
- Click on form labels - what happens?
- Try increasing your browser's text zoom to 200%

### Tier 2: How to Investigate
- Use DevTools to inspect form elements
- Check for `htmlFor` on labels and matching `id` on inputs
- Look for `outline: none` in CSS (a common anti-pattern)
- Check color contrast ratios

---

## Issue #5: Data Fetching & Search

### Tier 1: What to Observe
- When you type in a search field, watch the network tab
- Type quickly, then stop - what happens?
- Type something, then immediately clear it - is the result correct?

### Tier 2: How to Investigate
- Add console.log statements to see when API calls fire
- Check for cleanup functions in useEffect
- Understand when effects run and re-run

---

## Issue #6: Error Handling

### Tier 1: What to Observe
- What happens when something goes wrong?
- Does one broken piece crash the entire page?
- Are error messages helpful to users?

### Tier 2: How to Investigate
- Check the console for errors/warnings
- Look for try/catch blocks or error boundaries
- Test what happens with malformed data

---

## Issue #7: Interactive Elements

### Tier 1: What to Observe
- Click on interactive elements - do they respond as expected?
- Does the visual state match the actual state?
- Are loading states shown appropriately?

### Tier 2: How to Investigate
- Use React DevTools to inspect component state
- Check if state changes are reflected in the UI
- Look for disconnects between state and className/styling

---

## Feature Challenges

### Conditional Rendering

**Tier 1: Design Questions**
- How would you represent "show this section only to free users" in JSON?
- Where should the condition evaluation logic live?
- How do you keep it simple for non-developers to configure?

**Tier 2: Architecture Considerations**
- Look at the existing `showWhen` fields in pageContent.json
- Check what user context data is already available
- Think about how conditions compose (AND vs OR logic)

### Nested Content Blocks

**Tier 1: Design Questions**
- How do block editors (like Notion or WordPress Gutenberg) structure content?
- What happens when a container can hold other containers?
- How do you render something you don't know the depth of?

**Tier 2: Architecture Considerations**
- Think about recursive patterns
- How do you handle unknown block types gracefully?
- What prevents infinite nesting?

---

## General Debugging Approach

1. **Observe** - Interact with the app and notice what feels wrong
2. **Hypothesize** - Form a theory about what might cause it
3. **Investigate** - Use DevTools to gather evidence
4. **Test** - Make a small change and verify the result
5. **Explain** - Can you articulate why your fix works?

---

## When Stuck

1. Read error messages carefully - they often point to the issue
2. Simplify - test one small change at a time
3. Talk through your thinking out loud
4. Ask your interviewer for guidance

**Remember:** We're evaluating how you approach problems, not expecting you to know everything instantly. It's completely fine to ask for help!

---

## Resources

- React Docs: https://react.dev
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- Web.dev Performance Guide: https://web.dev/performance/
- MDN ARIA: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA
