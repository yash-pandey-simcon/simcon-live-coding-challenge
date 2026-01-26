# SIMCON Live Coding Challenge - Implementation Plan

## Executive Summary

This document outlines the complete implementation plan for SIMCON's Frontend/CMS Live Coding Challenge. The challenge is designed to assess candidates for the "Software Developer – Frontend & CMS (HubSpot)" role through a realistic, 90-minute coding session that tests CMS thinking, performance optimization, and frontend fundamentals.

**Key Design Principles:**
- ✅ Tests CMS patterns without being HubSpot-specific
- ✅ Realistic marketing website scenario (not algorithmic puzzles)
- ✅ Progressive difficulty (debugging → feature implementation)
- ✅ Maps directly to SIMCON scorecard criteria
- ✅ AI-resistant but allows AI usage with understanding
- ✅ Fair to candidates with diverse CMS backgrounds

---

## Table of Contents

1. [Challenge Overview](#challenge-overview)
2. [Repository Structure](#repository-structure)
3. [Pre-Built vs Candidate Implementation](#pre-built-vs-candidate-implementation)
4. [Task Definitions](#task-definitions)
5. [Timeline & Pacing](#timeline--pacing)
6. [Assessment Mapping](#assessment-mapping)
7. [Technical Setup](#technical-setup)
8. [Interviewer Materials](#interviewer-materials)
9. [Implementation Checklist](#implementation-checklist)

---

## 1. Challenge Overview

### Scenario

**"Marketing Site Performance & Architecture Sprint"**

Candidate receives a realistic marketing website codebase (similar to SIMCON's actual site) built with React. The site has several pre-seeded issues and needs feature enhancements. This mirrors real work: improving and extending existing codebases rather than building from scratch.

### Core Objectives

**For the Candidate:**
- Fix critical performance and accessibility issues
- Implement content management patterns
- Build editor-friendly, configurable components
- Demonstrate CMS thinking and frontend fundamentals

**For the Interviewer:**
- Assess debugging methodology (systematic vs random)
- Evaluate CMS architecture understanding
- Test performance and accessibility awareness
- Observe communication and problem-solving process

### Why This Approach Works

**Based on Industry Research (Vercel, Contentful, GetYourGuide):**
- ✅ **60% debugging, 40% building** - Most effective split for revealing skills
- ✅ **Existing codebase** - Tests code reading (critical but often untested skill)
- ✅ **Multiple paths to success** - Reveals decision-making priorities
- ✅ **Real patterns from actual work** - Predictive of job performance
- ✅ **Progressive challenge** - Accommodates mid-level and senior candidates

**Alignment with SIMCON Values:**
- **Ship Fast, Safely** - Architecture decisions that enable velocity
- **Editor-Friendly Blocks** - CMS-first thinking throughout
- **Performance Literacy** - Core Web Vitals issues built-in
- **Accessibility by Default** - A11y problems to identify and fix

---

## 2. Repository Structure

### Folder Structure

```
simcon-live-coding-challenge-frontend/
│
├── README.md                          # Candidate-facing setup and overview
├── package.json                       # Dependencies configured
├── vite.config.js                     # Pre-configured build
├── .prettierrc                        # Code style enforced
├── .gitignore
│
├── public/
│   ├── design-reference/              # Design mockups for reference
│   │   ├── desktop-home.png           # Desktop design
│   │   ├── mobile-home.png            # Mobile design
│   │   ├── design-specs.md            # Spacing, colors, fonts
│   │   └── style-guide.md             # Brand guidelines
│   │
│   └── images/                        # Image assets (some without dimensions - CLS issue)
│       ├── hero-image.jpg
│       ├── feature-1.jpg
│       ├── feature-2.jpg
│       ├── feature-3.jpg
│       ├── testimonial-1.jpg
│       └── logo.svg
│
├── src/
│   ├── main.jsx                       # Entry point
│   ├── App.jsx                        # Root component (uses problematic context)
│   ├── index.css                      # Global styles
│   │
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx             # Navigation header
│   │   │   └── Header.module.css
│   │   │
│   │   ├── Hero/
│   │   │   ├── Hero.jsx               # Hero section (has CLS issue with images)
│   │   │   └── Hero.module.css
│   │   │
│   │   ├── Features/
│   │   │   ├── Features.jsx           # Features grid section
│   │   │   └── Features.module.css
│   │   │
│   │   ├── Testimonials/
│   │   │   ├── Testimonials.jsx       # Customer testimonials
│   │   │   └── Testimonials.module.css
│   │   │
│   │   ├── Pricing/
│   │   │   ├── Pricing.jsx            # Pricing table
│   │   │   └── Pricing.module.css
│   │   │
│   │   ├── ContactForm/
│   │   │   ├── ContactForm.jsx        # PROBLEMATIC - causes re-renders
│   │   │   └── ContactForm.module.css
│   │   │
│   │   └── Footer/
│   │       ├── Footer.jsx             # Page footer
│   │       └── Footer.module.css
│   │
│   ├── context/
│   │   └── PageContext.jsx            # PROBLEM SOURCE - holds all state including form
│   │
│   ├── data/
│   │   ├── pageContent.json           # CMS-style content data
│   │   └── schema.md                  # Documentation of data structure
│   │
│   ├── utils/
│   │   ├── formValidation.js          # Form validation helpers
│   │   └── api.js                     # Mock API for form submission
│   │
│   └── hooks/
│       └── useFormState.js            # (Empty - candidate might create this)
│
├── docs/
│   ├── TASKS.md                       # Detailed task descriptions
│   ├── API_REFERENCE.md               # Available utilities and APIs
│   └── HINTS.md                       # Hints if candidate gets stuck
│
└── tests/                             # (Optional: Example test file)
    └── example.test.jsx
```

### Key Files Explained

**For Candidates:**

| File | Purpose | State |
|------|---------|-------|
| `README.md` | Setup instructions, challenge overview | ✅ Complete |
| `docs/TASKS.md` | Detailed task breakdown with acceptance criteria | ✅ Complete |
| `docs/API_REFERENCE.md` | Documentation of available utilities | ✅ Complete |
| `docs/HINTS.md` | Tiered hints for when stuck | ✅ Complete |
| `src/data/pageContent.json` | Simulates CMS content data | ✅ Complete |
| `public/design-reference/` | Design mockups and specifications | ✅ Complete |

**Internal (Not in Repository):**

| File | Purpose | Location |
|------|---------|----------|
| `INTERVIEWER_GUIDE.md` | Comprehensive interviewer playbook | Notion (linked in README for internal use) |
| `IMPLEMENTATION_PLAN.md` | This document - technical implementation plan | Internal docs |

---

## 3. Pre-Built vs Candidate Implementation

### The 40/60 Split (Industry Best Practice)

Based on research from GetYourGuide, Vercel, and Contentful, the optimal balance is:
- **40% Pre-Built** - Eliminates setup friction, shows professional practices
- **60% Candidate Work** - Meaningful demonstration of job-relevant skills

### Pre-Built (40%) - What's Ready to Use

**Build & Development Tools:**
- ✅ Vite configured with React + Fast Refresh
- ✅ ESLint + Prettier configured
- ✅ CSS Modules support
- ✅ Import path aliases (@/components, @/utils)
- ✅ Dev server with hot reload

**Component Library Basics:**
- ✅ All major sections scaffolded (Header, Hero, Features, Testimonials, Pricing, ContactForm, Footer)
- ✅ CSS modules for each component
- ✅ Responsive utilities (container, grid classes)
- ✅ Basic styling applied (matches design roughly but needs polish)

**Data Layer:**
- ✅ `pageContent.json` with realistic CMS-style data structure
- ✅ Mock API for form submission
- ✅ Form validation utilities (basic)

**Documentation:**
- ✅ Clear README with setup steps
- ✅ Task breakdown with acceptance criteria
- ✅ API reference for utilities
- ✅ Design specifications

**Pre-Seeded Issues (Critical for Assessment):**

1. **Performance Issue:** Form causes full page re-render on every keystroke
   - Root cause: Form state in PageContext forces entire tree to re-render
   - Location: `src/context/PageContext.jsx` + `src/components/ContactForm/ContactForm.jsx`

2. **CLS Issue:** Images load without dimensions
   - Root cause: `<img>` tags missing width/height attributes
   - Location: `src/components/Hero/Hero.jsx` and other image components

3. **Content Management Architecture:** Section order is hardcoded
   - Root cause: Components hardcoded in `App.jsx`, not data-driven
   - Location: `src/App.jsx`

4. **Accessibility Issue:** Form not keyboard navigable
   - Root cause: Missing labels, improper focus management, no ARIA
   - Location: `src/components/ContactForm/ContactForm.jsx`

5. **Responsive Design Issues:** Mobile breakpoints missing or incorrect
   - Location: Various CSS module files

### Candidate Implements (60%) - Core Assessment Areas

**Phase 1: Critical Fixes (45 minutes)**

Candidates must identify and fix 2-3 of these issues:

**Issue 1: Performance (Critical)**
- Identify why form input causes page re-renders
- Restructure state management (move form state out of PageContext)
- Implement solution (local state, useReducer, or separate context)
- Verify fix (React DevTools Profiler)

**Issue 2: CLS (High Priority)**
- Understand what CLS is and why it matters
- Add dimensions to images (explicit width/height or aspect-ratio CSS)
- Implement responsive image approach (srcset or modern patterns)
- Consider loading attribute and lazy loading

**Issue 3: Content Architecture (Medium Priority)**
- Redesign to render sections from data (data-driven architecture)
- Create component registry or mapping
- Allow dynamic section ordering via configuration
- Ensure unknown section types handled gracefully

**Issue 4: Accessibility (Medium Priority)**
- Add proper form labels (explicit `<label>` with `for` attribute)
- Implement keyboard navigation (tab order, focus management)
- Add ARIA labels where appropriate (but prefer semantic HTML)
- Ensure form validation errors are announced

**Phase 2: Feature Implementation (25 minutes)**

Choose ONE to implement:

**Option A: Conditional Content Rendering**
- Add config-driven show/hide logic for sections
- Example: `"showWhen": { "userType": "enterprise" }`
- Tests: Data structure design, conditional logic, CMS thinking

**Option B: Configurable Component**
- Build new section (e.g., "Call-to-Action" or "Stats") driven by JSON schema
- Define schema, implement component, make it editor-friendly
- Tests: Component architecture, configuration design

**Option C: Dynamic Form Builder**
- Make form schema-driven instead of hardcoded
- Define JSON schema for form fields
- Render form dynamically from schema
- Tests: Data-driven architecture, form handling

**Phase 3: Discussion (10 minutes)**
- Walk through decisions and trade-offs
- Discuss what they'd do with more time
- How they'd test changes
- How they'd make it more editor-friendly

---

## 4. Task Definitions

### Task Structure Overview

Tasks are presented in a **progressive discovery** format:

1. **Candidate first explores the codebase** (10 min self-guided)
2. **Then reads the task document** (docs/TASKS.md)
3. **Clarifies requirements with interviewer** (asks questions)
4. **Works through tasks in priority order** (their choice or guided)

### Task Document Format (docs/TASKS.md)

```markdown
# Live Coding Challenge: Marketing Site Sprint

## Context

You've joined the marketing website team at SIMCON. The site is built with React and serves content similar to a CMS. Your team lead has identified several issues that need addressing before the next release.

## Your Mission

You have approximately 90 minutes to:
1. **Triage:** Identify and prioritize the issues (10 min)
2. **Fix Critical Issues:** Debug and resolve 2-3 problems (45 min)
3. **Build a Feature:** Implement one enhancement (25 min)
4. **Review:** Walk through your changes (10 min)

---

## Phase 1: Critical Fixes (45 minutes)

### Issue Discovery

Run the application (`npm run dev`) and explore the codebase. You'll notice several problems. Your task is to identify them, prioritize, and fix the most critical ones.

**Known Issues (in priority order suggested by the team):**

#### 🔴 Critical: Performance Issue
**Symptoms:** The page feels sluggish when typing in the contact form. Every keystroke seems to trigger something heavy.

**Acceptance Criteria:**
- [ ] Typing in form inputs is smooth and responsive
- [ ] Other page sections don't re-render when form state changes
- [ ] Solution maintains form functionality (validation, submission)

**Hints (Only read if stuck):**
- Check React DevTools Profiler while typing
- Look at where form state is stored
- Consider: Does the entire page need to know about form state?

---

#### 🟠 High Priority: Cumulative Layout Shift (CLS)
**Symptoms:** When the page loads, images appear and cause content to jump around. This is bad for Core Web Vitals and user experience.

**Acceptance Criteria:**
- [ ] Images load without causing layout shift
- [ ] Page maintains visual stability during load
- [ ] Solution works responsively (mobile and desktop)

**Hints (Only read if stuck):**
- Inspect image elements - what attributes are missing?
- Research: What causes CLS and how to prevent it?
- Consider: aspect-ratio CSS property or explicit dimensions

---

#### 🟡 Medium Priority: Content Management Architecture
**Symptoms:** Marketing team wants to reorder page sections without code changes. Currently, section order is hardcoded.

**Acceptance Criteria:**
- [ ] Sections render in order specified by data configuration
- [ ] Changing order in config immediately reflects in UI
- [ ] Unknown section types are handled gracefully (don't crash)

**Hints (Only read if stuck):**
- Check: How are sections currently rendered in App.jsx?
- Think: How do CMSs like WordPress or HubSpot handle dynamic layouts?
- Consider: Component registry or mapping object pattern

---

#### 🟡 Medium Priority: Accessibility
**Symptoms:** Form is not keyboard navigable. Screen reader users would struggle.

**Acceptance Criteria:**
- [ ] All form inputs have proper labels
- [ ] Tab order is logical
- [ ] Error messages are announced to screen readers
- [ ] Form can be completed without a mouse

**Hints (Only read if stuck):**
- Try navigating the form with only keyboard (Tab, Enter)
- Inspect form elements - are labels properly associated?
- Research: WCAG form accessibility guidelines

---

## Phase 2: Feature Implementation (25 minutes)

Choose **ONE** of these features to implement:

### Option A: Conditional Content Rendering

**User Story:** As a marketer, I want to show/hide sections based on user attributes so I can personalize content.

**Requirements:**
- Add a `showWhen` property to section configuration
- Example: `"showWhen": { "region": "EU" }` or `"showWhen": { "plan": "enterprise" }`
- Sections without condition always show
- For this exercise, hardcode user attributes (e.g., `const user = { region: "US", plan: "free" }`)

**Acceptance Criteria:**
- [ ] Sections with matching conditions render
- [ ] Sections with non-matching conditions don't render
- [ ] Sections without conditions always render
- [ ] Solution is easy for non-devs to understand and configure

---

### Option B: Configurable Component

**User Story:** As a marketer, I want a flexible "Stats" section I can configure without code.

**Requirements:**
- Create a new Stats component that displays key metrics
- Make it configurable via JSON (data, layout options, styling options)
- Example config:
  ```json
  {
    "type": "stats",
    "title": "Our Impact",
    "layout": "grid", // or "row"
    "stats": [
      { "value": "1000+", "label": "Customers" },
      { "value": "99.9%", "label": "Uptime" },
      { "value": "24/7", "label": "Support" }
    ]
  }
  ```

**Acceptance Criteria:**
- [ ] Stats render from JSON configuration
- [ ] Layout options work (grid vs row)
- [ ] Component is responsive
- [ ] Easy for marketers to configure (clear schema)

---

### Option C: Dynamic Form Builder

**User Story:** As a marketer, I want to customize form fields without developer help.

**Requirements:**
- Make the contact form schema-driven
- Define JSON schema for form fields
- Example:
  ```json
  {
    "fields": [
      { "name": "name", "type": "text", "label": "Full Name", "required": true },
      { "name": "email", "type": "email", "label": "Email", "required": true },
      { "name": "company", "type": "text", "label": "Company", "required": false },
      { "name": "message", "type": "textarea", "label": "Message", "required": true }
    ]
  }
  ```

**Acceptance Criteria:**
- [ ] Form renders from schema
- [ ] Required validation works
- [ ] Different input types supported (text, email, textarea)
- [ ] Accessible (labels, ARIA)

---

## Phase 3: Review & Discussion (10 minutes)

Be prepared to:
- Walk through your implementation decisions
- Explain trade-offs you made
- Discuss what you'd improve with more time
- Explain how you'd test your changes
- Describe how you'd make it even more editor-friendly

---

## Available Resources

- **Design Reference:** See `public/design-reference/` for mockups and specs
- **API Documentation:** See `docs/API_REFERENCE.md` for available utilities
- **Hints:** See `docs/HINTS.md` if you get stuck (tiered hints available)
- **Your Interviewer:** Ask questions! Clarifying requirements is part of the job.

---

## Evaluation Criteria

You'll be assessed on:
- **Problem Understanding:** Do you ask clarifying questions? Identify root causes?
- **Code Quality:** Is your code readable, maintainable, and well-structured?
- **Testing Awareness:** Do you think about edge cases and testability?
- **Debugging Approach:** Is your debugging systematic or random?
- **Architecture Thinking:** Do you make sound technical decisions?
- **Technical Knowledge:** Frontend fundamentals, performance, accessibility
- **Communication:** Can you explain your thinking clearly?
- **Ownership:** Do you take initiative and make pragmatic decisions?
- **Learning:** How do you handle unknowns and feedback?

---

## Tips for Success

✅ **Do:**
- Ask clarifying questions before coding
- Think aloud while working
- Start with the simplest solution that works
- Prioritize ruthlessly (you can't fix everything in 90 minutes)
- Say "I don't know" when you don't - that's completely fine!
- Use the provided utilities and components
- Check the design reference for visual specs

❌ **Don't:**
- Try to fix everything perfectly
- Get stuck on one issue for too long (move on, come back later)
- Hesitate to ask for hints if stuck
- Feel pressure to use fancy patterns if simple works
- Worry about production-readiness (this is an assessment, not a PR)

---

## Getting Started

1. Read this document fully
2. Explore the codebase (10 minutes)
3. Run the app and identify issues
4. Ask your interviewer any clarifying questions
5. Begin working!

Good luck! 🚀
```

---

## 5. Timeline & Pacing

### 90-Minute Structure (Research-Backed)

Based on GetYourGuide, Vercel, and Contentful practices, this structure maximizes assessment signal:

| Time | Phase | Duration | Activities | Interviewer Role |
|------|-------|----------|------------|------------------|
| **0-5 min** | Setup & Intro | 5 min | • Verify environment<br>• Run `npm install && npm run dev`<br>• Quick codebase orientation | • Ensure setup works<br>• Point out key folders<br>• Set expectations |
| **5-15 min** | Exploration & Planning | 10 min | • Candidate explores code<br>• Reads task document<br>• Asks clarifying questions<br>• Decides priority order | • Answer questions<br>• Observe what they notice<br>• Note their questions |
| **15-60 min** | Core Work: Debugging & Fixes | 45 min | • Fix 2-3 critical issues<br>• Candidate leads, interviewer observes<br>• Think-aloud encouraged | • Observe process<br>• Take notes<br>• Provide hints if stuck (see guide)<br>• Ask clarifying questions |
| **60-85 min** | Feature Implementation | 25 min | • Choose 1 of 3 feature options<br>• Implement solution<br>• Goal: Working MVP, not perfection | • Observe architectural thinking<br>• Note trade-off discussions<br>• Help prioritize if running low on time |
| **85-90 min** | Wrap-Up & Reflection | 5 min | • "What would you improve?"<br>• "How would you test this?"<br>• Candidate questions | • Listen for self-awareness<br>• Assess meta-cognition<br>• Clarify next steps |

### Pacing Principles

**Flexibility Built-In:**
- The 45-minute debugging phase is the "flex zone"
- Strong candidates might fix 3 issues in 35 min → more time for features
- Candidates who struggle get 50 minutes → shorter feature phase

**When to Intervene:**

| If candidate is... | At minute... | Intervention |
|--------------------|--------------|--------------|
| Stuck on setup | 10 | Offer to help troubleshoot (note separately) |
| Not finding performance issue | 25 | Hint: "Try the React DevTools Profiler while typing" |
| Spinning on one issue | 40 | Suggest: "Let's park this and try a different issue" |
| Perfectionist (polishing instead of progressing) | 50 | Redirect: "That looks good - ready to move to features?" |
| Haven't started feature phase | 65 | Suggest: "Pick the simplest feature option and aim for MVP" |

**Timing Signals (What "Good" Looks Like):**

✅ **On Track (Mid-Level):**
- Min 15: Has identified 2-3 issues, starting first fix
- Min 30: First issue fixed, working on second
- Min 50: Two issues fixed, discussing architecture
- Min 60: Starting feature implementation
- Min 80: Feature partially working

✅ **Strong (Senior):**
- Min 15: Identified all issues, categorized by severity, starting critical fix
- Min 35: Two critical issues fixed, polished, starting third
- Min 55: Three issues fixed, explaining trade-offs clearly
- Min 60: Confidently starting feature
- Min 80: Feature complete, discussing extensions

⚠️ **Struggling:**
- Min 20: Still exploring, hasn't started coding
- Min 35: Working on first issue, no clear hypothesis
- Min 50: First issue not resolved, or fixed symptom not cause
- Min 65: Still debugging, hasn't reached features
- Min 85: Feature not started

### Time Management Coaching

If candidate is significantly behind, around minute 60, offer this framing:

> "You've got about 25 minutes left. I'd suggest wrapping up this debugging work soon and moving to the feature phase, even if not everything is perfect. It's more important to show a breadth of skills than to perfectly solve one thing. Sound good?"

This:
- ✅ Demonstrates pragmatism (a key value)
- ✅ Reduces anxiety
- ✅ Tests prioritization under time pressure
- ✅ Allows assessment of feature implementation skills

---

## 6. Assessment Mapping

### How Tasks Map to SIMCON Scorecard

Every task directly maps to specific scorecard dimensions:

| Scorecard Dimension | Task/Observable Behavior | Score 3 (Meets) | Score 4 (Exceeds) |
|---------------------|--------------------------|-----------------|-------------------|
| **A1. Problem Understanding** | • Questions asked during setup<br>• Issues identified in exploration phase<br>• Clarifies ambiguity before coding | Identifies 2-3 issues correctly, asks some clarifying questions | Identifies all issues, categorizes by severity, asks probing questions about requirements and edge cases |
| **A2. Code Quality** | • Readability of fixes<br>• Naming conventions<br>• Component structure | Clean, readable code; consistent style; appropriate abstractions | Exceptionally clear code; considers maintainability; extracts reusable patterns |
| **A3. Testing** | • Mentions how they'd test<br>• Considers edge cases<br>• Tests manually during development | Thinks about testing, manually tests main scenarios, mentions what should be tested | Proactively writes test cases, comprehensive edge case consideration, discusses testing strategy |
| **A4. Debugging** | • Performance issue: How they find root cause<br>• CLS issue: Diagnostic approach<br>• Systematic vs random | Uses DevTools systematically, forms hypotheses, tests them methodically | Highly efficient debugging, uses advanced DevTools features, explains diagnosis clearly |
| **A5. Architecture** | • Content management architecture fix<br>• Feature implementation approach<br>• Trade-off discussions | Sound architectural decisions within scope, considers extensibility | Excellent architectural instincts, discusses multiple approaches and trade-offs, forward-thinking |
| **A6. Technical Knowledge (Frontend)** | • Performance: React render optimization<br>• CLS: Core Web Vitals<br>• Accessibility: WCAG basics<br>• Responsive: Breakpoints | Solid fundamentals, knows key concepts (memoization, CLS, semantic HTML) | Deep knowledge, cites best practices, aware of modern patterns and tools |
| **B1. Communication** | • Thinking aloud during coding<br>• Explanation of decisions<br>• Questions asked<br>• Response to feedback | Explains thinking when prompted, clear responses, asks reasonable questions | Naturally thinks aloud, articulates trade-offs unprompted, asks insightful questions |
| **B2. Ownership** | • Prioritization decisions<br>• Pragmatic scope choices<br>• Demonstrates initiative | Makes reasonable priority calls, balances quality and time, shows some initiative | Excellent prioritization, very pragmatic, proactively suggests improvements |
| **B3. Learning** | • Handles knowledge gaps<br>• Response to hints<br>• Comfort with unknowns | Comfortable saying "I don't know," learns from hints, adapts approach | Highly curious, quickly integrates new information, demonstrates growth mindset |

### Specific Scoring Examples

**Example: Performance Issue (Issue #1)**

**Score 1 (Does Not Meet):**
- Cannot identify what's causing the slowdown
- Makes random changes hoping to fix it
- Doesn't use DevTools or profiler
- Gives up quickly

**Score 2 (Partially Meets):**
- Identifies that re-renders are happening (symptom)
- Tries adding `React.memo` everywhere (superficial fix)
- Doesn't understand root cause (state architecture)
- Fix might improve slightly but doesn't solve the problem

**Score 3 (Meets):**
- Uses React DevTools Profiler to diagnose
- Identifies that PageContext is causing cascading re-renders
- Restructures: Moves form state out of PageContext (proper fix)
- Solution works, explains why it works

**Score 4 (Exceeds):**
- All of Score 3, plus:
- Explains multiple solution approaches (local state vs separate context vs reducer)
- Chooses approach with clear rationale
- Discusses when each approach would be appropriate
- Verifies fix quantitatively (Profiler before/after)
- Mentions potential further optimizations

**Example: Content Architecture (Issue #3)**

**Score 1 (Does Not Meet):**
- Doesn't understand the concept of data-driven rendering
- Suggests: "Can't marketing just tell us the order they want?"
- No solution offered

**Score 2 (Partially Meets):**
- Understands the goal
- Attempts solution but implementation is brittle (e.g., hardcoded mapping with switch statement)
- Doesn't handle unknown section types gracefully (app crashes if new type added)

**Score 3 (Meets):**
- Implements component registry pattern or mapping object
- Renders sections in order from data config
- Handles unknown types gracefully (logs warning or skips)
- Solution is clear and works

**Score 4 (Exceeds):**
- All of Score 3, plus:
- Schema-driven approach (validates section config)
- Provides default props for sections
- Discusses how this would integrate with a real CMS
- Mentions versioning or migration strategy if sections change
- Clear separation between data and presentation

**Example: Feature Option B - Configurable Component**

**Score 1 (Does Not Meet):**
- Component hardcoded, not driven by config
- Doesn't understand the requirement

**Score 2 (Partially Meets):**
- Component partially configurable
- Missing key options (e.g., layout toggles)
- Config schema unclear or overly complex
- Not responsive

**Score 3 (Meets):**
- Component fully driven by JSON config
- All required options work (data, layout, styling)
- Clear, understandable schema
- Responsive design
- Documented or self-explanatory config

**Score 4 (Exceeds):**
- All of Score 3, plus:
- Validates config (TypeScript types or runtime validation)
- Provides sensible defaults
- Discusses how marketing would use this
- Extensible design (easy to add more options)
- Considers edge cases (empty data, long text overflow)

### Red Flags During Live Coding

These behaviors should trigger concerns and be noted in scorecard:

🚩 **Technical Red Flags:**
- Cannot use DevTools effectively (doesn't know how to inspect elements, check console, use Profiler)
- Makes changes without understanding (random trial-and-error)
- Doesn't read error messages (ignores console errors)
- Code shows fundamental misunderstanding (e.g., puts state in wrong place repeatedly)
- No consideration of edge cases (empty states, errors, loading)

🚩 **Process Red Flags:**
- Goes silent for extended periods (5+ minutes without explanation)
- Defensive when given feedback or hints
- Blames tools/setup for conceptual problems
- Doesn't ask ANY questions despite ambiguity
- Gives up quickly without attempting multiple approaches

🚩 **Communication Red Flags:**
- Cannot explain their own code when asked
- Uses jargon without understanding
- Dismissive of requirements ("That's not important")
- Interrupts constantly or doesn't listen

🚩 **CMS-Specific Red Flags:**
- No awareness of "editor experience" (only thinks developer perspective)
- Hardcodes content that should be configurable
- No concept of content vs presentation separation
- Suggests: "Just tell me what you want hardcoded"

### Green Flags (Positive Signals)

These behaviors indicate strong candidates:

✅ **Technical Green Flags:**
- Uses DevTools proficiently (Profiler, Network tab, Lighthouse)
- Forms clear hypotheses before trying solutions
- Reads and understands error messages
- Explains code as they write it
- Considers edge cases proactively

✅ **Process Green Flags:**
- Asks clarifying questions upfront
- Prioritizes effectively (tackles critical issues first)
- Manages time well (doesn't over-polish early work)
- Comfortable saying "I don't know" and proposing how to find out
- Self-corrects when realizes a better approach

✅ **Communication Green Flags:**
- Thinks aloud naturally
- Explains trade-offs clearly
- Discusses multiple solution approaches
- Receptive to feedback
- Asks "Why?" questions (shows curiosity)

✅ **CMS-Specific Green Flags:**
- Mentions "editor experience" or "marketer workflows" unprompted
- Designs for configurability by default
- Understands content/presentation separation
- Discusses schema design thoughtfully
- References CMS patterns from other platforms (WordPress, Contentful, etc.)

---

## 7. Technical Setup

### Technology Stack

**Framework & Build Tool:**
- React 18.x (with Hooks)
- Vite (fast dev server, HMR)
- JavaScript (not TypeScript - reduces friction, easier for diverse candidates)

**Why React?**
- Most candidates have experience (per job posting, they need React/Vue/Angular)
- HubSpot CMS uses React patterns
- Excellent DevTools for debugging assessment
- Hooks make state management issues more observable

**Why JavaScript over TypeScript?**
- Reduces cognitive load during timed challenge
- Focuses on problem-solving, not type definitions
- More inclusive (some candidates stronger in TS, others in JS)
- Can still discuss type safety conceptually
- If candidate wants to use TypeScript, they can (but not required)

**Styling:**
- CSS Modules (scoped, standard, easy to understand)
- No Tailwind or CSS-in-JS (keeps focus on logic, not style choices)
- Responsive utilities provided (container, grid classes)

**State Management:**
- React Context (intentionally misused in the problem)
- No Redux/Zustand (keeps it simple)
- Candidates might introduce useReducer or other patterns (that's great!)

**Dev Tools:**
- ESLint (standard rules, not overly strict)
- Prettier (enforces consistent code style)
- React DevTools extension (required for debugging)

**Testing (Optional):**
- Vitest configured (if candidate wants to write tests)
- Not required in 90 minutes, but shows initiative
- Example test file provided as reference

### Package.json

```json
{
  "name": "simcon-live-coding-challenge",
  "version": "1.0.0",
  "description": "Live coding challenge for Frontend/CMS Developer role",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext js,jsx",
    "format": "prettier --write \"src/**/*.{js,jsx,css}\"",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "eslint": "^8.55.0",
    "eslint-plugin-react": "^7.33.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "prettier": "^3.1.1",
    "vite": "^5.0.8",
    "vitest": "^1.0.4"
  }
}
```

### README.md (Candidate-Facing)

See separate file: `README.md` (to be created in repository)

Key sections:
1. **Challenge Overview** - What they'll be doing
2. **Setup Instructions** - How to get started
3. **Project Structure** - Where things are
4. **Available Resources** - Where to find docs, hints, design references
5. **Next Steps** - How to begin

---

## 8. Interviewer Materials

### INTERVIEWER_GUIDE.md Structure

This comprehensive guide (stored in Notion, linked from README for internal use only) contains:

**Section 1: Pre-Interview Preparation**
- Review candidate's screening notes
- Print or have scorecard ready
- Test repository on your machine
- Prepare environment (Zoom setup, screen recording if needed)

**Section 2: Opening Script (0-5 min)**
- Introduction template
- How to set expectations
- Environment verification checklist

**Section 3: Observation Guidelines (5-90 min)**
- What to watch for in each phase
- Note-taking prompts (evidence-based)
- When to speak vs when to stay silent
- How to encourage thinking aloud

**Section 4: Hint System (Tiered Intervention)**

For each issue, hints are tiered:

**Performance Issue (Form Re-renders):**
- **Tier 1 (Observation):** "I notice you're working on the form. What behavior are you trying to change?"
- **Tier 2 (Diagnostic Hint):** "Have you tried the React DevTools Profiler while typing in the form?"
- **Tier 3 (Direction):** "Take a look at where the form state is stored. Does the entire page need to know about it?"
- **Tier 4 (Specific):** "Check PageContext.jsx - what state is in there?"

**CLS Issue (Images):**
- **Tier 1:** "You mentioned layout shift. What typically causes that?"
- **Tier 2:** "Inspect the image elements. What attributes might be missing?"
- **Tier 3:** "Look up 'prevent cumulative layout shift images' - what do you find?"
- **Tier 4:** "Adding explicit width and height to img tags prevents CLS"

**Content Architecture:**
- **Tier 1:** "How would you make section order configurable?"
- **Tier 2:** "Look at how sections are currently rendered in App.jsx. How could data drive that?"
- **Tier 3:** "Think about a mapping between section types and components"
- **Tier 4:** "Create an object like `{ 'hero': HeroComponent, 'features': FeaturesComponent }`"

**Accessibility:**
- **Tier 1:** "Try navigating the form with only your keyboard. What happens?"
- **Tier 2:** "Inspect the form elements. How are labels associated with inputs?"
- **Tier 3:** "Look up 'accessible form labels' - what's the best practice?"
- **Tier 4:** "Use `<label htmlFor='inputId'>` and matching `<input id='inputId'>`"

**Section 5: Time Check Protocol**

Scripts for time checks:

**At 30 minutes:**
> "Just a heads up, you're about 30 minutes in. You've got plenty of time. How are you feeling about progress?"

**At 50 minutes (if behind):**
> "You're at the 50-minute mark. It looks like you're making good progress on [issue]. Would you like to wrap that up soon and move to the feature phase, or keep going on this?"

**At 65 minutes (if haven't started feature):**
> "You've got about 25 minutes left. I'd suggest starting one of the features even if the debugging isn't perfect. You can always return to it. Which feature interests you?"

**At 80 minutes:**
> "You've got about 10 minutes left. Let's start wrapping up soon so we have time to walk through what you've done."

**Section 6: Common Scenarios & How to Handle**

Scenario: **Candidate is completely stuck (spinning for 5+ minutes)**
- Wait 2-3 minutes to see if they self-correct
- Ask: "Talk me through what you're trying to do"
- Offer Tier 1 hint
- If still stuck after 3 more minutes, offer Tier 2
- If stuck after Tier 3, suggest: "Let's try a different issue and come back to this"

Scenario: **Candidate is nervous/anxious**
- Normalize: "It's totally normal to feel some pressure. Take your time."
- Encourage: "You're doing fine. Think aloud - it helps me understand your process."
- Reduce stakes: "There's no one perfect solution here. I'm interested in your thinking."

Scenario: **Candidate is overconfident/dismissive**
- Let them proceed
- Note behavior for scorecard (ownership/pragmatism assessment)
- If they're heading toward a poor solution, ask: "What are the trade-offs of this approach?"
- Let them discover issues (natural feedback is best)

Scenario: **Candidate asks if they can use AI (Copilot, ChatGPT)**
- Response: "Yes, you're welcome to use AI tools. We just ask that you can explain any code you use, whether you wrote it or AI suggested it. We may ask you to modify AI-generated code to verify understanding."
- Note what they use AI for and whether they understand the suggestions

Scenario: **Candidate finishes early (before 80 min)**
- Excellent sign! Ask them to:
  - Walk through what they implemented
  - Discuss trade-offs made
  - Suggest improvements if they had more time
  - Write a test case for one of their fixes
  - Implement another feature option

**Section 7: Closing Script & Feedback**

Script for closing:
> "That wraps up the coding portion. Thank you for walking me through your work. [Give 1-2 sentences of positive feedback about something specific they did well]. Next, we'll [explain next steps in process]. Do you have any questions for me?"

**Section 8: Scorecard Completion Checklist**

Immediately after interview (within 30 minutes):
- [ ] Complete all scorecard sections with specific evidence
- [ ] Write down 2-3 direct quotes from candidate
- [ ] Note specific code decisions made (with line numbers if possible)
- [ ] List any red flags or green flags observed
- [ ] Record overall recommendation with reasoning
- [ ] Note any questions or concerns for debrief

---

## 9. Implementation Checklist

### Phase 1: Repository Setup

- [ ] Initialize React + Vite project
- [ ] Configure ESLint and Prettier
- [ ] Set up CSS Modules
- [ ] Create folder structure (as outlined in Section 2)
- [ ] Add `README.md` with setup instructions
- [ ] Add `package.json` with all dependencies
- [ ] Test: `npm install` and `npm run dev` works cleanly

### Phase 2: Build Pre-Seeded Issues

- [ ] **Performance Issue:**
  - [ ] Create PageContext that holds all page state
  - [ ] Add form state to PageContext
  - [ ] Make ContactForm consume context
  - [ ] Verify: Typing in form triggers full page re-render (use React DevTools Profiler)

- [ ] **CLS Issue:**
  - [ ] Add hero image without width/height attributes
  - [ ] Add other images without dimensions
  - [ ] Verify: Layout shift visible on page load (use Lighthouse CLS metric)

- [ ] **Content Architecture Issue:**
  - [ ] Hardcode section order in App.jsx (component tree)
  - [ ] Create pageContent.json with section data
  - [ ] Verify: Changing JSON order doesn't affect page (issue confirmed)

- [ ] **Accessibility Issue:**
  - [ ] Create form without proper labels
  - [ ] Remove/break keyboard navigation
  - [ ] Verify: Can't navigate form with Tab key, screen reader struggles

- [ ] **Responsive Issues:**
  - [ ] Add CSS that breaks on mobile (wrong breakpoints or none)
  - [ ] Verify: Layout doesn't match mobile design reference

### Phase 3: Build Supporting Materials

- [ ] Create design references (mockups or screenshots)
  - [ ] Desktop design (1440px)
  - [ ] Mobile design (375px)
  - [ ] `design-specs.md` (colors, fonts, spacing)

- [ ] Write `docs/TASKS.md` (detailed task breakdown)
  - [ ] Context and mission
  - [ ] Phase 1: Critical Fixes (all 4-5 issues described)
  - [ ] Phase 2: Feature Options (all 3 options described)
  - [ ] Phase 3: Review guidance
  - [ ] Evaluation criteria summary
  - [ ] Tips for success

- [ ] Write `docs/API_REFERENCE.md`
  - [ ] Document pageContent.json structure
  - [ ] Document available utilities (formValidation, api)
  - [ ] Document provided components
  - [ ] Example usage patterns

- [ ] Write `docs/HINTS.md`
  - [ ] Tiered hints for each issue (Tier 1-4)
  - [ ] General debugging tips
  - [ ] Links to relevant documentation

- [ ] Add image assets to `public/images/`
  - [ ] Hero image
  - [ ] Feature images
  - [ ] Testimonial images
  - [ ] Logo

### Phase 4: Create Interviewer Guide

- [ ] Write comprehensive `INTERVIEWER_GUIDE.md` covering:
  - [ ] Pre-interview checklist
  - [ ] Opening script (0-5 min)
  - [ ] Observation guidelines (5-90 min)
  - [ ] Tiered hint system (all issues)
  - [ ] Time check protocol (scripts for 30, 50, 65, 80 min)
  - [ ] Common scenarios and responses
  - [ ] Closing script
  - [ ] Scorecard completion checklist

- [ ] Upload to Notion (or internal docs)
- [ ] Add link in README (internal section, or separate doc)

### Phase 5: Testing & Validation

- [ ] **Test Run #1: Self-Test**
  - [ ] Run through challenge yourself in 90 minutes
  - [ ] Note any confusing instructions
  - [ ] Verify all issues are solvable
  - [ ] Time each phase

- [ ] **Test Run #2: Colleague Test**
  - [ ] Have a colleague run through (ideally someone unfamiliar with it)
  - [ ] Observe where they get stuck
  - [ ] Note any unclear documentation
  - [ ] Gather feedback

- [ ] **Refinement:**
  - [ ] Adjust difficulty based on test runs
  - [ ] Clarify any confusing instructions
  - [ ] Add additional hints if issues too difficult
  - [ ] Update time estimates if needed

### Phase 6: Final Polish

- [ ] Proofread all documentation
- [ ] Ensure consistent terminology throughout
- [ ] Verify all links work (docs references, Notion link)
- [ ] Add .gitignore (node_modules, .env, etc.)
- [ ] Clean up any commented-out code or debug logs
- [ ] Add LICENSE if applicable
- [ ] Final test: Fresh clone, npm install, npm run dev

### Phase 7: Scorecard Integration

- [ ] Verify challenge maps to all scorecard dimensions (see Section 6)
- [ ] Create example scoring for each issue (3 vs 4 examples)
- [ ] Add specific behavioral indicators for each score level
- [ ] Ensure interviewer guide references scorecard sections

---

## Next Steps After Implementation

Once repository is ready:

1. **Pilot Test with Internal Candidate** (Recommended)
   - Run through with someone internal first
   - Use actual scorecard
   - Calibrate difficulty and timing
   - Refine based on feedback

2. **Interviewer Training**
   - Walk through INTERVIEWER_GUIDE with all interviewers
   - Practice giving hints (role-play scenarios)
   - Calibrate scoring (review example scorecards together)

3. **Continuous Improvement**
   - After each interview, note any issues or confusion
   - Update hints if candidates consistently get stuck
   - Adjust difficulty if too easy/hard
   - Keep changelog of updates

---

## Appendix: Research References

This implementation plan is based on best practices from:

- **GetYourGuide**: Frontend coding interview repository (realistic project structure)
- **Vercel**: Live coding challenge patterns (real-world scenarios)
- **Contentful**: CMS-specific assessment approaches
- **Zalando**: Technical interview guide (observation and hint protocols)
- **FrontendEval**: Navigating frontend interviews (timing and pacing)
- **Tech Interview Handbook**: Coding rubrics and scoring systems
- **SIMCON Internal**: Screening guide and scorecard alignment

---

## Document Version

- **Version:** 1.0
- **Created:** 2026-01-26
- **Author:** Technical Hiring Team
- **Next Review:** After 5 candidate interviews

---

## Questions or Feedback?

For questions about this implementation plan, contact:
- **Technical Owner:** [Name]
- **Hiring Manager:** [Name]

---

_This document is internal only and should not be shared with candidates._
