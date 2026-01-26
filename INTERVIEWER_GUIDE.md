# SIMCON Live Coding Challenge - Interviewer Guide

**⚠️ INTERNAL DOCUMENT - Do not share with candidates**

This guide provides comprehensive instructions for conducting the live coding interview for the "Software Developer – Frontend & CMS (HubSpot)" role.

---

## Table of Contents

1. [Pre-Interview Preparation](#pre-interview-preparation)
2. [Interview Structure Overview](#interview-structure-overview)
3. [Phase-by-Phase Guide](#phase-by-phase-guide)
4. [The Tiered Hint System](#the-tiered-hint-system)
5. [Time Check Protocols](#time-check-protocols)
6. [Common Scenarios & Responses](#common-scenarios--responses)
7. [Observation Guidelines](#observation-guidelines)
8. [Scoring & Assessment](#scoring--assessment)
9. [Post-Interview Process](#post-interview-process)

---

## Pre-Interview Preparation

### 24 Hours Before

**Review Candidate Background:**
- [ ] Read screening interview notes
- [ ] Review candidate's resume (specific CMS experience?)
- [ ] Note any areas of concern from screening
- [ ] Review their stated experience level (adjust expectations accordingly)

**Technical Setup:**
- [ ] Clone repository and verify it works on your machine (`npm install && npm run dev`)
- [ ] Test that you can access React DevTools extension
- [ ] Prepare screen sharing (Zoom or equivalent)
- [ ] (Optional) Set up screen recording if company policy allows
- [ ] Have [scorecard link] open in another tab

**Materials Ready:**
- [ ] Print or have scorecard open (fillable form)
- [ ] This guide open for reference
- [ ] Notepad/document for evidence-based notes
- [ ] Timer visible (e.g., phone timer or desktop timer app)

### 15 Minutes Before

**Final Checks:**
- [ ] Test your audio and video
- [ ] Close distracting applications
- [ ] Have water ready (you'll be talking for 90 minutes!)
- [ ] Set phone to Do Not Disturb
- [ ] Confirm candidate's Zoom/meeting link

**Mental Preparation:**
- [ ] Review the tasks they'll be working on (re-read `docs/TASKS.md`)
- [ ] Remind yourself: You're assessing process, not perfection
- [ ] Set intention: Create psychological safety, observe objectively
- [ ] Check your own biases (anchoring, affinity, halo/horns - see SIMCON Interview Guide)

---

## Interview Structure Overview

### Timeline At-A-Glance

| Minutes | Phase | Your Role | Key Observables |
|---------|-------|-----------|-----------------|
| 0-5 | Setup & Intro | Guide setup, set tone | Environment issues, initial questions |
| 5-15 | Exploration | Minimal guidance, observe | What they notice, questions they ask, prioritization |
| 15-60 | Debugging & Fixes | Observe, take notes, tiered hints | Debugging approach, communication, technical depth |
| 60-85 | Feature Building | Observe architecture thinking | Design decisions, pragmatism, code quality |
| 85-90 | Wrap-up | Listen, assess meta-cognition | Self-awareness, learning orientation |

### Your Core Responsibilities

**Do:**
- ✅ Create a comfortable, low-pressure environment
- ✅ Observe process, not just outcomes
- ✅ Take specific, evidence-based notes
- ✅ Provide hints when genuinely stuck (tiered system)
- ✅ Encourage thinking aloud
- ✅ Track time and gently guide pacing

**Don't:**
- ❌ Solve problems for them
- ❌ Interrupt their flow unnecessarily
- ❌ Judge harshly for nervousness or minor mistakes
- ❌ Let them spin for more than 5 minutes without intervention
- ❌ Evaluate based on "vibe" instead of evidence
- ❌ Compare to other candidates (score against rubric only)

---

## Phase-by-Phase Guide

## Phase 1: Setup & Introduction (0-5 minutes)

### Objectives
- Verify technical environment works
- Set expectations and tone
- Build rapport and psychological safety

### Opening Script

> "Hi [Name], thanks for joining me today. I'm [Your Name], and I work on [your role/team].
>
> Today we're going to spend about 90 minutes working through a live coding challenge. It's designed to be realistic - similar to the kind of work you'd do on our marketing website team. You'll be debugging some issues and implementing a feature.
>
> A few things to set expectations:
> - **Think aloud** - I'll understand your process better if you narrate what you're thinking. That's actually more important than getting everything perfect.
> - **Ask questions** - Clarifying requirements is part of the job. I'm here to help.
> - **No trick questions** - These are real problems we've faced. There's no "gotcha" moment waiting.
> - **Time pressure is okay** - 90 minutes isn't enough to make everything perfect, and that's by design. We want to see how you prioritize.
>
> Sound good? Any questions before we dive in?"

### Setup Verification Checklist

- [ ] "Can you share your screen now?"
- [ ] "Do you have Node.js installed? Can you run `node --version`?" (Verify 16+)
- [ ] "Navigate to the project folder you cloned"
- [ ] "Run `npm install`" (Watch for errors)
- [ ] "Run `npm run dev`" (Verify app opens in browser)
- [ ] "Can you see the page? Does it look like a marketing website?"
- [ ] "Great! Do you have React DevTools extension installed?" (If not: "Let's install it quickly - you'll need it")

**If Setup Fails:**
- Give 5-10 minutes to troubleshoot
- Common issues: Wrong Node version, npm vs yarn confusion, port conflicts
- If can't resolve: Move to backup plan (CodeSandbox or StackBlitz version if prepared)

### Transition to Exploration

> "Perfect. You've got the app running. Here's what I'd like you to do:
> 1. Take about 5-10 minutes to explore the codebase - click around the app, look at the file structure, get a sense of what's there.
> 2. Then read the `docs/TASKS.md` file - that has the detailed challenge description.
> 3. After you've read it, we'll chat about any questions you have, and then you can start working.
>
> I'll be mostly quiet while you explore, but I'm here if you need anything. Ready?"

**Start timer now.**

---

## Phase 2: Exploration & Planning (5-15 minutes)

### Objectives
- Observe what they notice unprompted
- Assess requirement gathering skills
- Let them formulate a plan

### Your Role: Mostly Silent Observer

**What to Watch For (Take Notes):**

✅ **Positive Signals:**
- Opens multiple files to understand structure
- Reads README and TASKS.md thoroughly
- Runs the app and interacts with it (types in form, resizes window, checks mobile view)
- Opens DevTools (Console, Elements, Profiler)
- Takes notes or makes a priority list
- Identifies issues on their own: "I notice the page is slow when I type in the form"

❌ **Concerning Signals:**
- Starts coding immediately without reading tasks
- Doesn't interact with running app
- Skims documentation quickly
- No systematic exploration (random file clicking)
- Doesn't open DevTools
- Shows frustration with setup or code structure

### Answering Questions

When they finish reading and ask questions:

**Encourage Requirement Clarification:**
- If they ask: "Can I do X?" → "What would you need that for? Walk me through your thinking."
- If they ask: "Should I focus on X or Y first?" → "What's your instinct? How would you prioritize?"
- If they ask about edge cases: "Great question. What do you think makes sense?"

**Do Answer Clearly:**
- Questions about available utilities: "Yes, there's a formValidation utility you can use"
- Questions about what's in scope: "Focus on the tasks in TASKS.md - assume everything else works"
- Questions about time: "You've got about 80 minutes for coding. Use your judgment on pacing."

**Encourage Decision-Making:**
- If they're hesitant: "There's no single right answer here. Go with what makes sense to you."
- If they want permission: "You're the engineer - make the call you think is best."

### Transition to Coding

After ~10 minutes of exploration:

> "Alright, you've had a chance to look around. What's your plan? What are you going to tackle first?"

Let them explain their approach. Take notes on:
- Their priority order
- Their reasoning
- Whether they identified the root causes or just symptoms

> "Sounds good. Go ahead and get started. Remember to think aloud as much as you can - even if it feels awkward, it really helps me understand your process."

---

## Phase 3: Debugging & Fixes (15-60 minutes)

### Objectives
- Assess debugging methodology
- Evaluate technical depth
- Observe communication and collaboration

### Your Role: Active Observer with Strategic Hints

**What to Do:**

**Every 5 Minutes: Take an Evidence Note**

In your notepad, write down specific observations:
- ✅ Good: "15min: Used React Profiler to identify re-render cause. Immediately recognized PageContext as culprit."
- ✅ Good: "23min: Asked 'Should images have explicit dimensions?' Shows CLS awareness."
- ✅ Good: "31min: Stuck on issue for 3 min. Stepped back, googled 'React prevent unnecessary re-renders,' adjusted approach."
- ❌ Concern: "28min: Making random changes to CSS. No clear hypothesis. Hasn't checked Console for errors."
- ❌ Concern: "35min: Stuck for 6 minutes. Silent - not explaining thinking. Looks frustrated."

**Encourage Thinking Aloud:**

If they go silent for 2+ minutes:
- "Can you walk me through what you're working on right now?"
- "What are you thinking?"
- "Talk me through your approach here."

**Let Productive Silence Happen:**
- If they're actively typing and making progress: Don't interrupt
- If they're reading docs or code: Let them focus
- Brief silence (30-60 seconds) while thinking: Totally fine

**Provide Hints When Stuck (Use Tiered System - see Section 4)**

Stuck indicators:
- Same file open for 5+ minutes without progress
- Random changes without clear hypothesis
- Visible frustration (sighing, head shaking)
- Says: "I'm not sure what to do here"

When you see stuck indicators:
1. Wait 1-2 minutes to see if they self-correct
2. Ask: "Where are you stuck? What have you tried?"
3. Provide Tier 1 hint
4. If still stuck after 2-3 minutes: Tier 2
5. If still stuck after Tier 2: Offer to move to different issue

### Issue-Specific Observation Notes

For each issue they work on, note:

**Performance Issue (Form Re-renders):**
- [ ] Did they use React DevTools Profiler?
- [ ] Did they identify PageContext as root cause?
- [ ] What solution did they implement? (Local state? Separate context? useReducer?)
- [ ] Did they verify the fix? (Re-test with Profiler)
- [ ] Can they explain WHY it was slow and WHY their fix works?

**CLS Issue (Images):**
- [ ] Did they understand what CLS is?
- [ ] Did they identify missing width/height as cause?
- [ ] What solution? (Explicit dimensions? aspect-ratio CSS? Responsive approach?)
- [ ] Did they test visually? (Reload page and watch for shift)

**Content Architecture:**
- [ ] Did they understand the goal? (Data-driven section ordering)
- [ ] What approach? (Component registry? Mapping object? Dynamic imports?)
- [ ] Is it maintainable? (Would a non-dev understand the config?)
- [ ] Did they handle unknown section types?

**Accessibility:**
- [ ] Did they test keyboard navigation?
- [ ] What fixes? (Label associations? Tab order? ARIA attributes?)
- [ ] Did they understand semantic HTML?

### Dealing with Wrong Approaches

If they're going down a clearly wrong path:

**Don't immediately correct.** Let them discover issues naturally (within reason).

**After 3-5 minutes of wrong approach:**
- Ask: "Can you explain the trade-offs of this approach?"
- Ask: "What else might you try?"
- Ask: "Have you considered [alternative approach]?"

**Example:**
They're adding `React.memo` everywhere for performance issue.
- Wait 5 minutes.
- Ask: "Why do you think memoization would help here? What's causing the re-renders in the first place?"
- If still insisting: "What if the issue is where the state is stored, not the components themselves?"

### Time Check #1 (30 minutes in)

At the 30-minute mark:

> "Just a heads-up, you're about 30 minutes in - plenty of time left. How are you feeling about progress?"

Let them self-assess. Take note of their self-awareness.

- If on track: "Great, keep going."
- If behind: "What's your priority for the next 30 minutes?"
- If ahead: "Nice! What are you tackling next?"

---

## Phase 4: Feature Implementation (60-85 minutes)

### Objectives
- Assess architectural thinking
- Evaluate component design
- Observe pragmatism and scope management

### Transition to Features

Around minute 60, even if debugging isn't complete:

> "You're at about the 60-minute mark. You've done [positive observation about their debugging work]. Let's shift to the feature implementation phase.
>
> You've got about 25 minutes to work on one of the three feature options. Pick whichever one interests you most. Remember, the goal is a working MVP - we don't expect polish in 25 minutes."

If they resist (want to keep debugging):

> "I appreciate the thoroughness, but breadth is valuable here too. We want to see how you approach building something new. Let's shift gears - you can always come back to debugging if there's time."

### Feature Option Guidance

**If they ask which to choose:**
> "Whichever you find most interesting or feel most confident about. They're all valuable skills to demonstrate."

**If they seem paralyzed by choice:**
> "How about [Option A/B/C]? It's a good demonstration of [relevant skill]."

### Observation Focus

**Architecture & Design:**
- [ ] Did they plan before coding? (Sketch structure, think about data flow)
- [ ] Is the component structure logical?
- [ ] Is data/presentation separated?
- [ ] How do they handle configuration schema?
- [ ] Is it extensible? (Easy to add more options later)

**Code Quality:**
- [ ] Readable variable/function names?
- [ ] Appropriate abstractions?
- [ ] Consistent style?
- [ ] Comments where helpful (but not over-commented)?

**Pragmatism:**
- [ ] Did they build the simplest thing that works first?
- [ ] Or did they over-engineer?
- [ ] Are they managing time well? (Not perfecting early work)
- [ ] Did they make reasonable scope decisions?

**CMS Thinking:**
- [ ] Did they consider editor experience? ("A marketer would configure this by...")
- [ ] Is the config schema clear and understandable?
- [ ] Did they provide defaults or handle empty states?
- [ ] Did they document or comment the config structure?

### Time Check #2 (70 minutes in)

> "You're at 70 minutes - about 15 minutes left for coding. How's it going?"

If they're making good progress:
> "Looking good. Keep going."

If they're struggling or behind:
> "Don't worry about making it perfect. Focus on getting a working version, even if it's simple."

---

## Phase 5: Wrap-Up & Discussion (85-90 minutes)

### Transition Script

> "Alright, let's start wrapping up. We've got about 5 minutes for discussion.
>
> Can you walk me through what you implemented? Show me the main changes you made."

### What to Ask

**For Debugging Work:**
- "Walk me through how you diagnosed [issue]. What was your process?"
- "Why did you choose [solution] over other approaches?"
- "How would you verify this fix in production?" (Tests? Monitoring?)

**For Feature Work:**
- "Explain your architectural approach here."
- "If you had another hour, what would you improve or add?"
- "How would a non-technical person (marketer) use this?"

**Meta-Cognition Questions:**
- "What was the hardest part of this challenge?"
- "What would you do differently if you could start over?"
- "What did you learn or what would you look up after this?"

### Positive Feedback

Give at least 1-2 specific compliments (authentic, not generic):

✅ Good Examples:
- "I really liked how you used the Profiler immediately to diagnose the performance issue. That showed systematic thinking."
- "Your component architecture for the Stats section was clean and extensible. Nice work."
- "You asked great clarifying questions upfront about the content management requirements."

❌ Generic (avoid):
- "You did great!"
- "Nice job!"
- "Good work."

### Closing Script

> "Thank you for your time today. [Specific positive feedback].
>
> Next steps: [Explain your hiring process - e.g., 'We'll debrief internally and get back to you within X days via email.']
>
> Do you have any questions for me about the role, the team, or SIMCON?"

Let them ask questions. Their questions tell you about their priorities and curiosity.

**After their questions:**

> "Thanks again. Best of luck, and we'll be in touch soon!"

**End screen recording if applicable. Stop timer.**

---

## The Tiered Hint System

### Philosophy

**Hints are not failure.** They reveal:
- How candidates handle getting stuck (resourcefulness)
- How they integrate new information (learning speed)
- Whether they can collaborate (receptiveness to feedback)

**Tier Progression:** Start subtle, get more specific only if needed.

### General Guidelines

**When to give a hint:**
- Candidate is visibly stuck (5+ minutes no progress)
- Candidate is going down a clearly wrong path (5+ minutes)
- Candidate explicitly asks for help
- Time pressure (they're running out of time)

**When NOT to give a hint:**
- They're making progress (even if slowly)
- They've only been stuck for 1-2 minutes
- They're actively troubleshooting (reading docs, trying different approaches)
- Brief silence while thinking

**How to deliver hints:**
- Use a Socratic method (ask questions first)
- Frame as collaboration: "Let me share one thought..."
- Don't solve the problem - guide toward solution
- Let them implement - don't dictate code

---

### Issue 1: Performance (Form Re-renders)

**Root Cause:** Form state in PageContext forces entire page to re-render on every keystroke.

**Proper Fix:** Move form state out of PageContext (local state, separate context, or useReducer).

#### Tier 1: Observational Question (Minimal Guidance)

> "I notice you're working on the form performance. What behavior are you trying to change? And what have you observed so far?"

**Goal:** Get them to articulate the problem clearly. Sometimes verbalizing helps them see the solution.

**If they respond:**
- "The page feels slow when typing" → Good, but ask: "Can you measure that? Is there a tool you could use?"
- "Everything re-renders" → Excellent. Follow up: "Why do you think that's happening? Where is the state?"

#### Tier 2: Diagnostic Tool Hint

> "Have you tried using the React DevTools Profiler while typing in the form? That might show you what's re-rendering."

**Goal:** Point them to the tool that reveals the issue visually.

**If they use Profiler:**
- They should see all components flashing (re-rendering) on keystroke
- Ask: "What do you see? Which components are re-rendering?"
- If they notice: "Why would form state cause Header, Footer, etc. to re-render?"

#### Tier 3: Architectural Direction

> "Take a look at where the form state is currently stored. Does the entire page tree need to know about form state? Or could it be more localized?"

**Goal:** Point them toward the PageContext as the problem without explicitly saying it.

**If they find PageContext:**
- Good! Ask: "What could you do differently?"
- If stuck: "What are the options for managing form state in React?"

#### Tier 4: Specific Guidance

> "The issue is that form state is in PageContext, which the entire page consumes. That means any state change triggers a re-render of the entire tree. How could you restructure so only the form knows about form state?"

**Goal:** Explicitly name the problem. Let them implement solution.

**Acceptable Solutions:**
- Move form state to local `useState` in ContactForm
- Create separate FormContext (only ContactForm consumes it)
- Use `useReducer` in ContactForm
- Any approach that isolates form state

**What "Exceeds" looks like:**
- They explain multiple approaches and trade-offs
- They discuss when each approach is appropriate
- They verify the fix with Profiler (show before/after)

---

### Issue 2: CLS (Cumulative Layout Shift)

**Root Cause:** Images load without width/height, causing layout to shift when they appear.

**Proper Fix:** Add explicit dimensions (width/height attributes or aspect-ratio CSS) or use modern loading techniques.

#### Tier 1: Observational Question

> "You mentioned layout shift. Can you show me where it's happening? What do you think typically causes layout shift?"

**Goal:** Get them to think about CLS conceptually.

**If they respond:**
- "Images loading" → Good! Ask: "Why would images cause shift?"
- "I'm not sure" → "Try reloading the page slowly. Watch the hero section. What happens?"

#### Tier 2: Diagnostic Hint

> "Inspect one of the image elements. What attributes do you see? Are there any missing that might help the browser reserve space?"

**Goal:** Get them to notice missing width/height.

**If they find it:**
- "So there's no width or height. What could you add?"
- If they mention dimensions: "Try adding them and reload. Does the shift go away?"

#### Tier 3: Solution Direction

> "Images without dimensions cause CLS because the browser doesn't know how much space to reserve. Look up 'prevent CLS images' - what solutions do you find?"

**Goal:** Point them to documentation or common solutions.

**Common Solutions:**
- Add explicit width/height attributes to `<img>`
- Use aspect-ratio CSS property
- Use srcset for responsive images
- Add skeleton/placeholder with defined height

#### Tier 4: Specific Guidance

> "Add width and height attributes to the img tags. For example: `<img src='...' width='1200' height='600' alt='...' />`. That tells the browser the aspect ratio before the image loads."

**Goal:** Give them the exact fix.

**What "Exceeds" looks like:**
- They use modern techniques (aspect-ratio CSS)
- They implement responsive images (srcset)
- They discuss performance (lazy loading, loading attribute)
- They verify with Lighthouse CLS metric

---

### Issue 3: Content Management Architecture

**Root Cause:** Section order is hardcoded in App.jsx. Marketing can't reorder without code changes.

**Proper Fix:** Render sections dynamically from config data (component registry pattern).

#### Tier 1: Conceptual Question

> "How would you make the section order configurable? Walk me through your thinking."

**Goal:** See if they understand data-driven rendering conceptually.

**If they respond:**
- "Read order from config" → Good! Ask: "How would you map config to components?"
- "I'm not sure" → "How do CMSs like WordPress or HubSpot handle dynamic layouts?"

#### Tier 2: Architecture Hint

> "Right now, sections are hardcoded in App.jsx. Look at pageContent.json - there's already data for sections. How could you use that data to drive what renders?"

**Goal:** Connect the dots between existing data structure and component rendering.

**If they see it:**
- "So you'd loop through the sections array?"
- "How would you map a section type (like 'hero') to the actual component?"

#### Tier 3: Pattern Suggestion

> "Think about creating a mapping between section types and components. Something like an object where keys are section types and values are the components."

**Goal:** Suggest the component registry pattern.

**If they implement:**
- Watch for: Do they handle unknown types gracefully?
- Ask: "What happens if someone adds a new section type that doesn't exist yet?"

#### Tier 4: Code Structure

> "Create an object like this:
> ```javascript
> const COMPONENT_MAP = {
>   'hero': HeroComponent,
>   'features': FeaturesComponent,
>   ...
> }
> ```
> Then in App.jsx, loop through pageContent.sections and render: `COMPONENT_MAP[section.type]`"

**Goal:** Show them the exact pattern.

**What "Exceeds" looks like:**
- They validate section types
- They provide helpful warnings for unknown types
- They discuss how this would integrate with a real CMS
- They consider versioning/migration if sections change

---

### Issue 4: Accessibility

**Root Cause:** Form lacks proper labels, keyboard navigation is broken, no ARIA where needed.

**Proper Fix:** Add explicit labels with `htmlFor`, ensure logical tab order, add ARIA attributes appropriately.

#### Tier 1: Experiential Prompt

> "Try navigating the form using only your keyboard - Tab, Shift+Tab, Enter. What happens? What's the experience like?"

**Goal:** Make them experience the accessibility problem firsthand.

**If they try it:**
- "Can you reach all fields?"
- "Do you know what field you're on?"
- "How would a screen reader user experience this?"

#### Tier 2: Inspection Hint

> "Inspect the form elements in DevTools. How are the labels associated with the inputs? Is there an explicit connection?"

**Goal:** Get them to notice missing or improper label associations.

**If they find issues:**
- "What's the proper way to associate a label with an input?"
- If unsure: "Look up 'accessible form labels' - what's the best practice?"

#### Tier 3: Solution Direction

> "Forms need explicit label associations. In React, that's `<label htmlFor='inputId'>` paired with `<input id='inputId' />`. Try adding that and test keyboard navigation again."

**Goal:** Show them the pattern without writing the code.

**If they implement:**
- "How does it feel now?"
- "What else might help accessibility?" (Hint toward error announcements, required indicators)

#### Tier 4: Specific Fixes

> "Add these:
> 1. Explicit labels with htmlFor matching input IDs
> 2. Required attribute on required fields
> 3. aria-required='true' for screen readers
> 4. aria-describedby for error messages
> 5. Logical tab order (should be automatic if structure is correct)"

**Goal:** List specific fixes.

**What "Exceeds" looks like:**
- They test with a screen reader (NVDA, JAWS, VoiceOver)
- They discuss WCAG levels (A, AA, AAA)
- They ensure error messages are announced
- They implement skip links or other advanced patterns

---

## Time Check Protocols

### Philosophy

Time checks serve multiple purposes:
- Keep candidate on track (they might lose track of time)
- Reduce anxiety (knowing where they stand)
- Force prioritization decisions (valuable signal)
- Prevent one issue from consuming entire session

### Delivery Style

**Calm, supportive tone.** Not: "You're running out of time!" (stressful)

Instead: "Just a heads-up on timing..." (informational)

---

### 30-Minute Check

**Script:**

> "Quick time check - you're about 30 minutes in, so you've got plenty of time left. How are you feeling about progress?"

**Purpose:** Mid-point calibration, reduce anxiety.

**Listen for:**
- Self-awareness: "I think I'm on track" vs "I'm struggling with X"
- Prioritization: "I'm going to finish this then move to Y"
- Confidence level: Calm vs stressed

**Follow-up based on response:**

| Response | Your Reply |
|----------|------------|
| "Good, I'm on track" | "Great, keep going." |
| "I'm stuck on X" | "Would a hint help, or do you want to keep trying?" |
| "I'm not sure if I'm behind" | "You're doing fine. What's your plan for the next 30 minutes?" |

---

### 50-Minute Check (If Behind)

Use this if they're still on their first issue or clearly behind pace.

**Script:**

> "You're at about 50 minutes now. It looks like you're making good progress on [issue], but we also want to see you work on the feature phase.
>
> What do you think - wrap up this issue soon and move on, or keep working on it? There's no wrong answer, just trade-offs."

**Purpose:** Force prioritization decision (valuable assessment signal).

**What "Good" looks like:**
- They make a clear decision with rationale
- "I'll spend 5 more minutes, then move on even if it's not perfect"
- Shows pragmatism and time management

**What "Concerning" looks like:**
- "I need to finish this perfectly before moving on"
- Doesn't acknowledge time trade-off
- Gets defensive or stressed

---

### 65-Minute Check (If Haven't Started Feature)

Use this if they've spent 50 minutes on debugging and haven't started a feature.

**Script:**

> "You're at the 65-minute mark - about 25 minutes left. I'd suggest starting one of the features now, even if the debugging isn't complete.
>
> You can always come back to debugging if there's time, but it's valuable to show how you approach building something new. Which feature interests you?"

**Purpose:** Ensure they have time for feature work (critical assessment dimension).

**Be Firm But Supportive:**
- This isn't a suggestion - guide them to move on
- Reassure: "Your debugging work has shown good skills. Now let's see the building side."

---

### 80-Minute Check

**Script:**

> "You've got about 10 minutes left. Let's start wrapping up soon so we have time to discuss what you've built."

**Purpose:** Signal that coding time is ending.

**If they're in a good stopping point:**
- "Nice! Let's walk through what you did."

**If they're mid-implementation:**
- "Finish the thought you're on, but don't start anything new."
- "What's the state of what you've built so far?"

---

## Common Scenarios & Responses

### Scenario 1: Candidate is Completely Stuck (Spinning for 5+ minutes)

**Indicators:**
- Same file open, no typing or changes
- Clicking around aimlessly
- Sighing, head in hands, visible frustration
- Says: "I'm not sure what to do"

**Response Protocol:**

**Step 1: Acknowledge (30 seconds)**
> "It looks like you've hit a tough spot. Walk me through what you're trying to do and what you've tried so far."

**Listen actively.** Let them explain. Often, explaining helps them see the solution.

**Step 2: Offer Tier 1 Hint (if not unstuck after 2 minutes)**

Use appropriate Tier 1 hint from hint system.

**Step 3: Escalate to Tier 2 (if still stuck after 3 more minutes)**

**Step 4: Offer to Move On (if Tier 2 doesn't help)**
> "This is a tricky one. How about we park this for now and try a different issue? You can come back to it if there's time."

**Note for Scorecard:**
- Document: How stuck they were, what hints were needed, how they responded to hints
- Getting stuck is normal - how they handle it is the assessment

---

### Scenario 2: Candidate is Nervous/Anxious

**Indicators:**
- Apologizing frequently ("Sorry, I'm a bit nervous")
- Shaky voice
- Long pauses before speaking
- Says "I should know this" or "I'm blanking"

**Response Protocol:**

**Normalize it:**
> "It's completely normal to feel some pressure in this setting. Take your time - there's no rush."

**Reduce stakes:**
> "Remember, I'm not looking for perfection. I'm interested in your thinking process, which you're showing me well."

**Encourage:**
> "You're doing fine. Think aloud if it helps - sometimes talking through it makes it clearer."

**Don't:**
- ❌ Say "Don't be nervous" (invalidating)
- ❌ Rush them or pressure them
- ❌ Over-reassure ("You're doing AMAZING!") - feels insincere

**Adjust expectations:**
- Nerves can affect performance (note this in scorecard)
- Score based on what they demonstrate, not what they "could" do
- But: Excessive anxiety that prevents basic work is a concern (communication/collaboration score)

---

### Scenario 3: Candidate is Overconfident/Dismissive

**Indicators:**
- Dismisses requirements: "This isn't really important"
- Doesn't read docs thoroughly: "I don't need to read this"
- Ignores hints: "I know what I'm doing"
- Criticizes codebase: "Whoever wrote this didn't know what they were doing"

**Response Protocol:**

**Let natural consequences teach:**
- Don't argue or defend
- Let them proceed with their approach
- Let them discover issues (e.g., their solution doesn't work)

**Ask probing questions:**
> "What are the trade-offs of this approach?"
> "What might be a reason someone chose to structure it this way?"

**Observe how they handle being wrong:**
- Do they double down?
- Do they adapt and pivot?
- Do they blame external factors?

**Note for Scorecard:**
- Overconfidence itself isn't disqualifying
- Inability to listen, adapt, or collaborate IS
- Score under: Communication & Collaboration, Ownership & Pragmatism

---

### Scenario 4: Candidate Asks to Use AI Tools (Copilot, ChatGPT)

**Response:**

> "Yes, you're welcome to use AI tools like Copilot or ChatGPT. That's realistic - we use them too.
>
> I just ask that you can explain any code you use, whether you wrote it yourself or AI suggested it. And I may ask you to modify AI-generated code to check understanding. Sound good?"

**What to Observe:**

✅ **Positive AI Usage:**
- Uses AI for boilerplate or syntax they've forgotten
- Reads and understands AI suggestions before accepting
- Modifies AI code to fit the specific need
- Can explain what AI-generated code does
- Uses AI to learn ("Let me check what the best practice is")

❌ **Concerning AI Usage:**
- Blindly accepts all AI suggestions without reading
- Cannot explain AI-generated code when asked
- Relies on AI for basic concepts (e.g., "How do I define a function?")
- Gets stuck when AI doesn't solve the problem

**In Scorecard:**
- Note AI usage in "AI Tool Usage" section
- Score based on understanding, not whether they used AI
- Using AI effectively is a skill, not cheating

---

### Scenario 5: Candidate Finishes Early (Before 80 minutes)

This is rare but excellent!

**Response:**

> "Wow, you've made great progress! Since we have some time left, let's do a few things:
> 1. Walk me through your implementation - explain your key decisions.
> 2. [Pick one]:
>    - Implement another feature option
>    - Write a test for one of your fixes
>    - Suggest improvements to the codebase
>    - Refactor something you think could be better
>
> What sounds interesting to you?"

**What "Exceeds" looks like:**
- Eagerly takes on additional challenge
- Provides thoughtful code review of their own work
- Writes a meaningful test (not just a trivial one)
- Shows depth in explanations

---

### Scenario 6: Candidate Makes a Mistake and Realizes It

**Indicators:**
- "Oh wait, this isn't right"
- "Actually, I should do this differently"
- Backtracks and changes approach

**Response:**

**Let them self-correct:**
- Don't interrupt or say "That's wrong"
- Observe HOW they recognize and fix errors
- This is actually a great signal (self-awareness)

**After they fix it, ask:**
> "What made you realize that needed changing?"

**This tests:**
- Debugging ability
- Self-awareness
- Learning agility

**Note for Scorecard:**
- Self-correction is a POSITIVE signal
- Shows: critical thinking, attention to quality, willingness to pivot
- Better than someone who doesn't notice their mistakes

---

## Observation Guidelines

### What to Document

Throughout the interview, take notes in this format:

**Evidence-Based Observation Template:**

```
[Timestamp] - [Competency] - [Observation]

Example:
18min - Debugging - Used React Profiler immediately. Identified PageContext as bottleneck. Said: "All components re-render because they all consume this context."

32min - Communication - Asked: "Should images have explicit dimensions?" Shows CLS awareness. Explained trade-offs between aspect-ratio CSS and explicit width/height.

47min - Problem Solving - Stuck for 5 minutes on content architecture. Gave Tier 2 hint (component mapping). Immediately understood and implemented registry pattern.

65min - Code Quality - Feature component well-structured. Clear prop types in comments. Sensible defaults provided.
```

### Note-Taking Categories

**Technical Execution:**
- Tools used (DevTools, Profiler, Console)
- Debugging approach (systematic vs random)
- Code quality (naming, structure, readability)
- Solutions implemented (describe briefly)

**Communication:**
- Questions asked (especially requirement clarification)
- How they explained thinking
- Response to hints/feedback
- Ability to articulate trade-offs

**Process:**
- Prioritization decisions
- Time management
- How they handled getting stuck
- Pragmatism vs perfectionism

**CMS Thinking:**
- Editor experience mentions
- Configurability decisions
- Content/presentation separation
- Schema design quality

### Bias Reminders

Review these before scoring:

**Anchoring:** Don't let first impression define entire assessment
**Halo/Horns:** One great (or poor) moment doesn't define everything
**Affinity:** Score against rubric, not "Would I want to get coffee with them?"
**Recency:** Weight entire session, not just the ending
**Contrast:** Compare to standard (the "3" anchor), not other candidates

---

## Scoring & Assessment

### When to Score

**NOT during the interview** - Focus on observation and note-taking

**Immediately after (within 30 minutes)** - While memory is fresh

### Scoring Process

1. **Review your notes** (read through all evidence)
2. **Score each competency individually** (don't jump to overall impression)
3. **Write specific evidence for each score** (in scorecard)
4. **Identify red flags and green flags** (specific behaviors)
5. **Determine overall recommendation** (Strong Yes / Lean Yes / Lean No / Strong No)

### Competency Scoring Reference

For each competency, ask:

**Score 3 (Meets Expectations):**
- Would a mid-level engineer at SIMCON perform at this level?
- Did they demonstrate competence independently?
- Is the work quality acceptable for production (with code review)?

**Score 4 (Exceeds Expectations):**
- Did they demonstrate mastery or unusual insight?
- Would they elevate the team in this area?
- Did they go notably beyond expectations?

**Score 2 (Partially Meets):**
- Notable gaps, but potentially addressable with time/mentorship?
- Below bar for independent work?
- Needed significant guidance?

**Score 1 (Does Not Meet):**
- Significant concerns about fundamental competence?
- Would require substantial training/support?
- Major gap relative to role requirements?

### Gating Competencies

Remember from SIMCON Interview Guide:

**B1. Communication & Collaboration** and **B2. Ownership & Pragmatism** are gating.

If either scores ≤2, treat as serious hiring risk regardless of technical scores.

In a small team without layers of management:
- Cannot afford communication breakdowns
- Cannot afford people who wait to be told what to do

### Red Flags (Auto-Document These)

If you observe any of these, document specifically:

🚩 **Technical:**
- Cannot write basic code without significant help
- Fundamental misunderstanding of React/JavaScript
- Cannot debug systematically (only random trial-and-error)
- No awareness of performance, accessibility, or testing

🚩 **Process:**
- Doesn't ask ANY clarifying questions
- Cannot accept feedback (defensive)
- Over-engineers trivially simple problems
- Cannot articulate trade-offs

🚩 **Communication:**
- Cannot explain their own code
- Dismissive of requirements or suggestions
- Blames others (tools, setup, previous developers)
- Shows frustration or gives up quickly

### Green Flags (Also Document These)

✅ **Technical:**
- Proactively uses appropriate tools
- Identifies root causes, not just symptoms
- Writes tests or discusses testing unprompted
- Suggests improvements beyond requirements

✅ **Process:**
- Asks clarifying questions before coding
- Manages time effectively
- Self-corrects without prompting
- Comfortable saying "I don't know"

✅ **Communication:**
- Thinks aloud naturally
- Explains trade-offs clearly
- Receptive to feedback
- Genuinely curious (asks "Why?")

---

## Post-Interview Process

### Immediately After (Within 30 Minutes)

**Do NOT discuss with other interviewers yet** (to avoid anchoring).

**Complete the scorecard independently:**

1. Open the [scorecard link]
2. Fill out each section:
   - **Section A:** Technical Competencies (A1-A6)
   - **Section B:** Process & Mindset (B1-B3)
   - **Section C:** SIMCON Values Alignment
   - **Section D:** AI Tool Usage
   - **Section E:** Red Flags & Green Flags
   - **Section F:** Summary & Recommendation

3. For each score, provide **specific evidence**:
   - Quote what they said
   - Describe what they did
   - Reference specific code or decisions
   - Note timestamps from your notes

4. Write overall recommendation with reasoning

### Scorecard Quality Check

Before submitting, verify:

- [ ] Every competency has a score (or N/A if not assessed)
- [ ] Every score has specific evidence (not "seemed good")
- [ ] Red flags and green flags are documented with examples
- [ ] Overall recommendation has clear reasoning
- [ ] AI usage is documented (if applicable)
- [ ] You completed independently (didn't discuss yet)

### Debrief (If Multiple Interviewers)

**Only AFTER all scorecards are completed:**

1. Each interviewer shares scores and supporting evidence
2. Discuss any significant disagreements (2+ point differences)
3. Identify patterns across observations
4. Make final hiring decision based on evidence

**Debrief Protocol:**
- Start with evidence, not conclusions
- Ask: "What would change your score?"
- Return to rubric definitions
- Don't average scores - align on what actually happened

---

## Interviewer Self-Check

After completing several interviews, reflect:

**Calibration Check:**
- Are your scores consistent with other interviewers?
- Are you scoring too harshly or too leniently?
- Are you using the full range (1-4) or clustering around 3?

**Bias Check:**
- Do candidates from certain backgrounds score differently?
- Are you over-weighting certain competencies?
- Are you being influenced by non-job-relevant factors?

**Process Check:**
- Are you providing enough time for each phase?
- Are your hints helping or solving?
- Are candidates feeling comfortable or pressured?

---

## FAQ

**Q: What if the candidate's setup doesn't work?**
A: Give 10 minutes to troubleshoot. If still broken, use backup plan (CodeSandbox/StackBlitz). Note in scorecard separately - don't penalize for environment issues.

**Q: What if they finish all tasks in 60 minutes?**
A: Great! Ask them to implement another feature, write tests, or refactor something. Use remaining time for deeper technical discussion.

**Q: What if they don't finish any feature?**
A: Not disqualifying if debugging work was strong. Note in scorecard. Ask them to describe how they would have implemented a feature (architecture discussion).

**Q: Can I give them the answer if they're really stuck?**
A: Only as a last resort (Tier 4 hint). Better to move to a different task. Getting stuck is normal; how they handle it is the signal.

**Q: What if they use a very different approach than expected?**
A: Totally fine! Assess the approach on its merits. Multiple solutions are valid. Ask them to explain their reasoning.

**Q: Should I correct typos or syntax errors?**
A: No - let them debug. If it's preventing progress after 5 minutes, you can point it out: "Check line X - there might be a typo."

**Q: What if they want to use TypeScript instead of JavaScript?**
A: Allow it if they prefer. Don't penalize for using JS or TS.

**Q: How much should I talk during the session?**
A: Minimal. Observe > Intervene. Encourage thinking aloud, but don't interrupt flow. Strategic questions and hints only.

---

## Appendix: Quick Reference

### Time Checks

- **30 min:** "You're about 30 minutes in - plenty of time left. How are you feeling?"
- **50 min (if behind):** "50 minutes in. Thinking about wrapping up debugging soon to move to features?"
- **65 min (if no feature yet):** "65 minutes - let's shift to feature work now."
- **80 min:** "About 10 minutes left - let's start wrapping up."

### Hint Tiers (When Stuck)

1. **Tier 1:** Ask questions, get them talking
2. **Tier 2:** Point to tool or resource
3. **Tier 3:** Suggest direction or pattern
4. **Tier 4:** Specific guidance (last resort)

### Evidence Template

```
[Timestamp] - [Competency] - [Specific Observation]
```

### Red Flag Keywords

- "Whoever wrote this..."
- "This is dumb/stupid..."
- "I don't care about [requirement]"
- *Defensiveness when given feedback*
- *Cannot explain own code*

### Green Flag Keywords

- "I don't know, but I'd look up..."
- "Let me think about trade-offs..."
- "Would it make sense to...?"
- "How would a marketer use this?"
- *Asks clarifying questions*
- *Self-corrects*

---

**Document Version:** 1.0
**Last Updated:** 2026-01-26
**For questions:** Contact Technical Hiring Team

---

*This guide is confidential and for internal use only.*
