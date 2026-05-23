# Sync — Demo App

The operating system for athlete brand partnerships.

---

## Deploy to Vercel in 5 steps

### What you need first
- A free [GitHub account](https://github.com)
- A free [Vercel account](https://vercel.com) — sign up with your GitHub

---

### Step 1 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `sync-demo` (or anything you like)
3. Set it to **Private**
4. Click **Create repository**

---

### Step 2 — Upload these files to GitHub

In your new repository, click **uploading an existing file** and drag the entire `sync-app` folder contents:

```
index.html
package.json
vite.config.js
vercel.json
src/
  main.jsx
  App.jsx
  index.css
public/
  favicon.svg
```

Commit directly to main.

---

### Step 3 — Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import** next to your `sync-demo` repository
3. Vercel auto-detects Vite — leave all settings as default
4. Click **Deploy**

Vercel builds and deploys in about 60 seconds.

---

### Step 4 — Get your live URL

Vercel gives you a URL like:
```
https://sync-demo-yourname.vercel.app
```

Share this link directly — no login required for anyone who opens it.

---

### Step 5 — Custom domain (optional)

In Vercel → your project → Settings → Domains, add any domain you own.
If you buy `syncplatform.com` or similar, point it here in minutes.

---

## Run locally (optional)

If you want to preview on your machine before deploying:

```bash
# Install Node.js from nodejs.org first, then:
cd sync-app
npm install
npm run dev
# Open http://localhost:5173
```

---

## Project structure

```
sync-app/
├── index.html          # HTML entry point + Google Fonts
├── package.json        # Dependencies (React 18 + Vite)
├── vite.config.js      # Vite configuration
├── vercel.json         # Vercel deployment settings
├── src/
│   ├── main.jsx        # React root mount
│   ├── App.jsx         # Full Sync demo (all components + data)
│   └── index.css       # Global reset + animations
└── public/
    └── favicon.svg     # Sync bolt emblem favicon
```

---

## Updating the demo

Edit `src/App.jsx` — change data, add screens, update copy.
Push to GitHub and Vercel redeploys automatically in ~30 seconds.

---

## Questions

Built with Claude — ask Claude to make any changes to App.jsx
and paste the updated file back into your GitHub repository.
