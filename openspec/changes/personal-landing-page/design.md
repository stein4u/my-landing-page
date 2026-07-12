## Context

Greenfield repo with OpenSpec tooling and `aboutme.md` only—no app yet. The public reference is a Canva site that is visually soft and content-light. Stein Park’s LinkedIn and about notes describe a dense Tier-1 AP/modem V&V career (Apple resident → Galaxy/MX → Meta XR → Google Nexus → Volmue → CP/Slim Modem) plus storage/FTL roots. Stakeholders: Stein Park (owner); primary audience: collaborators, recruiters, and peers who need a credible professional signal.

Constraints from discovery:
- Visual reference: [The Act Cosmetics clean minimalist brand design](https://pin.it/7tknMAoRG) (and live brand sites such as [theact-labs.com](https://theact-labs.com/))—clean, premium, editorial; not Canva’s warm brochure clutter.
- Canva portrait reused as full-bleed hero media (person-as-hero, analogous to product-hero photography).
- English-first; EN/KO toggle; Korean limited to Hero + Current Focus in v1.
- No dark-mode theme toggle.
- Current Focus keeps Canva-level copy for now; deepen later.
- Framework/hosting chosen at implementation time.
- Content remains LinkedIn-dense; the minimalist reference governs **visual system**, not content thinness.

## Goals / Non-Goals

**Goals:**
- Ship a single-page personal landing with dense, scannable professional content.
- Make brand and position hero-level: **STEIN PARK** + Silicon-validated systems thinker / Tier-1 AP · modem V&V.
- Structure content so LinkedIn depth is readable (arc + selected work + credentials shelf), not a raw resume dump.
- Support language mode via EN/KO toggle with clear default (EN).
- Work well on desktop and mobile.

**Non-Goals:**
- Blog, CMS, auth, or backend APIs in v1.
- Full Korean localization of all sections in v1.
- Dark mode / multi-theme system.
- Pixel-perfect recreation of the Canva layout.
- Final hosting/CI decision locked in this design (deferred to implement/deploy).
- Deep Current Focus narratives beyond existing Canva interest blurbs.

## Decisions

### 1. Page information architecture
**Choice:** Fixed section order — Hero → Profile Snapshot → Career Arc → Selected Work → Current Focus → Credentials → Contact.

**Rationale:** Separates first impression (Hero), proof signals (Snapshot), story (Arc), depth (Work), present tense (Focus), evidence shelf (Credentials), and CTA (Contact). One job per section.

**Alternatives considered:** Canva-like About → Interests → Projects (too thin); pure chronological resume (poor for landing scan).

### 2. Visual system: clean minimalist brand-editorial (The Act reference)
**Choice:** Adopt the clean luxury-minimal language of The Act Cosmetics brand web design as the primary visual north star:
- **Composition:** Generous whitespace; one clear focal image; sparse chrome; sections breathe rather than tile into card grids.
- **Hero:** Full-bleed portrait treated like a brand product-hero (edge-to-edge visual plane). Brand name at hero scale; one position line; one supporting sentence; one CTA. No overlay badges/stickers.
- **Typography:** Editorial contrast—refined display face for brand/section titles + clean geometric sans for UI/body (expressive, not Inter/Roboto/Arial defaults). Tight nav-style labels in uppercase tracking where it aids hierarchy.
- **Palette:** Restrained neutrals (cool off-white / stone / charcoal / soft metal-gray atmosphere) with **one precise accent** for CTA and key interactive states (inspired by The Act’s singular green accent—not purple gradients, not terracotta-on-cream AI cliché).
- **Atmosphere:** Soft tonal fields, photographic depth, or subtle material texture—avoid flat single-color pages and avoid dense broadsheet hairline layouts.
- **Motion:** 2–3 quiet, intentional cues (fade/rise of sections, hero settle, focus emphasis)—spa-brand calm, not particle noise.
- **Cards:** Default none; use only for true interaction (e.g. storage-roots expand).

**Rationale:** User selected [this Pinterest reference](https://pin.it/7tknMAoRG) after the denser-content brief. The Act look reconciles “professional and composed” with editorial presence: calm surface, strong brand type, hero photography discipline—while LinkedIn-depth content lives in the scroll below.

**Alternatives considered:** Hard engineering/monospace lab aesthetic (superseded by this reference); evolve Canva warm olive brochure (rejected); dark cyber default (rejected).

**Adaptation note:** Do not copy skincare e-commerce patterns (cart, product grids, shop modules). Borrow **visual grammar** only—whitespace, type pairing, accent restraint, hero photography—and map it onto the personal career IA.

### 3. Content model as structured data
**Choice:** Keep copy in typed content modules (e.g. JSON/TS/MDX) keyed by section, with `en` and optional `ko` fields. English is source of truth.

**Rationale:** Enables i18n toggle without duplicating components; later KO expansion is additive.

**Alternatives considered:** Hardcoded JSX strings (harder to localize); full i18n framework early (overkill for two locales / partial KO).

### 4. i18n UX
**Choice:** Persistent EN/KO control (nav or hero chrome). Default `en`. Switching updates Hero and Current Focus strings immediately; other sections stay English and remain visible.

**Rationale:** User asked for language toggle “like dark mode” as a mode pattern, language only; KO scope explicitly Hero+Focus.

**Alternatives considered:** Separate `/ko` route (unnecessary for partial copy); hide English sections when KO selected (would gut the page).

### 5. Career depth presentation
**Choice:** Career Arc as narrative nodes (not every job row). Selected Work as deep dives for Apple AP V&V, Galaxy/MX, Meta XR, Google Nexus/Pixel, Volmue, CP/Slim Modem. Older FTL/storage projects under a collapsed “Storage roots” / expand pattern. Credentials shelf for awards, patents, publications, skills.

**Rationale:** LinkedIn-level depth without forcing every 2000s FTL project into the first read.

**Alternatives considered:** Full LinkedIn dump (too long); Canva three-logo cards (too shallow).

### 6. Tech stack deferred
**Choice:** Implementation picks a modern static-friendly frontend (e.g. Next.js, Astro, or Vite+React) when applying tasks. Design requires: componentized sections, CSS variables, client language state, mailto contact, asset for portrait.

**Rationale:** User deferred stack; proposal allows TBD. Any choice must support responsive layout and light client interactivity (toggle, expand).

**Alternatives considered:** Locking Next.js now (premature per user).

### 7. Contact
**Choice:** Primary CTA `mailto:csteinpark@gmail.com` (from Canva). Optional LinkedIn URL in Contact/footer.

**Rationale:** Matches existing public CTA; no form backend in v1.

## Risks / Trade-offs

- **[Risk] Partial KO feels incomplete** → Mitigation: Label UI clearly; document that KO expands later; keep English body always available.
- **[Risk] LinkedIn-level copy makes the page long** → Mitigation: Arc + expand/collapse for legacy; strong section headlines; scannable meta (years, partners).
- **[Risk] Portrait rights / export quality from Canva** → Mitigation: Export high-res asset into `public/`; confirm personal use OK (owner’s photo).
- **[Risk] Confidential program details (Meta/Google/Samsung)** → Mitigation: Stick to publicly stated LinkedIn/Canva/aboutme phrasing; avoid internal codenames beyond what owner already publishes.
- **[Risk] Stack TBD slows apply** → Mitigation: First implementation task is “choose and scaffold stack”; rest of tasks stay stack-agnostic where possible.
- **[Trade-off] Calm brand-minimal surface vs. dense LinkedIn content** → Keep Hero spa-clean (brand, position, one line, CTA, portrait); put density in Arc/Work/Credentials with breathing section rhythm, not card clutter.

## Migration Plan

1. Scaffold app and design tokens.
2. Port portrait and English content from Canva / aboutme / LinkedIn.
3. Add KO strings for Hero + Focus.
4. Local preview QA (desktop/mobile, toggle, expand).
5. Deploy when hosting chosen; keep Canva live until cutover.
6. Rollback: leave Canva URL as fallback if deploy fails.

## Open Questions

- Exact framework (Next vs Astro vs Vite)—decide in first apply task.
- Hosting target (GitHub Pages, Vercel, etc.).
- Whether LinkedIn link appears in header, footer, or both.
- When to enrich Current Focus beyond Canva blurbs (out of v1 scope).
- Exact accent hex (The Act–like green vs another single accent)—pick during design-token task; keep to one accent.
