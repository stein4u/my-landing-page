## Purpose

LinkedIn-depth career narrative content for Stein Park’s landing page—career arc, selected work, storage roots disclosure, current focus interests, credentials, and public-safe sourcing rules.

## Requirements

### Requirement: Career arc narrative
The Career Arc section SHALL present Stein Park’s professional trajectory as narrative nodes covering storage/FTL foundations, Apple Cupertino resident AP work, Galaxy/MX development, Meta XR, Google Nexus, Volmue AP collaboration, and current CP / Slim Modem work, consistent with public aboutme and LinkedIn material.

#### Scenario: Visitor follows the arc
- **WHEN** a visitor reads the Career Arc section
- **THEN** they can follow the progression from storage foundations through Tier-1 AP/modem engagements to current CP work

### Requirement: Selected work depth
The Selected Work section SHALL provide LinkedIn-depth summaries for major engagements including Apple AP verification & validation, Galaxy/MX AP work, Meta XR, Google Nexus/Pixel-related work, Volmue AP collaboration, and CP / Slim Modem silicon verification & validation.

#### Scenario: Visitor inspects a major engagement
- **WHEN** a visitor reads a Selected Work entry for a major engagement
- **THEN** the entry includes role context and publicly shareable outcomes or responsibilities beyond a single company-name label

### Requirement: Collapsible storage legacy
Early FTL and NAND storage projects MUST be summarized under a collapsible or progressive-disclosure “storage roots” treatment so the default read stays focused on Tier-1 AP/modem work while LinkedIn-level detail remains available on demand.

#### Scenario: Visitor expands storage roots
- **WHEN** a visitor expands the storage roots disclosure
- **THEN** additional FTL/storage project detail becomes visible
- **WHEN** the disclosure is collapsed
- **THEN** the page remains focused on the primary Tier-1 arc without requiring those details

### Requirement: Current Focus as present interests
The Current Focus section SHALL present Agentic AI, new frontier computing, and human–machine synergy as current interest axes (not solely future roadmap promises), using at least the existing Canva-level blurbs until richer copy is supplied later.

#### Scenario: Visitor reads Current Focus
- **WHEN** a visitor reads the Current Focus section
- **THEN** three interest axes are listed with short supporting descriptions in a present-interest framing

### Requirement: Credentials shelf
The Credentials section SHALL surface professional evidence including notable awards (at minimum the Samsung SSI appreciation award for business growth), patents, publications, and key skills relevant to silicon V&V and storage/FTL expertise.

#### Scenario: Visitor scans credentials
- **WHEN** a visitor opens the Credentials section
- **THEN** awards, patents or publications, and skills are available as an evidence shelf without interrupting the Hero or Career Arc narrative

### Requirement: Public-safe content only
Career and project copy MUST stay within information already published by the owner (LinkedIn, Canva, aboutme) and MUST NOT invent confidential internal details.

#### Scenario: Content sourcing
- **WHEN** implementers add career or project text
- **THEN** claims map to owner-provided public sources rather than speculative internals
