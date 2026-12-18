# Earth Explorer

**From the surface to its deepest layers.** An immersive, scroll-driven field guide to the planet — its interior, its soil, its topography and the processes that shape the land.

- **Live site:** https://earth-explorer-mu.vercel.app

Every visual in the site is procedural (WebGL / canvas / SVG) — there are no external photographs or stock images.

## Chapters

| Route | Chapter | What's inside |
| --- | --- | --- |
| `/` | Home | Orbiting globe hero and the narrative overview |
| `/earth` | Planet Earth | Interior layers, the rock cycle, planetary facts, quiz |
| `/soil-science` | Soil Science | Soil texture, horizons, properties, conservation, quiz |
| `/topography` | Topography | Contour reading, relief, map tools |
| `/landforms` | Landforms | A field gallery of the shapes a planet wears |
| `/learning-lab` | Learning Lab | Six interactive tools |
| `/glossary` | Glossary | 55 terms across planet, geology, soil and topography |
| `/references` | References & Sources | Where the explanations come from |
| anything else | 404 | A charted route back |

### Learning Lab tools

1. **Texture triangle** — classify a soil by sand, silt and clay percentages
2. **Soil profile explorer** — dig through the horizons
3. **Interactive 3D terrain** — orbit a synthetic landscape and inspect its features
4. **Contour map reading** — transect, drill and practice with a contour map
5. **Earth layers explorer** — compare a stylised cutaway with true scale
6. **Formation simulator** — turn the dials on climate and parent material to simulate centuries of soil formation

Quizzes are built in for several chapters, with best scores stored locally in the browser.

## Tech Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 5](https://vitejs.dev)
- [Tailwind CSS 3](https://tailwindcss.com)
- [Three.js](https://threejs.org) · [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) · [@react-three/drei](https://github.com/pmndrs/drei)
- [GSAP](https://gsap.com) + [Framer Motion](https://www.framer.com/motion/) for motion
- [React Router 6](https://reactrouter.com)
- [Lucide](https://lucide.dev) icons

Fonts: Instrument Serif, Inter and IBM Plex Mono.

## Getting Started

Requires Node.js 18+.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Project Structure

```
src/
  App.tsx, main.tsx   routes and entry
  components/
    layout/     header, footer, search, logo, scroll management
    sections/   chapter sections (hero, interior, soil, topography …)
    tools/      Learning Lab instruments
    ui/         reveal, quiz, primitives
  data/         content, glossary, quizzes, navigation
  lib/          utilities, hooks, texture-triangle & contour maths
  pages/        one component per route
  three/        procedural WebGL scenes and canvas textures
```

Content lives in `src/data`, so copy, glossary entries and quiz questions can be edited without touching the presentation layer.

## Deployment

Deployed on [Vercel](https://vercel.com). `vercel.json` sets:

- the Vite build (`npm run build` → `dist/`)
- a SPA rewrite so deep links such as `/learning-lab` and `/glossary` resolve to `/index.html`
- immutable caching for hashed files under `/assets`

## Accuracy & Accessibility

- Explanations are cross-checked against the sources listed in the References chapter. Simplified teaching models (terrain, globe, soil simulator, contour hill) are synthetic and labelled as such in the interface.
- The site uses semantic landmarks, a skip link, visible keyboard focus, reduced-motion support and live regions for filter and quiz results, aiming for WCAG 2.2 AA.
