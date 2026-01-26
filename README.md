# SIMCON Live Coding Challenge

Welcome to the SIMCON Frontend/CMS Developer live coding challenge! You're working in an online coding environment with a pre-built React marketing website that has intentional issues for you to fix and improve.

## Overview

You'll be working on a marketing website for SIMCON, a fictional CMS platform. The site is functional but has several real-world issues that need fixing. This challenge simulates the kind of work you'd do on the job: debugging existing code, improving performance, and implementing CMS-friendly patterns.

**Duration:** 90 minutes
- **Phase 1 (45-50 min):** Fix 2-3 critical issues
- **Phase 2 (30-35 min):** Implement 1 feature
- **Phase 3 (5-10 min):** Discussion and wrap-up

---

## Getting Started

### Your Environment is Ready!

You're in an online coding environment (StackBlitz/CodeSandbox) with everything pre-configured:
- ✅ Dependencies already installed
- ✅ Development server running
- ✅ Live preview available
- ✅ Browser DevTools accessible

### First Steps

1. **View the Preview** - Check the preview pane to see the running application
2. **Explore the Code** - Familiarize yourself with the project structure
3. **Open Browser DevTools** - Right-click the preview → Inspect to access React DevTools
4. **Read the Documentation** - Check `docs/TASKS.md` for detailed task descriptions

> **Note:** The app auto-reloads when you make changes. No need to manually refresh!

---

## Project Structure

```
src/
├── components/          # All UI components
│   ├── Header/
│   ├── Hero/
│   ├── Features/
│   ├── Testimonials/
│   ├── Pricing/
│   ├── ContactForm/
│   └── Footer/
├── context/             # React Context providers
│   └── PageContext.tsx
├── data/                # Static JSON data
│   └── pageContent.json
├── utils/               # Utility functions
│   ├── formValidation.ts
│   └── api.ts
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles

docs/                    # Documentation
├── TASKS.md             # Detailed task descriptions
├── API_REFERENCE.md     # Available utilities and patterns
└── HINTS.md             # Tiered hints if you get stuck

public/                  # Static assets
├── design-reference/    # Design specifications
└── images/              # Image assets
```

---

## What You'll Be Doing

### Phase 1: Fix Critical Issues

Explore the codebase and fix **2-3 of the most critical issues** you find. Issues include:

1. **Performance Issue** - Form input lag causing entire page re-renders
2. **CLS (Cumulative Layout Shift)** - Images causing layout jumps
3. **Content Architecture** - Hardcoded section order (not CMS-friendly)
4. **Accessibility** - Form lacking proper labels and keyboard navigation

### Phase 2: Implement a Feature

Choose **ONE** feature to implement:

- **Option A:** Conditional section rendering (show/hide based on config)
- **Option B:** Build a new configurable Stats/CTA section
- **Option C:** Make the contact form schema-driven

---

## Documentation

**Read these before starting:**

- **[docs/TASKS.md](docs/TASKS.md)** - Detailed descriptions of all issues and features
- **[docs/API_REFERENCE.md](docs/API_REFERENCE.md)** - Available utilities, data structures, and patterns
- **[docs/HINTS.md](docs/HINTS.md)** - Tiered hints if you get stuck (it's okay to use them!)

---

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Format code with Prettier
npm run format

# Preview production build
npm run preview
```

---

## Tips for Success

### Debugging Approach
1. **Observe first** - Run the app, interact with it, notice issues
2. **Use the tools** - React DevTools Profiler, browser DevTools
3. **Read the code** - Understand before changing
4. **Think aloud** - Explain your thought process to your interviewer

### Time Management
- Don't aim for perfection - **working solutions over perfect solutions**
- If stuck on one issue for >15 minutes, move to another
- Comment your code to explain key decisions
- **Test your changes** before moving on

### What We're Evaluating
- Problem identification and debugging approach
- Code quality and maintainability
- Understanding of CMS patterns and editor needs
- Communication and decision-making
- React and TypeScript proficiency

### It's Okay To
- Ask clarifying questions
- Look up documentation
- Use AI tools (but be ready to explain the code)
- Not finish everything
- Use hints from [docs/HINTS.md](docs/HINTS.md)

---

## Common Issues & Troubleshooting

### Preview Not Loading
- Check if the dev server is running in the terminal pane
- Try clicking the "Restart Server" button in the environment
- Hard refresh the preview (Cmd/Ctrl + Shift + R)

### TypeScript Errors
- Most are intentional! They reveal the issues you need to fix
- Use `// @ts-ignore` sparingly and only when truly necessary

### React DevTools
- Right-click on the preview pane → "Inspect" to open DevTools
- Go to the "Components" tab to see React component tree
- Use the "Profiler" tab to debug performance issues

### Can't Find a File?
- Use Cmd/Ctrl + P to quickly search and open files
- Check the project structure section below for file locations

---

## Technology Stack

- **React 19** with hooks
- **TypeScript 5.9**
- **Vite 7** (build tool)
- **CSS Modules** (scoped styling)
- **ESLint & Prettier** (code quality)

---

## Getting Help During the Challenge

1. **Check documentation:** TASKS.md, API_REFERENCE.md, HINTS.md
2. **Use debugging tools:** console.log, React DevTools, browser DevTools
3. **Ask your interviewer** for hints (we have tiered hints ready)
4. **Think aloud** - explaining your thought process often helps

---

## After the Challenge

We'll discuss:
- Your approach and solutions
- Trade-offs you considered
- What you'd do differently with more time
- Any questions you have about the codebase or role

---

## Questions?

Feel free to ask your interviewer for clarification at any time. We want you to succeed!

Good luck! 🚀

---

## For Interviewers Only

- **[INTERVIEWER_GUIDE.md](INTERVIEWER_GUIDE.md)** - Detailed interviewer playbook (not for candidates)
- **[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)** - Technical implementation details (internal)
