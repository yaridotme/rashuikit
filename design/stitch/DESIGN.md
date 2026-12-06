---
name: Rasam Enterprise Design System
colors:
  surface: '#fcf8fb'
  surface-dim: '#dcd9dc'
  surface-bright: '#fcf8fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7ea'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#5d3f3e'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#926e6d'
  outline-variant: '#e7bdba'
  surface-tint: '#bf0025'
  primary: '#be0025'
  on-primary: '#ffffff'
  primary-container: '#e71d36'
  on-primary-container: '#ffffff'
  inverse-primary: '#ffb3b0'
  secondary: '#545f73'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f8'
  on-secondary-container: '#586377'
  tertiary: '#006777'
  on-tertiary: '#ffffff'
  tertiary-container: '#008295'
  on-tertiary-container: '#ffffff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b0'
  on-primary-fixed: '#410006'
  on-primary-fixed-variant: '#93001a'
  secondary-fixed: '#d8e3fb'
  secondary-fixed-dim: '#bcc7de'
  on-secondary-fixed: '#111c2d'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#a5eeff'
  tertiary-fixed-dim: '#75d4e9'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#004e5a'
  background: '#fcf8fb'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  display-lg:
    fontFamily: Estedad
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 44px
  display-lg-mobile:
    fontFamily: Estedad
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 36px
  headline-lg:
    fontFamily: Estedad
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 34px
  headline-md:
    fontFamily: Estedad
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 30px
  title-lg:
    fontFamily: Estedad
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Estedad
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Estedad
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Estedad
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Estedad
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Estedad
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Estedad
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
  table-data:
    fontFamily: Estedad
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system establishes a high-density, RTL-first enterprise visual language engineered specifically for Iranian resource management, financial, and organizational workflows. It projects operational rigor, clarity, and rapid scannability without visual excess. 

The aesthetic is clean, precise, and structural—marrying modern corporate minimalism with high-density data utility. Matte surfaces replace heavy drop shadows; high-contrast typography and subtle hairline dividers anchor complex tabular views. The emotional tone is deliberate, disciplined, and institutional, inspiring trust and command over mission-critical enterprise operations.

## Colors

The palette balances a sharp, decisive action red (`#E71D36`) against a deeply neutral ink continuum to maintain extreme legibility during prolonged operational sessions.

### Light Mode
- **Canvas (ink-50):** `#F6F6F8` — Matte foundation for maximum contrast separation.
- **Surface / Card (ink-0):** `#FFFFFF` — Crisp container layer.
- **Primary Text (ink-900):** `#161618` — Authoritative typographic contrast.
- **Muted Text (ink-500):** `#64646E` — De-emphasized metadata, table captions, and secondary labels.
- **Borders & Dividers (ink-100):** `#E4E4E8` — Hairline structural definitions.

### Dark Mode
- **Canvas (ink-50):** `#121214` — Low-emissive background preventing operator eye fatigue.
- **Surface / Card (ink-0):** `#1C1C1F` — Elevated functional surface.
- **Primary Text (ink-900):** `#F4F4F6` — High-clarity foreground.
- **Muted Text (ink-500):** `#9E9EA8` — Balanced secondary layer.
- **Borders & Dividers (ink-100):** `#2B2B30` — Subtle tonal grid lines.

### Functional Roles
- **Primary Action (Brand-500):** `#E71D36` — Key system triggers, affirmative state commits, and active indicators.
- **Semantic Accents:** Success (`#10B981`), Warning (`#F59E0B`), Critical Error (`#E71D36`), Information (`#3B82F6`).

## Typography

The design system is strictly RTL-first, typeset in the Persian variable font `Estedad`. Numbers and tabular figures must adopt Persian numeric forms (`fa-IR`) for currency, operational metrics, and reporting units.

- **Weight Hierarchy:**
  - `700` (Bold): Page-level titles, primary KPI numbers, modal action anchors.
  - `600` (SemiBold): Section headings, table column headers, form group titles.
  - `500` (Medium): Interactive control labels, chips, and tabular data values.
  - `400` (Regular): Body descriptions, input placeholders, helper text, and audit trails.
- **RTL Baseline Rhythm:** Estedad requires slightly expanded line heights compared to Latin typefaces to prevent diacritics and complex character stacking from clashing across dense rows.

## Layout & Spacing

The structural shell is defined by a persistent 80px high top header and a collapsible two-tier right-side navigation sidebar (260px primary tier, 220px secondary sub-tier).

- **Grid Architecture:** 12-column fluid grid system across desktop screens with a 24px gutter and 32px external canvas margin.
- **Responsive Adaptations:**
  - **Desktop (≥ 1280px):** Two-tier right sidebar pinned, 80px header fixed, 12 columns.
  - **Tablet (768px – 1279px):** Secondary sidebar collapses to an off-canvas drawer or compact 72px icon rail. Gutters drop to 16px.
  - **Mobile (< 768px):** Single-column layout. Both sidebar levels collapse behind a right-side sliding sheet. Header height adapts to 64px.
- **Information Density:** Row heights across dense tables are standardized at 40px (compact) and 48px (comfortable), preserving viewport capacity for complex ledger views.

## Elevation & Depth

This system avoids decorative, heavy drop shadows in favor of a clean, matte, low-contrast border architecture. Depth is communicated structurally through layered surface planes and crisp outlines.

- **Surface Tiers:** Background (`ink-50`) provides the base canvas. Cards, sidebars, and workspaces sit on `ink-0`.
- **Structural Outlines:** Surfaces are framed with a hairline 1px border (`ink-100`), ensuring sharp, architectural division even on low-gamut enterprise monitors.
- **Overlays & Modals:** Floating elements (dialogs, dropdowns, contextual popovers) utilize a 1px border (`ink-100`) combined with an ultra-subtle, ambient shadow: `0 8px 24px rgba(0, 0, 0, 0.08)` in light mode, and `0 8px 32px rgba(0, 0, 0, 0.45)` in dark mode.

## Shapes

The design system follows a rigid, calibrated hierarchy of corner radii to maintain enterprise precision across varied component scales:

- **Form Controls & Inputs:** `8px` — Crisp, functional, and compact.
- **Buttons & Chips:** `12px` — Tactile and clearly distinguishable from standard data fields.
- **Cards, Panels & Data Tables:** `16px` — Unified containment for enterprise widgets and data groups.
- **Hero Containers & Core Modals:** `24px` — Distinct boundary for high-level dialogs and major onboarding banners.

## Components

All components are rendered using Lucide SVG icons mirrored appropriately for RTL contexts (directional chevrons, flow arrows, and sequence paths flip horizontally).

### Buttons
- **Primary:** Filled `brand-500` (`#E71D36`) with white text. Height: 40px (default), 32px (compact). Radius: `12px`. Hover state: `#CE172E`.
- **Secondary / Outlined:** Surface `ink-0`, 1px border `ink-100`, text `ink-900`. Hover state: surface `ink-50`.
- **Ghost:** Transparent background with `ink-900` text, transitioning to `ink-50` on hover.

### Input Fields & Controls
- **Text Inputs & Dropdowns:** 40px height, `8px` corner radius, `ink-0` background, 1px border in `ink-100`. Active focus rings apply a 2px `brand-500` stroke with no blur glow.
- **Checkboxes & Radios:** `8px` radius for checkboxes, full circle for radios. Selected state fills with `brand-500` displaying a white glyph.

### Data Tables (Enterprise Ledger)
- **Header:** Height: 44px, surface `ink-50`, text `ink-500`, typography `label-sm` (SemiBold), uppercase RTL alignment with border-bottom in `ink-100`.
- **Rows:** 40px/48px height, alternating or clean white rows separated by 1px `ink-100` borders. Hover state shifts row surface to `ink-50`. Right-aligned text, right-aligned status indicators, and left-aligned numeric currency outputs.

### Navigation Sidebar (Two-Level RTL)
- **Primary Rail (260px, Right):** Background `ink-0`, 1px border-left `ink-100`. Nav items feature 20px Lucide icons on the right, label on the left, and an active red indicator bar pinned to the extreme right edge.
- **Secondary Panel (220px, Sub-rail):** Background `ink-50`, containing tree-level submenu navigation and filter taxonomies.

### Chips & Badges
- **Status Badges:** Radius: `12px`, padding: 2px 10px, font: `label-sm`. Success uses 10% tint green background with 100% green text; Error/Pending states follow corresponding semantic tints.
- **Filter Chips:** Radius: `12px`, border: 1px `ink-100`, background `ink-0`. Active state utilizes `brand-500` foreground and subtle red-tinted surface.