# Online Coding Platform Setup Guide

This guide helps you set up the live coding challenge on StackBlitz or CodeSandbox for remote interviews.

---

## Overview

Both StackBlitz and CodeSandbox work excellently for this challenge. Choose based on your preference:

| Feature | StackBlitz | CodeSandbox |
|---------|-----------|-------------|
| **Startup Speed** | ⚡ Faster (WebContainers) | Fast |
| **React Support** | ✅ Excellent | ✅ Excellent |
| **TypeScript** | ✅ Full support | ✅ Full support |
| **Collaboration** | ✅ Real-time | ✅ Real-time + more features |
| **Free Tier** | ✅ Generous | ✅ Generous |
| **GitHub Sync** | ✅ Yes | ✅ Yes (better integration) |
| **Best For** | Quick setup, fast performance | Feature-rich, team collaboration |

---

## Option 1: StackBlitz Setup (Recommended)

### Step 1: Import from GitHub

1. Go to [stackblitz.com](https://stackblitz.com)
2. Click **"Import from GitHub"**
3. Enter repository URL: `https://github.com/[your-org]/simcon-live-coding-challenge-frontend`
4. Wait for it to load (30-60 seconds)

### Step 2: Verify It Works

- ✅ Dev server starts automatically
- ✅ Preview pane shows the marketing website
- ✅ Files are editable in the left pane
- ✅ Changes auto-reload in preview

### Step 3: Create Candidate Links

For each interview:

1. Click **"Fork"** button (top-right)
2. This creates a unique copy for the candidate
3. Click **"Share"** button
4. Copy the **"Editor Link"** (editable URL)
5. Send this link to the candidate 24 hours before interview

### Step 4: Join as Interviewer

1. Ask candidate to share their screen OR
2. Click "Collaborate" to join their session (if using StackBlitz Teams)
3. You'll see their code changes in real-time

### Troubleshooting StackBlitz

**Issue: Dependencies not installing**
- Solution: StackBlitz auto-installs on load. Refresh if stuck.

**Issue: Preview not showing**
- Solution: Check console for errors, restart dev server from terminal pane

**Issue: TypeScript errors blocking preview**
- Solution: This is normal! Some intentional errors exist. App still runs.

---

## Option 2: CodeSandbox Setup

### Step 1: Import from GitHub

1. Go to [codesandbox.io](https://codesandbox.io)
2. Click **"Create"** → **"Import from GitHub"**
3. Authenticate with GitHub if prompted
4. Enter repository URL: `https://github.com/[your-org]/simcon-live-coding-challenge-frontend`
5. Click **"Import"**

### Step 2: Verify It Works

- ✅ Dev server starts automatically
- ✅ Browser preview shows the marketing website
- ✅ File explorer on left is populated
- ✅ Can edit files and see changes

### Step 3: Create Candidate Sandboxes

For each interview:

1. Click **"Fork"** button (top-right)
2. Or use the **"Duplicate"** option from dashboard
3. Click **"Share"** button
4. Copy the **editor URL** (with write access)
5. Send to candidate 24 hours before interview

### Step 4: Collaborate During Interview

1. Click **"Live"** button in the top bar
2. Share your session link OR
3. Join the candidate's sandbox (if they share their link)
4. Both can see cursors and edits in real-time

### Troubleshooting CodeSandbox

**Issue: "Sandbox is busy"**
- Solution: Wait a moment, it's installing dependencies. Check bottom status bar.

**Issue: Hot reload not working**
- Solution: Click the refresh icon in the preview pane

**Issue: Out of sync with GitHub**
- Solution: Not an issue - each sandbox is independent

---

## Compatibility Verification ✅

This project is **fully compatible** with both platforms (verified January 2026):

✅ **React + Vite + TypeScript** - [Official StackBlitz template](https://stackblitz.com/edit/vite-react-ts) and [CodeSandbox template](https://codesandbox.io/p/sandbox/vite-react-ts-sd7bp) available
✅ **CSS Modules** - [Native Vite support with HMR](https://vite.dev/guide/features), works seamlessly on both platforms
✅ **No special dependencies** - Standard React 19 + Vite 7 + TypeScript 5.9
✅ **No environment variables** - Everything is self-contained
✅ **No backend required** - Mock API in `src/utils/api.ts`
✅ **Images work** - All in `public/` folder (supported by both platforms)
✅ **No build quirks** - Standard Vite configuration

### Verified Platform Support

**StackBlitz:**
- Uses [Vite.new templates](https://blog.stackblitz.com/posts/vite-new-templates/) for instant setup
- Runs Vite directly in browser via WebContainers
- [Multiple working examples](https://stackblitz.com/edit/vitejs-vite-tkn61g) of React + Vite + TypeScript

**CodeSandbox:**
- [Official Vite React boilerplate](https://github.com/codesandbox/codesandbox-template-vite-react)
- Optimized configuration for CodeSandbox Projects
- [Live templates available](https://codesandbox.io/p/sandbox/vite-react-typescript-starter-00lrf)

### Testing Checklist

Before sending to candidate, verify:
- [ ] App preview loads without errors
- [ ] Can navigate between sections
- [ ] Contact form inputs work (typing should feel slightly laggy - this is intentional!)
- [ ] Browser DevTools accessible (right-click preview → Inspect)
- [ ] Files can be edited and changes auto-reload
- [ ] TypeScript errors visible in editor (some are intentional)

---

## Best Practices

### Before the Interview

1. **Create sandbox 1-2 hours before** - Don't create too early (platforms may timeout inactive sandboxes)
2. **Test the link yourself** - Open in incognito to verify candidate experience
3. **Have backup** - Have both StackBlitz and CodeSandbox ready in case one has issues

### During the Interview

1. **Join their session** - See their work in real-time
2. **Use browser DevTools** - Both of you can inspect the preview
3. **Take notes** - Document their approach and problem-solving
4. **Save their work** - Download code or export to GitHub after interview

### After the Interview

1. **Download/fork their sandbox** - For review and records
2. **Share with team** - Send link to other interviewers for evaluation
3. **Clean up** - Delete/archive old sandboxes to stay organized

---

## Quick Links

### StackBlitz
- **Main site:** https://stackblitz.com
- **Docs:** https://developer.stackblitz.com/
- **GitHub import:** https://stackblitz.com/github/[your-org]/[repo-name]

### CodeSandbox
- **Main site:** https://codesandbox.io
- **Docs:** https://codesandbox.io/docs/
- **GitHub import:** https://codesandbox.io/s/github/[your-org]/[repo-name]

---

## Alternative: Local Setup

If online platforms have issues, candidates can still clone and run locally:

```bash
git clone https://github.com/[your-org]/simcon-live-coding-challenge-frontend
cd simcon-live-coding-challenge-frontend
npm install
npm run dev
```

Then share screen via Zoom/Teams. Works as a fallback!

---

## Questions?

- **StackBlitz issues:** Check their [status page](https://status.stackblitz.com/)
- **CodeSandbox issues:** Check their [status page](https://status.codesandbox.io/)
- **General help:** Both platforms have excellent documentation and community support

---

**Last Updated:** 2026-01-26
**Compatible Platforms:** StackBlitz, CodeSandbox, Local development
