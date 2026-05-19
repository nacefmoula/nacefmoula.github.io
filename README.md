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
| Deployment  | GitHub Pages (static export + Actions) |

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

# 3. Production build — outputs a static site to ./out
npm run build

# 4. (optional) preview the exported static site locally
npx serve out
```

## Deploy to GitHub Pages

The project is configured for **static export** (`output: "export"` in
`next.config.js`) and ships a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds and publishes on every push to
`main` — no Vercel, no servers.

### One-time setup

1. Create the repo and push (run from this folder):

   ```bash
   gh repo create nacefmoula.github.io --public --source=. --remote=origin --push
   ```

   > The repo **must** be named `nacefmoula.github.io` for the site to serve
   > at the clean root URL `https://nacefmoula.github.io/`. For any other repo
   > name, set `basePath: "/<repo-name>"` in `next.config.js`.

2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub
   Actions**.

3. That's it. The workflow runs automatically; watch it under the **Actions**
   tab. First deploy takes ~2 min, then the site is live at
   **https://nacefmoula.github.io/**.

### Updating the site

```bash
git add .
git commit -m "Update content"
git push
```

Every push to `main` rebuilds and redeploys automatically.

### Custom domain (optional, GitHub Pro)

Add a `CNAME` file in `public/` containing your domain (e.g. `nacefmoula.dev`),
point the domain's DNS at GitHub Pages, and set it under Settings → Pages.

## License

Personal project © Nacef Moula. Code free to reuse with attribution.
