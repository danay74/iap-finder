# Setup Guide

How to get this running locally and pushed to GitHub, with as little friction as possible.

## What you need installed

1. **Node.js** (version 18 or higher) — [download here](https://nodejs.org)
2. **GitHub Desktop** — [download here](https://desktop.github.com) (easiest path; no terminal git needed)
3. A **GitHub account**

## First-time setup (5 minutes)

### 1. Get the project onto your computer

Unzip the project folder somewhere you'll remember (Documents, Desktop, etc.).

### 2. Install dependencies

Open the project folder in your terminal (or in VS Code's built-in terminal) and run:

```bash
npm install
```

This downloads everything the app needs. It'll take a minute or two the first time.

### 3. Run the app locally

```bash
npm run dev
```

You'll see something like `Local: http://localhost:5173`. Open that in your browser. Boom — it's running.

### 4. Stop the server

Press `Ctrl+C` in the terminal.

## Pushing to GitHub (using GitHub Desktop)

1. Open **GitHub Desktop**
2. **File → Add Local Repository** → choose your `iap-finder` folder
3. It'll say "this isn't a git repository — create one?" → click **Create**
4. Write a commit message like "Initial commit: IAP Finder MVP"
5. Click **Commit to main**
6. Click **Publish repository** at the top
7. Name it (e.g., `iap-finder`), pick public, uncheck "Keep this code private", click **Publish**

Done. The repo is now live on GitHub.

## Deploying a live demo (optional, free)

The fastest way to get a live link to put on your GitHub profile:

### Option A: Vercel (recommended)

1. Go to [vercel.com](https://vercel.com), sign in with GitHub
2. Click **Add New → Project**
3. Pick your `iap-finder` repo
4. Click **Deploy** (Vercel auto-detects Vite — no config needed)
5. In ~30 seconds you have a live URL like `iap-finder.vercel.app`

### Option B: GitHub Pages

1. In your repo, go to **Settings → Pages**
2. Under "Build and deployment" → Source: **GitHub Actions**
3. Pick the **Vite** workflow
4. Commit it. In ~2 minutes your site is live at `<username>.github.io/iap-finder`

## Common issues

**`npm: command not found`**
Node.js isn't installed or isn't in your PATH. Reinstall from nodejs.org and restart your terminal.

**Port 5173 already in use**
Either close the other thing using it, or run `npm run dev -- --port 3000` to use a different port.

**The app runs but looks unstyled**
Tailwind didn't compile. Stop the dev server (Ctrl+C), run `npm install` again, and restart with `npm run dev`.

## Next steps

Once it's running and pushed:

- Pin this repo on your GitHub profile
- Add the live demo URL to the repo description
- Take a screenshot of the app and add it to the README under a `## Screenshots` section
- Tweet/post about it linking back to your blog post — it's literally an interactive version of the framework
