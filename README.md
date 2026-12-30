# nacefmoula.github.io

My portfolio, drawn as a transit map: six lines, one for each project. Pointing at a stop lights up its line, and a click goes to the project.

Live at https://nacefmoula.github.io

## Change the content

Everything written on the page is in [`lib/data.ts`](lib/data.ts): projects, services, tools and route. The map and the colors follow it.

| File | Role |
|---|---|
| `components/NetworkMap.tsx` | The map, computed from the list of projects |
| `components/Art.tsx` | One drawing per project |
| `app/globals.css` | Colors, layout, dark mode, motion |

## Run it

```bash
npm install
npm run dev
```

Built with Next.js as a static site. Each push to `main` publishes it on GitHub Pages.
