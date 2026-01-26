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

- **Phase 1 (45-50 min):** Explore the codebase, identify issues, and fix 2-3 critical problems
  - You'll need to debug and improve existing code
  - Issues may relate to performance, web standards, architecture, or best practices
  - Use your debugging skills and React knowledge to identify root causes

- **Phase 2 (30-35 min):** Implement one feature from a set of options
  - You'll choose from multiple feature options based on your interests
  - Focus on building something that demonstrates CMS/content management thinking
  - Features will be data-driven and configuration-focused

- **Phase 3 (5-10 min):** Discussion about your approach and decisions
  - Walk through your solutions
  - Discuss trade-offs and alternative approaches

## Technical Setup

**Good news - minimal setup required!**

You'll receive a link to an online coding environment (StackBlitz or CodeSandbox) that's already configured with:
- ✅ All dependencies installed
- ✅ Development server running
- ✅ Live preview available
- ✅ No local setup needed

**Before the interview:**

1. **Test the Link:**
   - We'll send you the coding environment link 24 hours before
   - Click the link to verify it loads
   - You should see code on the left and a preview on the right
   - Familiarize yourself with the environment (where files are, how to open DevTools, etc.)

2. **Browser Requirements:**
   - Use Chrome, Edge, or Firefox (latest version recommended)
   - Make sure pop-ups are not blocked for the coding platform
   - Have a stable internet connection

3. **Optional - Install Browser Extension:**
   - React Developer Tools (helpful for debugging, but not required)

**Important:** Test the link when you receive it! If you have any issues accessing it, let us know immediately so we can resolve them before the interview.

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

### For HR/Recruiting:
- Send this email 3-5 days before the interview
- Send the StackBlitz/CodeSandbox link 24 hours before (see preparation steps below)
- Follow up to confirm they've tested the link
- Provide interviewer's contact info in case of technical issues

### Preparing the Coding Environment:
1. **Push base repo to GitHub** (already done)
2. **Import to StackBlitz:**
   - Go to stackblitz.com
   - Click "Import from GitHub"
   - Enter repository URL
   - Verify it loads and runs correctly
   - Click "Share" → Copy the editable link

3. **OR Import to CodeSandbox:**
   - Go to codesandbox.io
   - Click "Create" → "Import from GitHub"
   - Enter repository URL
   - Verify it loads and runs correctly
   - Click "Share" → Copy the editor link

4. **For each candidate:**
   - Create a fork/copy of the base template
   - This gives each candidate their own isolated environment
   - Share the unique link with them
   - You (interviewer) can join the same session to observe/collaborate

### During the Interview:
- Have the INTERVIEWER_GUIDE.md open for reference
- Join the candidate's coding session (both can edit simultaneously)
- Use the built-in chat or video call for communication
- Take notes on their approach and problem-solving

### Platform Recommendations:
- **StackBlitz:** Great for React, faster startup, WebContainer technology
- **CodeSandbox:** More features, better collaboration tools, GitHub integration

Both work excellently for this challenge!
