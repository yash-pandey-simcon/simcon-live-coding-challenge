# Email Template for Candidate Preparation

Use this template when inviting candidates to the live coding challenge.

---

**Subject:** SIMCON Frontend/CMS Developer - Live Coding Challenge Details

---

Hi [Candidate Name],

Thank you for your interest in the Frontend/CMS Developer role at SIMCON! We're excited to move forward with a live coding challenge as the next step in our interview process.

## Overview

**What:** 90-minute live coding challenge
**When:** [Date and Time]
**Where:** [Video call link] or [In-person location]
**Format:** You'll work on a pre-built React marketing website, fixing real-world issues and implementing a feature

## What to Expect

You'll be working with a React + TypeScript codebase that has intentional issues for you to debug and improve. This simulates real work you'd do on the job:

- **Phase 1 (45-50 min):** Identify and fix 2-3 critical issues
  - Performance problems (form re-renders)
  - Core Web Vitals issues (CLS)
  - CMS architecture patterns
  - Accessibility concerns

- **Phase 2 (30-35 min):** Implement one feature of your choice
  - Conditional section rendering
  - New configurable component
  - Dynamic form builder

- **Phase 3 (5-10 min):** Discussion about your approach and decisions

## Technical Setup

**Before the interview, please:**

1. **Install Required Software:**
   - Node.js 18+ and npm
   - A code editor (VS Code recommended)
   - React Developer Tools browser extension

2. **Clone the Repository:**
   ```bash
   git clone [REPOSITORY_URL]
   cd simcon-live-coding-challenge-frontend
   npm install
   npm run dev
   ```

3. **Verify Setup:**
   - The app should run at `http://localhost:5173`
   - You should see a marketing website with multiple sections
   - Open React DevTools to confirm it's working

**Important:** Please complete this setup **before** the interview. We want to maximize your coding time, not troubleshooting time!

## Technology Stack

- React 19 with TypeScript
- Vite (build tool)
- CSS Modules for styling
- ESLint and Prettier

If you're more familiar with JavaScript than TypeScript, don't worry - the TypeScript is straightforward and you'll be able to focus on the logic.

## What We're Looking For

We're evaluating:
- **Debugging approach:** How you identify and solve problems
- **Code quality:** Readable, maintainable solutions
- **CMS thinking:** Understanding editor needs vs developer needs
- **Communication:** How you explain your decisions
- **React fundamentals:** Component patterns, state management, performance

We're **NOT** looking for:
- Memorized solutions or perfect code
- Speed over understanding
- Everything completed (it's intentionally more than 90 minutes of work)

## Important Notes

- **Think aloud:** We want to understand your thought process
- **Ask questions:** Clarification is encouraged
- **Use resources:** Documentation, Google, and AI tools are allowed (but be ready to explain the code)
- **Use hints:** We have tiered hints available if you get stuck
- **It's okay to not finish:** We're more interested in how you work than completing everything

## Areas to Review (Optional)

If you want to prepare, here are relevant topics (but please don't over-prepare - we want to see how you naturally approach problems):

- **React Fundamentals:**
  - Component re-rendering and optimization (React.memo, useMemo, useCallback)
  - Context API usage patterns
  - Form state management

- **Performance:**
  - Core Web Vitals (especially CLS - Cumulative Layout Shift)
  - React DevTools Profiler
  - Identifying performance bottlenecks

- **Accessibility:**
  - Form labels and ARIA attributes
  - Keyboard navigation
  - Semantic HTML

- **CMS Patterns:**
  - Content vs. presentation separation
  - Data-driven rendering
  - Component registry patterns

## Questions?

If you have any questions before the interview, please don't hesitate to reach out. We want you to feel prepared and comfortable.

## On the Day

- Join the call a few minutes early to handle any technical issues
- Have your development environment ready
- Be prepared to share your screen
- Bring questions about the role or our team!

We're looking forward to seeing how you work through problems and discussing your approach. Remember, this is a collaborative exercise - we're here to help if you get stuck.

Best of luck!

[Your Name]
[Your Title]
SIMCON

---

## Internal Notes (Do not include in candidate email)

- Repository URL should be sent separately or include access instructions
- Consider sending this email 3-5 days before the interview to give adequate prep time
- Follow up 24 hours before to confirm they've completed setup
- Have the INTERVIEWER_GUIDE.md ready for the interview
- Ensure the interviewer has reviewed the challenge and is familiar with all issues and solutions
