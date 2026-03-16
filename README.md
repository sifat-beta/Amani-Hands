# 🌟 Tiny Minds Playland

A premium preschool learning app for ages 2–4, featuring letters, colors, shapes, numbers, and letter tracing.

## Games Included

- 🔤 **Alphabet Shadow Match** — Drag objects to their silhouette shadow (letters A–F)
- 🎨 **Color Garden** — Sort colorful objects into matching baskets
- 🔷 **Shape Castle** — Drag shapes into matching outline slots
- 🔢 **Number Train** — Tap animals to count matching totals
- ✏️ **Letter Tracing** — Finger-trace letters A–F with a glowing guide

## Deploy to Vercel

### Option 1: GitHub → Vercel (recommended)

1. Push this folder to a new GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Leave all settings as default — Vercel auto-detects Next.js
5. Click **Deploy** ✅

### Option 2: Vercel CLI

```bash
npm install -g vercel
cd tiny-minds-playland
npm install
vercel --prod
```

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Tech Stack

- **Next.js 14** (Pages Router)
- **React 18**
- **Pure CSS animations** (no external animation library)
- **Web Audio API** for sound effects (no audio files needed)
- **Pointer Events API** for drag-and-drop (works on touch + mouse)
- **LocalStorage** for star progress persistence
