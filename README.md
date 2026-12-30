# nacefmoula.github.io

My portfolio. The visitor is invited to break three of my projects, and sees that they hold: a network that drops, a button pressed twice, a machine that dies.

Live at https://nacefmoula.github.io

| File | Role |
|---|---|
| `lib/data.ts` | Projects, services and route |
| `app/page.tsx` | The page, section by section |
| `components/JanusDemo.tsx` | Ticket checks with and without a network, on the real screens of Janus |
| `components/RetryDemo.tsx` | An emergency call sent several times and received once |
| `components/ClusterDemo.tsx` | Applications that move when a machine stops |
| `components/Night.tsx` | Trains running on the 3D view of Tunis |
| `app/globals.css` | Colors, layout and motion |

## Run it

```bash
npm install
npm run dev
```

Built with Next.js as a static site. Each push to `main` publishes it on GitHub Pages.

## Pictures

The views of Tunis and the phone screens come from [Janus](https://github.com/nacefmoula/janus), the office screens from [Convoi](https://github.com/nacefmoula/convoi). Map © OpenStreetMap contributors; ground: modified Copernicus Sentinel data 2026; buildings: Overture Maps.
