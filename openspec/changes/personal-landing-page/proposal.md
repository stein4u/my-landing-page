## Why

The existing Canva homepage ([steinpark.my.canva.site](https://steinpark.my.canva.site/)) is too thin for Stein Park’s Tier-1 silicon career: it compresses decades of AP/modem V&V work into a short brochure. A owned, code-based personal landing page should present a denser professional narrative in a clean minimalist brand-editorial visual language (The Act Cosmetics reference), while keeping English-first localization and room to deepen Current Focus later.

## What Changes

- Build a greenfield personal landing site from an empty repo (replace Canva as the primary public intro).
- Present Stein Park as a **Silicon-validated systems thinker** focused on **Tier-1 AP · modem V&V**, with LinkedIn-depth career, project, and credential content.
- Use a **clean minimalist brand-editorial** visual language inspired by [The Act Cosmetics / clean skincare brand design](https://pin.it/7tknMAoRG) (generous whitespace, refined type, restrained neutrals + one precise accent, product-hero photography discipline)—not Canva’s warm brochure, and not a noisy tech-dashboard look—with the Canva portrait as the full-bleed hero visual.
- Ship page sections: Hero, Profile Snapshot, Career Arc, Selected Work, Current Focus, Credentials, Contact.
- Add an **EN/KO language toggle** (English default); Korean copy for **Hero + Current Focus only** in v1 (other sections remain English).
- Treat Current Focus (Agentic AI, new frontier computing, human–machine synergy) as a **current interests** axis; keep Canva-level wording for now and allow later enrichment.
- Defer framework/hosting stack choice to implementation; no dark-mode theme toggle in v1.

## Capabilities

### New Capabilities

- `landing-page`: Single-page personal site structure, content sections, responsive layout, and contact CTA.
- `career-content`: LinkedIn-depth profile narrative—career arc, selected work (Apple / Galaxy / Meta / Google / Volmue / CP), credentials (awards, patents, publications), and collapsible storage/FTL legacy.
- `i18n-toggle`: English-default language mode with EN/KO toggle; v1 Korean limited to Hero and Current Focus.

### Modified Capabilities

- (none — greenfield; no existing specs)

## Impact

- New application codebase under this repo (stack TBD at implement time).
- Content sources: `aboutme.md`, [LinkedIn experience](https://www.linkedin.com/in/hyung-seok-park-58436761/details/experience/), Canva site copy/portrait.
- Replaces Canva site as the intended public landing once deployed (deployment target TBD).
- No backend/API required for v1 (static or statically exportable site is sufficient).
