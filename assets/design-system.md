---
name: "GIS Gynix — Spatial Precision"
description: "Minimal architectural design system for GIS Gynix, pairing warm stone surfaces and deep forest-olive authority with copper-amber accents and 3D geospatial depth."
---

## Overview

GIS Gynix is a geospatial intelligence and US municipal zoning data platform built for proptech engineers, real estate analysts, and acquisition teams. The interface balances **editorial cartographic authority** with **minimal architectural clarity**: generous warm-stone whitespace, crisp hairline parcel-grid borders, and tactile 3D isometric layer stacks that make complex municipal zoning shapes, dimensional controls, and permitted land uses (PLUs) feel tangible and immediately scannable.

The visual language is rooted in **Minimalism** and **Precision Cartography**, using light mode as the primary canvas (`#F9F9F7`) with deep forest-olive (`#182519` / `#2D3B2D`) for primary actions and warm copper-amber (`#9B4500`) reserved for live data highlights, zoning district tags, and active 3D layer indicators.

## Colors

The palette pairs a grounded, high-contrast forest-olive primary with a warm copper-amber secondary accent over a warm architectural stone surface. Light mode is the default presentation; dark mode tokens are provided for code/API inspection panels and future dark views.

- **Primary (`#182519` / `#2D3B2D`):** Conveys institutional reliability and geospatial precision. Used for primary CTAs (`Book Us`, `Explore Zoning Data`), active navigation states, and key structural headings.
- **Secondary (`#9B4500`):** Warm copper-amber accent used sparingly for live coverage badges, active 3D parcel layer highlights, and key metrics.
- **Surface Hierarchy:** Warm stone neutrals (`#F9F9F7` → `#F4F4F2` → `#EEEEEC`) separate content tiers without heavy drop shadows.

```yaml
colors:
  brand-olive: "#2D3B2D"
  brand-copper: "#B45309"
  light:
    primary: "#182519"
    on-primary: "#FFFFFF"
    primary-container: "#2D3B2D"
    on-primary-container: "#E5F5E1"
    secondary: "#9B4500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBCA"
    on-secondary-container: "#682C00"
    tertiary: "#311C22"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#483137"
    on-tertiary-container: "#FDDAE1"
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
    surface-variant: "#E0E4DC"
    on-surface-variant: "#444842"
    outline: "#747872"
    outline-variant: "#C4C8C0"
    inverse-surface: "#2F3130"
    inverse-on-surface: "#F1F1EF"
    inverse-primary: "#BBCBB8"
  dark:
    primary: "#BBCBB8"
    on-primary: "#263426"
    primary-container: "#2D3B2D"
    on-primary-container: "#D7E7D3"
    secondary: "#FFB68E"
    on-secondary: "#532200"
    secondary-container: "#AB4C00"
    on-secondary-container: "#FFE2D5"
    tertiary: "#E0BEC5"
    on-tertiary: "#402A30"
    tertiary-container: "#483137"
    on-tertiary-container: "#FDDAE1"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E2E3E1"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383A38"
    surface-container-lowest: "#0D0F0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#282A29"
    surface-container-highest: "#333534"
    on-surface: "#E2E3E1"
    surface-variant: "#444842"
    on-surface-variant: "#C4C8C0"
    outline: "#8E928B"
    outline-variant: "#444842"
    inverse-surface: "#E2E3E1"
    inverse-on-surface: "#2F3130"
    inverse-primary: "#536252"
```

## Typography

A three-role typographic hierarchy pairs **Fraunces** (editorial serif) for display and section headlines with **Geologica** (clean humanist sans) for UI and body copy, and **Red Hat Mono** for zoning codes, coordinates, and API payloads.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1.1px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Fraunces"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Geologica"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Geologica"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Geologica"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Geologica"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geologica"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geologica"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geologica"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Geologica"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geologica"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Geologica"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The desktop layout uses a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) with generous outer margins (`32px` on desktop, `20px` on mobile) and a strict `8px` base rhythm (`4px` half-step for micro-alignments). Sections alternate between asymmetric two-column splits and structured 3-column bento grids, separated by `72px`–`96px` vertical breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-md: 64px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **1px low-contrast architectural hairlines** (`outline-variant`) rather than heavy drop shadows. Interactive 3D geospatial elements (such as the isometric zoning layer stack and tilted parcel cards) use subtle, diffused olive-tinted ambient shadows (`0 20px 40px -15px rgba(24, 37, 25, 0.12)`) to convey physical elevation above the map plane.

## Shapes

Crisp architectural corners reinforce the precision of parcel boundaries and CAD/GIS geometry: `6px` for buttons and form inputs, `8px` for primary cards and data containers, and `9999px` reserved strictly for status pills and zoning district tags.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is tactile, spatial, and restrained. Interactive 3D parcel layers respond smoothly to pointer tilt and hover with GPU-composited `transform` transitions, while state changes land in `150ms` so controls feel immediate. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  spatial-lift:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technically credible, and concise. Speak like a senior geospatial engineer advising a proptech CTO or real estate acquisitions lead. Avoid marketing fluff ("reimagine", "seamlessly", "elevate").
- **Capitalisation:** Sentence case for section headlines and body copy; Title Case for navigation items (`Home`, `Services`, `About`, `Zoning Intel`) and primary CTA (`Book Us`).
- **Terminology:** Always use exact domain terms: *Zoning Shapes*, *Dimensional Controls*, *Permitted Land Uses (PLUs)*, *Municipalities*, *Parcels*, *GeoJSON / REST API*.
- **Numbers & coordinates:** Tabular figures (`tabular-nums`) for all parcel counts, municipal coverage stats, setbacks, and FAR values.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
