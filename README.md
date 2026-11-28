# Stein Park — personal homepage

Live: <https://steinpark.netlify.app/>

A single-page portfolio built around a "silicon boot sequence": a boot-log loader, then a fixed WebGL particle field that morphs (wafer → chip die → double helix → neural net → galaxy) as you scroll.

## Stack

- [Vite](https://vite.dev/) + TypeScript (no framework)
- [Three.js](https://threejs.org/) with custom GLSL shaders and Unreal bloom
- [GSAP](https://gsap.com/) — ScrollTrigger and SplitText
- [Lenis](https://lenis.darkroom.engineering/) smooth scroll

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```

## Structure

- `index.html` — all page content
- `src/scene.ts` — particle shapes, scene states, post-processing
- `src/shaders.ts` — vertex/fragment shaders (morph, noise, mouse repulsion)
- `src/main.ts` — loader, Lenis, scroll choreography
- `src/ui.ts` — cursor, magnetic buttons, tilt cards, text scramble, clock
- `src/style.css` — styles and responsive layout

## Deploy

Netlify builds from `main` using `netlify.toml` (`npm run build` → `dist`, Node 22).
The previous React landing page is preserved at tag `v1-react-landing`.
