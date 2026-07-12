## Purpose

English-default language mode with EN/KO toggle and partial Korean coverage (Hero and Current Focus) for the personal landing page.

## Requirements

### Requirement: English default language mode
The site SHALL default to English for all UI chrome and section copy on first load.

#### Scenario: First visit
- **WHEN** a visitor loads the page with no prior language preference override required by the product
- **THEN** English copy is shown for all sections

### Requirement: Language toggle control
The site SHALL provide an EN/KO language toggle control analogous to a mode switch. The control MUST NOT include a dark-mode or color-theme toggle in v1.

#### Scenario: Visitor switches language
- **WHEN** a visitor selects KO on the language toggle
- **THEN** the language mode becomes Korean for localized strings
- **WHEN** a visitor selects EN
- **THEN** the language mode returns to English

### Requirement: Partial Korean coverage in v1
In v1, Korean translations SHALL be provided for the Hero section and the Current Focus section only. All other sections SHALL remain in English regardless of language mode.

#### Scenario: KO mode with partial coverage
- **WHEN** language mode is KO
- **THEN** Hero and Current Focus display Korean copy
- **AND** Profile Snapshot, Career Arc, Selected Work, Credentials, and Contact body content remain in English

### Requirement: Immediate client-side switch
Changing the language toggle SHALL update localized strings without a full site navigation to a separate language URL being required.

#### Scenario: Toggle without reload navigation
- **WHEN** a visitor changes EN/KO via the toggle
- **THEN** localized Hero and Current Focus strings update in place on the same page
