## 1. Scaffold

- [x] 1.1 Choose static-friendly frontend stack (e.g. Next.js, Astro, or Vite+React) and scaffold the app in the repo root
- [x] 1.2 Configure base tooling (TypeScript if applicable, lint/format defaults, local dev script)
- [x] 1.3 Export/add the Canva portrait asset under the site’s public/static assets path

## 2. Design system

- [x] 2.1 Define CSS variables for color, type, spacing using The Act–inspired clean minimalist brand-editorial direction (restrained neutrals + one accent; expressive display+sans pairing; non-flat atmosphere)
- [x] 2.2 Establish global layout shell (page canvas, section spacing, responsive breakpoints)
- [x] 2.3 Add 2–3 intentional motion cues for section presence/hierarchy (respect reduced-motion)

## 3. Content model

- [x] 3.1 Create structured content modules for all sections with English as source of truth
- [x] 3.2 Draft LinkedIn-depth English copy for Snapshot, Career Arc, Selected Work, Credentials (public-safe sources only)
- [x] 3.3 Add Korean strings for Hero and Current Focus only; keep other sections English-only
- [x] 3.4 Keep Current Focus at Canva-level blurbs (Agentic AI, frontier computing, human–machine synergy) for later enrichment

## 4. Page sections

- [x] 4.1 Implement Hero: brand, position lines, supporting sentence, mailto CTA, full-bleed portrait (no overlay badges)
- [x] 4.2 Implement Profile Snapshot editorial block
- [x] 4.3 Implement Career Arc narrative nodes (storage foundations → Apple → Galaxy/MX → Meta → Google → Volmue → CP)
- [x] 4.4 Implement Selected Work deep dives for major engagements
- [x] 4.5 Implement collapsible Storage roots disclosure for FTL/NAND legacy detail
- [x] 4.6 Implement Current Focus section (three present-interest axes)
- [x] 4.7 Implement Credentials shelf (awards, patents, publications, skills)
- [x] 4.8 Implement Contact section with mailto and optional LinkedIn link

## 5. Language toggle

- [x] 5.1 Add EN/KO mode toggle control in page chrome (no dark-mode theme toggle)
- [x] 5.2 Wire toggle to swap Hero and Current Focus localized strings in place (default EN)
- [x] 5.3 Verify KO mode leaves Snapshot, Arc, Work, Credentials, and Contact body in English

## 6. QA

- [x] 6.1 Verify section order and first-viewport hero composition on desktop and mobile
- [x] 6.2 Verify email CTA opens mailto:csteinpark@gmail.com
- [x] 6.3 Verify expand/collapse for storage roots and language toggle behavior
- [x] 6.4 Fix layout overflow, typography, and reduced-motion regressions found in QA
