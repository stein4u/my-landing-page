## Purpose

Personal landing page structure, hero composition, responsive layout, contact CTA, and clean minimalist brand-editorial visual language for Stein Park’s site.

## Requirements

### Requirement: Single-page section structure
The landing page SHALL present a single scrollable page with sections in this order: Hero, Profile Snapshot, Career Arc, Selected Work, Current Focus, Credentials, and Contact.

#### Scenario: Visitor loads the page
- **WHEN** a visitor opens the landing page
- **THEN** all required sections are present in the specified order

### Requirement: Hero brand and position
The Hero section MUST display the brand name "Stein Park" at hero-level prominence, the position line communicating Silicon-validated systems thinker and Tier-1 AP · modem V&V, one short supporting sentence, a primary email CTA, and a full-bleed portrait derived from the existing Canva profile photo. The Hero MUST NOT place detached badges, promo stickers, or overlay callout chips on the hero media.

#### Scenario: First viewport reads as one composition
- **WHEN** a visitor views the first viewport on desktop or mobile
- **THEN** the brand, position, supporting line, CTA, and dominant portrait are visible as one composition without secondary marketing blocks (stats strips, schedule snippets, or card grids)

### Requirement: Profile snapshot
The Profile Snapshot section SHALL summarize high-level professional signals (experience tenure, System LSI context, and Tier-1 partners such as Apple, Meta, Google, and Samsung) in a compact editorial block.

#### Scenario: Snapshot is scannable
- **WHEN** a visitor reads the Profile Snapshot section
- **THEN** they can identify tenure and major partner affiliations without reading the full career arc

### Requirement: Responsive layout
The page SHALL be usable on both desktop and mobile viewports without horizontal overflow of primary content.

#### Scenario: Mobile viewport
- **WHEN** a visitor views the page on a narrow mobile viewport
- **THEN** sections stack legibly and the hero remains a coherent composition

### Requirement: Contact CTA
The Contact section and Hero primary CTA SHALL offer email contact via `mailto:csteinpark@gmail.com`.

#### Scenario: Visitor initiates contact
- **WHEN** a visitor activates the primary email CTA
- **THEN** the browser opens a mail compose action addressed to csteinpark@gmail.com

### Requirement: Clean minimalist brand-editorial visual language
The site SHALL follow a clean minimalist brand-editorial visual direction inspired by The Act Cosmetics clean skincare brand web design (Pinterest reference), using CSS design tokens for color, typography, and spacing. The system MUST include: generous whitespace; expressive non-default typography (refined display for brand/titles paired with a clean sans for UI/body—not Inter/Roboto/Arial/system as the primary brand face); a restrained neutral palette with a single precise accent for primary CTA/interactive emphasis; atmospheric treatment beyond a flat single-color page fill; and no hero overlay badges. The site MUST NOT adopt skincare e-commerce modules (cart, product grids, shop flows)—only the visual grammar.

#### Scenario: Visual direction matches brand-minimal reference, not Canva brochure
- **WHEN** a visitor views the landing page
- **THEN** the appearance reads as clean, premium, and editorial (whitespace, restrained neutrals, singular accent, hero photography discipline)
- **AND** it does not read as the prior Canva warm brochure layout or as a card-heavy dashboard
