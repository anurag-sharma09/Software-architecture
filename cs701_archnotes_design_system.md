---
name: "CS701 ArchNotes"
description: "An editorial, blueprint-inspired academic study system for RGPV CS701 Software Architectures, built for focused theoretical reading, architectural diagrams, and pen-paper exam preparation."
---

## Overview

CS701 ArchNotes is designed for final-year Computer Science & Engineering students preparing for pen-and-paper university examinations in Software Architectures. The aesthetic combines **Academic Minimalism** with **Architectural Blueprint Precision**: warm ivory paper surfaces reduce reading fatigue during long study sessions, Oxford cobalt ink anchors structural hierarchy, and amber highlights mark exam-critical definitions, comparison tables, and diagram takeaways.

## Colors

The palette pairs an Oxford Cobalt (`#00236F` / `#1E3A8A`) primary with a warm Amber (`#904D00` / `#D97707`) secondary accent on crisp ivory (`#F9F9F7`) reading surfaces.

- **Primary:** Anchors navigation active states, primary buttons, and structural diagram nodes.
- **Secondary / Accent:** Highlights exam tips, key formulas, and comparison callouts without competing with body text.
- **Surfaces:** Warm neutral paper tones (`#F9F9F7` to `#FFFFFF`) separate the persistent syllabus sidebar, reading canvas, and embedded diagram containers.

```yaml
colors:
  accent: "#D97707"
  success: "#15803D"
  warning: "#B45309"
  light:
    primary: "#00236F"
    on-primary: "#FFFFFF"
    primary-container: "#1E3A8A"
    on-primary-container: "#FFFFFF"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE3"
    on-secondary-container: "#4D2600"
    tertiary: "#4B1C00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBCB"
    on-tertiary-container: "#341100"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9F7"
    on-background: "#1A1C1B"
    surface: "#F9F9F7"
    surface-dim: "#DADAD8"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F4F2"
    surface-container: "#EEEEEC"
    surface-container-high: "#E8E8E6"
    surface-container-highest: "#E2E3E1"
    on-surface: "#1A1C1B"
    surface-variant: "#E1E1EF"
    on-surface-variant: "#444651"
    outline: "#757682"
    outline-variant: "#C5C5D3"
    inverse-surface: "#2F3130"
    inverse-on-surface: "#F1F1EF"
    inverse-primary: "#B6C4FF"
  dark:
    primary: "#B6C4FF"
    on-primary: "#05297A"
    primary-container: "#1E3A8A"
    on-primary-container: "#DCE1FF"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#6E3900"
    on-secondary-container: "#FFDCC3"
    tertiary: "#FFB691"
    on-tertiary: "#552000"
    tertiary-container: "#6E2C00"
    on-tertiary-container: "#FFDBCB"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E2E3E1"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383A38"
    surface-container-lowest: "#0C0F0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#282A29"
    surface-container-highest: "#333534"
    on-surface: "#E2E3E1"
    surface-variant: "#444651"
    on-surface-variant: "#C5C5D3"
    outline: "#8F909D"
    outline-variant: "#444651"
    inverse-surface: "#E2E3E1"
    inverse-on-surface: "#2F3130"
    inverse-primary: "#4059AA"
```

## Typography

This design system pairs **Space Grotesk** for technical, geometric headlines and unit titles, **Instrument Sans** for long-form theoretical study notes and exam answers, and **Space Mono** for architectural notation, ADL snippets, and diagram labels.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The desktop workspace uses a two-zone layout: a persistent 280px left syllabus navigation sidebar (`surface-container-low`) and a centered reading canvas (`max-w-4xl`, ~840px) with generous 32px–48px vertical rhythm between topic sections. On smaller viewports (`< 1024px`), the sidebar collapses behind a top drawer toggle and multi-column comparison grids stack into a single column. A strict 4px/8px spacing scale governs all padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **1px hairline borders** (`outline-variant`) rather than heavy drop shadows. Interactive cards and diagram frames sit on `surface-container-lowest` (`#FFFFFF`) against the `surface` (`#F9F9F7`) canvas, with subtle hover border emphasis.

## Shapes

Crisp editorial geometry: `8px` (`DEFAULT`) for buttons, diagram nodes, and callout boxes; `12px` (`md`) for topic cards and comparison tables; `9999px` (`full`) for syllabus unit badges and topic filter pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and functional. Interactive controls (tab switches, accordion reveals, sidebar topic jumps) respond in `120ms` with `ease-out`, while expandable exam-answer panels enter smoothly in `220ms`. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, structured, professor-grade yet student-friendly. Every concept is explained first in plain intuition ("How to understand it"), then in point-by-point exam-ready bullets, backed by a clean flowchart/diagram and a concrete real-world example.
- **Capitalisation:** Sentence case for body copy, buttons, and topic descriptions; Title Case for Unit titles and official syllabus headings.
- **Terminology:** Use exact RGPV CS701 syllabus terms (e.g., *Components & Connectors*, *Architecture Business Cycle*, *Architectural Pattern*, *Reference Model*).
- **Button and action labels:** Action-oriented verb phrases (`Switch to Exam Mode`, `Jump to Diagram`, `Mark Topic Revised`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
