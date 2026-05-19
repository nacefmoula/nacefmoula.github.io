# Nacef Moula — Portfolio

A single-page personal portfolio with a **"Sleek Terminal"** aesthetic — clean
dark mode, sticky split layout, cursor spotlight, and clickable terminal
commands that type themselves out for you.

Built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack

| Layer       | Choice                                 |
| ----------- | -------------------------------------- |
| Framework   | Next.js 14 (App Router)                |
| Styling     | Tailwind CSS 3                         |
| Animation   | Framer Motion                          |
| Icons       | lucide-react                           |
| Fonts       | Inter + JetBrains Mono (`next/font`)   |
| Deployment  | Vercel (zero-config)                   |

## Project Structure

```
app/
  layout.tsx          # fonts + metadata
  page.tsx            # split-screen layout
  globals.css         # Tailwind + terminal theme
components/
  Hero.tsx            # left pane: typed name, nav, socials
  Nav.tsx             # scroll-spy navigation
  Spotlight.tsx       # cursor-tracking radial glow
  TerminalWindow.tsx  # reusable IDE/terminal window + clickable command
  SocialLinks.tsx
  sections/           # About, Skills, Projects, Experience, Contact
hooks/
  useTypewriter.ts    # replayable typing effect
  useActiveSection.ts # IntersectionObserver scroll-spy
lib/
  data.ts             # ALL content lives here — edit this file to update
```

> To change any text, projects, or links, edit **`lib/data.ts`** only.

## Run Locally

You need **Node.js 18.17+** (Node 20 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# open http://localhost:3000

# 3. Production build (run this before deploying to catch errors)
npm run build
npm run start
```

## Deploy to Vercel

This project is zero-config for Vercel. Pick one path:

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel        # install the CLI once
vercel                 # preview deployment (follow the prompts)
vercel --prod          # promote to production
```

### Option B — GitHub + Vercel Dashboard (recommended for auto-deploys)

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/nacefmoula/portfolio.git
git push -u origin main
```

Then go to **[vercel.com/new](https://vercel.com/new)**, import the
`portfolio` repository, and click **Deploy**. Vercel auto-detects Next.js — no
settings needed. Every push to `main` redeploys automatically.

## License

Personal project © Nacef Moula. Code free to reuse with attribution.
