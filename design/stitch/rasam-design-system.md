# DESIGN.md — Rasam Enterprise Design System (Rasam ERP / CRM)

> **Single Source of Truth** for UI/UX Design, Figma specifications, and the React 19 + TypeScript + Ant Design 6 frontend implementation (`@erprash/ui`).
> Derived directly from all approved production screens (Desktop & Mobile, Light & Dark themes) and authoritative system documents (`CODING_RULES.md`, `tokens.json`).

---

## 1. Visual Theme & Principles

### Mood & Philosophy
- **Identity:** Modern Data-driven + Premium Minimalist + Enterprise Rigor. Designed for intensive operational environments (B2B steel manufacturing, supply chain, credit management, finance, executive approvals).
- **Surface Tone:** Flat, matte, anti-glare surfaces. Zero distracting glassmorphism, zero floating blur/glow, zero skeuomorphism or unnecessary gradients.
- **RTL-First & Typography Dignity:** Strictly crafted from right-to-left. Persian typography (Estedad font family) with native typographic rhythm, balanced line heights, and high-density legibility.
- **Cognitive Clarity:** Dense yet breathing data hierarchy. Primary brand color (`#E71D36`) is treated as high-voltage energy: reserved strictly for the single primary action, critical workflow steps, or live active state. Content and data grids remain crisp, neutral, and high-contrast.

### Do / Don't Principles

| Do | Don't |
|---|---|
| Use semantic tokens from `tokens.json` exclusively with coupled Light and Dark values. | Hard-code HEX, RGB, or arbitrary pixel values in components or pages. |
| Use brand red (`brand-500` / `#E71D36`) solely for primary CTA, active navigation highlight, and real system errors. | Use red for repetitive table buttons, status tags, table row icons, or secondary links. |
| Apply logical CSS properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-*`). | Use physical directions (`left`, `right`, `ml`, `pr`) or `letter-spacing` on Persian copy. |
| Always accompany status colors with explicit text labels and semantic ARIA attributes. | Rely on color alone to convey urgency, status, or business conditions. |
| Format numbers in Persian body text with Persian numerals (`faNum()`), keeping codes, IPs, and UUIDs strictly Latin LTR (`.rasam-ltr`). | Put middle-dot (`·`) next to Persian digits (reads as zero `۰`). |
| In Dark mode, invert surfaces to matte coal `ink-50` (#121214) and `ink-0` (#1C1C1F), softening red text to `brand-text` (#F26B7C). | Use pure `#000000` or oversaturated red backgrounds that cause optical glare and eye strain. |

---

## 2. Color Tokens

### 2.1 Core Brand & Neutral Palette (Ink Scale)

| Token Name | Light Value | Dark Value | Semantic Usage & Contrast Rules |
|---|---|---|---|
| `brand-500` | `#E71D36` | `#E71D36` | Primary action button, active tab/menu pill, brand mark. White text only (contrast > 4.6:1). |
| `brand-600` | `#C81329` | `#FF4D64` | Hover / pressed state for primary brand buttons. |
| `brand-50` | `#FFF1F2` | `#2D1217` | Subtle brand tint, selected row background, primary badge background. |
| `brand-text` | `#E71D36` | `#F26B7C` | Red text, error text, and active inline links in Dark theme (contrast > 5.5:1 against `ink-0`). |
| `ink-0` | `#FFFFFF` | `#1C1C1F` | Surface base: Cards, Modals, Drawers, Flyout Menus, Header Chrome. |
| `ink-50` | `#F6F7F9` | `#121214` | Global Page Canvas background, subtle icon backplates, segmented track. |
| `ink-100` | `#ECEEF2` | `#26262B` | Container borders, subtle dividers, inactive tab hover surface. |
| `ink-200` | `#DDE1E8` | `#35353C` | Default input borders, table borders, panel separators. |
| `ink-300` | `#C2C8D2` | `#4B4B55` | Disabled borders, decorative divider lines, non-interactive visual indicators. |
| `ink-400` | `#9AA2B1` | `#6E6E7C` | Icon placeholders, disabled icons, muted watermark elements. |
| `ink-500` | `#6E7787` | `#9494A3` | Secondary text, helper labels, table column headers, timestamps (contrast ≥ 4.5:1). |
| `ink-700` | `#3B414B` | `#D2D2DC` | Dark muted text, inactive tab text, secondary buttons. |
| `ink-900` | `#14171C` | `#F2F2F5` | Primary text: Headings, table cells, metric digits, input text (contrast ≥ 14:1). |

### 2.2 Functional & Status Tones

| Tone | Token Step | Light Value | Dark Value | Usage Rule |
|---|---|---|---|---|
| **Success** | `success-50`<br>`success-500`<br>`success-700` | `#F0FDF4`<br>`#16A34A`<br>`#15803D` | `#10281A`<br>`#22C55E`<br>`#4ADE80` | Confirmed orders, verified cheques, active credit, passed validations. |
| **Warning** | `warning-50`<br>`warning-500`<br>`warning-700` | `#FFFBEB`<br>`#D97706`<br>`#B45309` | `#2B200A`<br>`#F59E0B`<br>`#FCD34D` | Expiring deadlines, temporary warehouse stock reservation, pending actions. |
| **Danger** | `danger-50`<br>`danger-500`<br>`danger-700` | `#FEF2F2`<br>`#DC2626`<br>`#B91C1C` | `#2D1214`<br>`#EF4444`<br>`#F87171` | Bounced cheques, warehouse stock deficit alert, blocked customer account. |
| **Info** | `info-50`<br>`info-500`<br>`info-700` | `#F0F9FF`<br>`#0284C7`<br>`#0369A1` | `#0E2333`<br>`#38BDF8`<br>`#7DD3FC` | System audit notes, background syncing, ERP tracking info. |
| **Neutral** | `neutral-50`<br>`neutral-500`<br>`neutral-700` | `#F8FAFC`<br>`#64748B`<br>`#475569` | `#1A1D24`<br>`#94A3B8`<br>`#CBD5E1` | Draft records, archived actions, optional fields, standard metadata. |

### 2.3 Visual Categorization & Chart Palette

| Category Token | Light Value | Dark Value | Application |
|---|---|---|---|
| `series-1` (Sales & CRM) | `#2563EB` | `#60A5FA` | CRM modules, Leads, Sales Invoices, Volume charts. |
| `series-2` (Finance & Treasury) | `#059669` | `#34D399` | Cheque tracking, DSO, bank reconciliations, liquid cash. |
| `series-3` (Supply & Warehouse) | `#D97706` | `#FBBF24` | Logistics, physical inventory tonnage, delivery permits. |
| `series-4` (Production / Mill) | `#7C3AED` | `#A78BFA` | Standard billet melt specs, metallurgical test labs. |
| `series-5` (HR & Admin) | `#DB2777` | `#F472B6` | Shifts, personnel leave, executive delegations. |
| `series-6` (Security / Audit) | `#475569` | `#94A3B8` | Cryptographic sign-off logs, OTP approvals, audit trail. |

---

## 3. Typography

### 3.1 Typeface & Stacks
- **Primary Typeface:** `Estedad` (weights: 400 Regular, 500 Medium, 600 SemiBold, 700 Bold), loaded locally via `woff2`.
- **Display & Heading Fallback:** `Vazirmatn`, `Segoe UI`, `Tahoma`, sans-serif.
- **Code & LTR Monospace:** `JetBrains Mono`, `Consolas`, monospace (always wrapped in `.rasam-ltr`).

### 3.2 Type Scale Specification

| Role | Font Size | Line Height | Weight | Tracking | Purpose & Sample Use |
|---|---|---|---|---|---|
| **Display 1 (KPI Big)** | 28px (`1.75rem`) | 36px | 700 | 0 | Executive Dashboard Revenue metrics (`۱۴.۸۵ میلیارد`) |
| **Display 2 (Summary)** | 22px (`1.375rem`) | 30px | 700 | 0 | Modal total price summaries (`۲,۱۱۰,۲۴۰,۰۰۰ تومان`) |
| **Heading 1 (Page Title)** | 18px (`1.125rem`) | 26px | 700 | 0 | Top-level Page Headers (`نمایه جامع ۳۶۰ درجه مشتری`) |
| **Heading 2 (Card Header)** | 16px (`1.0rem`) | 24px | 600 | 0 | Card section titles, Drawer headers, Stepper titles |
| **Heading 3 (Subheader)** | 14px (`0.875rem`) | 22px | 600 | 0 | Section dividers, inner panel titles, list section headers |
| **Body (Default)** | 14px (`0.875rem`) | 22px | 400 | 0 | Default text, form labels (500), input text, descriptions |
| **Table Body (Dense)** | 13px (`0.8125rem`) | 20px | 400 / 500 | 0 | AG Grid cells, product item tables, audit trail log text |
| **Caption / Helper** | 12px (`0.75rem`) | 18px | 400 | 0 | Form helper notes, timestamps (`۱۴:۱۰ پیش`), breadcrumbs |
| **Micro Badge / Tag** | 11px (`0.6875rem`) | 16px | 600 | 0 | Status pill text, VIP badges, counter tags (`۹۹+`) |

### 3.3 Numeral, Currency & Date Display Rules
1. **Persian Digits (`faNum()`):** Obligatory inside Persian prose, table amounts, weights, counts, and dates (e.g. `۲۴,۵۰۰ کیلوگرم`, `۱۴۰۳/۰۸/۲۴`).
2. **Strict LTR Preservation (`.rasam-ltr`):** Tracking codes (`ORD-9425`), National IDs (`10103547890`), Cheque Sayad IDs (`7849-0128-4902`), Phone numbers, and IBANs are strictly formatted with Latin digits and `direction: ltr; display: inline-block;`.
3. **Currency Formatting:** Display currency is **تومان (Toman)** for all human UI displays, with thousands commas (`۲,۱۱۰,۲۴۰,۰۰۰ تومان`). Database transactions remain in integer Rials.
4. **Dates:** Displayed exclusively in Jalali (Solar Hijri) formatted via Tehran timezone (e.g., `۲۴ آبان ۱۴۰۳ — ساعت ۱۰:۳۰`).

---

## 4. Spacing, Sizing & Layout

### 4.1 Spacing Scale (Logical Box Rhythm)

| Token | Size | Used For |
|---|---|---|
| `space-1` | 4px | Micro gaps between icon and text label in tags, internal dot margins. |
| `space-2` | 8px | Gap between inline buttons, input internal padding inline, tag padding. |
| `space-3` | 12px | Compact form item spacing, table cell padding, card header margin. |
| `space-4` | 16px | Standard card inner padding, grid gutter, stepper node gap. |
| `space-6` | 24px | Page body padding, major section gaps, dashboard widget gaps. |
| `space-8` | 32px | Modal outer gutters, page header to content block separation. |

### 4.2 Breakpoints & Layout Dimensions

| Breakpoint | Target Screen | Sidebar Mode | Table Layout | Drawer Behavior |
|---|---|---|---|---|
| **Desktop XL (≥1440px)** | Primary ERP Workstation | Persistent 240px Sidebar | Full DataGrid + Side Panel | 460px Slide-over Side Drawer |
| **Desktop MD (1024px–1439px)** | Standard Laptops | Persistent 68px Mini-bar | Full DataGrid | 400px Slide-over Side Drawer |
| **Tablet (768px–1023px)** | Tablet / Floor Manager | Collapsible Left Drawer | Horizontal Scroll Grid | 90% Viewport Modal/Drawer |
| **Mobile (<768px)** | Warehouse PWA & Mobile App | Fixed Bottom Navigation Bar | Transformed to Card List | Full-screen Stack Route |

### 4.3 Density Variants (DataGrid & Lists)

| Density Mode | Row Height | Cell Padding (Inline / Block) | Font Size | Primary Use Case |
|---|---|---|---|---|
| **Compact** | 38px | 8px / 6px | 12px | Heavy ledger entries, raw inventory skus, log mappers. |
| **Default** (Recommended) | 48px | 12px / 10px | 13px | Customer lists, sales orders, pending approval items. |
| **Comfortable** | 60px | 16px / 14px | 14px | TwoLine cells (Customer name + National ID), rich cartable rows. |

---

## 5. Radius, Borders & Elevation/Shadows

### 5.1 Corner Radius

| Token | Radius Value | Applied Components |
|---|---|---|
| `radius-control` | 8px | Input fields, Select boxes, DatePickers, Search bars, small toolbars. |
| `radius-button` | 10px | All buttons (Primary, Default, Ghost, Danger), segmented pill toggles. |
| `radius-card` | 14px / 16px | Dashboard widgets, panels, modal dialogs, flyout drawers, data cards. |
| `radius-hero` | 20px / 24px | Sticky bottom mobile action bars, urgent notification banners. |
| `radius-full` | 9999px | Status tags, badge counters, avatar circles, icon tile backdrops. |

### 5.2 Borders & Lines
- **Thickness:** Standard 1px solid border throughout UI.
- **Light Theme Borders:** `ink-200` (`#DDE1E8`) for interactive fields; `ink-100` (`#ECEEF2`) for internal card dividers.
- **Dark Theme Borders:** `ink-200` (`#35353C`) for interactive fields; `ink-100` (`#26262B`) for dividers.
- **Focus Ring:** 2px solid `brand-500` with 2px offset (`outline: 2px solid #E71D36; outline-offset: 1px;`).

### 5.3 Elevation / Shadows

| Level | Light Mode Shadow | Dark Mode Shadow | Usage |
|---|---|---|---|
| `shadow-none` | `none` | `none` | Embedded table cells, flat background cards. |
| `shadow-xs` | `0 1px 2px rgba(16, 24, 40, 0.05)` | `0 1px 2px rgba(0, 0, 0, 0.4)` | Status cards, interactive list items, search inputs. |
| `shadow-card` | `0 2px 6px rgba(16, 24, 40, 0.06)` | `0 2px 6px rgba(0, 0, 0, 0.5)` | Dashboard widgets, standard panel containers. |
| `shadow-raised`| `0 8px 16px -4px rgba(16, 24, 40, 0.08)`| `0 8px 20px -4px rgba(0, 0, 0, 0.7)` | Hovered cards, floating quick-preview drawers. |
| `shadow-dialog`| `0 20px 24px -4px rgba(16, 24, 40, 0.12)`| `0 24px 32px -4px rgba(0, 0, 0, 0.85)`| Modals, Notification center drawer, Command palette. |

---

## 6. Iconography

### Rules & Technology
- **Source Library:** `Lucide` (`lucide-react`) re-exported via `@erprash/ui`. Zero external CDN, zero SVG sprite overhead.
- **Stroke Width:** Uniform `1.75px` across all sizes (downscaled to `1.5px` for 24px icons).
- **Standard Sizing:**
  - Micro (Tag / Indicator): `14px × 14px`
  - Inline / Button / Form: `16px × 16px` or `18px × 18px`
  - Standalone Tile / Header: `20px × 20px` or `24px × 24px`
- **RTL Mirroring Rules:**
  - Directional navigation arrows must be mirrored: `ChevronLeft` is **forward/next**, `ChevronRight` is **back/previous**.
  - Document flows, step progression, and breadcrumbs strictly point from right to left (`ORD ⟵ INV ⟵ PAY`).
  - Asymmetric icons (e.g. Phone, Search, Bell, Checkmark, Lock) are **not** mirrored.

---

## 7. Motion & Interaction

### Timings & Easing
- **Curve:** `cubic-bezier(0.4, 0, 0.2, 1)` (Enterprise Standard Ease-Out).
- **Fast (`120ms`):** Button click active state, checkbox toggle, dropdown hover highlights.
- **Mid (`200ms`):** Tooltip fade, Accordion expand/collapse, tab underline slide, modal backdrop opacity.
- **Slow (`300ms`):** Drawer slide-in from left/right, notification panel flyout, page route fade.
- **Accessibility:** `@media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }`.

---

## 8. Components Specification

### 8.1 Buttons (Maps to AntD `Button`)
- **Primary:** Background `brand-500` (`#E71D36`), text `#FFFFFF`, radius 10px, height 40px (desktop) / 44px (touch).
- **Secondary / Default:** Background `ink-0`, border 1px `ink-200`, text `ink-900`.
- **Ghost / Neutral Table Action:** Background transparent, text `ink-500`, hover background `ink-100`.
- **Danger (Action):** Background `danger-500` or ghost with `danger-700` text (for "رد درخواست").
- **States:** Default, Hover (brightness shift), Active (1px transform scale), Focused (brand focus ring), Disabled (opacity 45%, `cursor: not-allowed`).

### 8.2 Inputs, Selects & DatePicker (Maps to AntD `Input`, `Select`, `DatePicker`)
- **Heights:** 40px (Standard Desktop), 44px (Mobile / Touch), 34px (Table Quick Insert row).
- **Border:** 1px solid `ink-200`. Hover: border `ink-400`. Focus: border `brand-500` + 2px focus ring.
- **Jalali DatePicker:** Saturday-first grid, Persian months (`آبان`, `آذر`), Persian numerals, single and range picker modes.

### 8.3 Form Layout & Stepper (Maps to AntD `Form`, `Steps`)
- **Stepper Structure:** 4-step horizontal bar: `۱. انتخاب مشتری و اعتبارسنجی` ⟵ `۲. اقلام و قیمت‌گذاری کالا` ⟵ `۳. شرایط تحویل و تسویه حساب` ⟵ `۴. بازبینی نهایی و تایید`.
- **States:** `Completed` (Green check + muted label), `Active/In-Progress` (Brand red badge + bold label + border), `Pending` (Muted grey circle + light text).

### 8.4 DataGrid (Maps to `AG Grid Community` / Wrapped AntD `Table`)
- **Toolbar:** Global quick search (`Ctrl+K`), Filter Modal trigger button with active filter counter badge, Column visibility/reorder modal trigger, Density switcher, View switcher (Table / Kanban / List), and Excel export button.
- **Bulk-Action Floating Bar:** Appears fixed at viewport bottom when ≥1 row selected (`۲ طرف تجاری انتخاب شده است`). Provides bulk actions: *ارسال پیامک اطلاع‌رسانی*, *تغییر کارشناس مسئول*, *تعلیق اعتبار حساب*.
- **Quick-Insert Row:** Embedded at top or bottom of table for fast SKU and tonnage entry without opening modals.

### 8.5 Side Panel & Drawer (Maps to AntD `Drawer`)
- **Widths:** Desktop: 440px or 480px. Mobile: 100% viewport width.
- **Header:** Title + Subtitle + Close button (`X` on start or end). Sticky footer with primary CTA and secondary dismiss button.
- **Use Case:** Cartable document review, customer quick-summary card, notification drawer.

### 8.6 Modals (Maps to AntD `Modal`)
- **Backdrop:** Light: `rgba(18, 18, 20, 0.45)` with backdrop filter blur 2px. Dark: `rgba(0, 0, 0, 0.75)`.
- **Structure:** Fixed header (Title + Close), Scrollable content body, Fixed footer with action buttons aligned to end.

### 8.7 Tabs (Maps to AntD `Tabs`)
- **Variants:**
  1. *Line Tabs (Subpage Navigation):* Bottom border with 2px brand red indicator (`نمای کلی`, `سفارشات`, `فاکتورها`).
  2. *Segmented Pill Tabs (Filtering):* Encapsulated container on `ink-50` with pill active item (`در انتظار تایید من (۷)`, `وظایف من (۳)`).

### 8.8 Cards & KPI Widgets (Maps to AntD `Card`)
- **Anatomy:** Header (Title + Action/Time range) + Metric Number (Display 1) + Sub-label + Trend Indicator (+۲۸.۴٪ رشد) + Optional Progress Bar (Credit consumption).

### 8.9 Status Tags & Badges (Maps to AntD `Tag`, `Badge`)
- **Pattern:** Always composed of: `Tone Background` + `500 Tone Dot` + `Explicit Persian Word` (e.g., `سبز + دایره + تایید شده`, `زرد + دایره + در انتظار بررسی`, `قرمز + دایره + متوقف`).
- **Badge Count:** Persian numerals, capping at `۹۹+`.

### 8.10 Header & App Shell Chrome
- **Header (80px height):** Logo (Right in RTL) + System Quick Search bar (`Ctrl+K`) + Module Switcher + Theme Toggle (`مثل سیستم / روشن / تیره`) + Notification Bell (with red unread count badge) + User Profile Avatar and Role dropdown.
- **Sidebar (Right in RTL):** Primary 240px wide persistent sidebar with module categories (`میز کار`, `فروش و بازاریابی CRM`, `مالی`, `انبار`, `تولید`, `پرسنل`, `گزارشات`, `کارتابل`). Mini mode collapses to 68px.
- **Mobile Bottom Navigation (Fixed 64px):** 5 thumb-friendly items: `خانه`, `کارها`, `تاییدات (با بج قرمز)`, `پیام‌ها`, `بیشتر`.

---

## 9. Patterns

### 9.1 Customer 360° Profile Layout
- **Hero Identity Zone:** Customer name, corporate legal type, National ID, economic code, VIP tier badge, and credit status.
- **KPI Metrics Strip:** 4 cards side-by-side (Annual Turnover, Commercial Credit Ceiling, DSO Days, Satisfaction Score).
- **Document Flow Chain:** Interactive horizontal visual pipeline showing linked commercial records: `سفارش فروش ORD-9420` ⟵ `فاکتور سامانه مودیان INV-1403` ⟵ `چک و واریز PAY-551`. Clicking any node routes directly to that transaction.

### 9.2 List + Side-Panel Quick Preview
- Selecting any row in the DataGrid slides open the Side Drawer on the left side of the screen without clearing table filters or pagination. The table remains interactively scrollable on the right side.

### 9.3 Multi-Step Sales Order Flow
- Multi-step form with persistent Auto-Sync cloud indicator (`DFT-8841 — ذخیره شد`), inventory stock validator with inline warnings for shortage, and real-time commercial credit quota calculations.

### 9.4 Critical Operations & Permission States
1. **Masked Field (No-Permission State):** Content replaced by bullet dots (`IR۰۰ •••• •••• ۸۴۰۱`), accompanied by a lock icon, permission level badge (`محرمانه سطح ۳`), and a "درخواست مجوز دسترسی موقت" CTA.
2. **Disabled Action with Explicit Reason:** Action buttons are disabled (45% opacity, `not-allowed`) and bound to a Tooltip explaining the exact business block reason (e.g. *«به دلیل وجود چک برگشتی صیادی در خزانه‌داری، ثبت افزایش سقف اعتبار مسدود است»*).
3. **Approval Decision Bar:** Prominent split action buttons: Big Green CTA (`تایید و تصویب`), Big Red Outlined CTA (`رد درخواست`), and Neutral CTA (`ارجاع به همکار / حقوقی`).

---

## 10. Token Mapping for React + Ant Design 6 Implementation

To eliminate Ant Design's default generic look and enforce the Rasam design system through `ConfigProvider`, use this mapping:

| Ant Design Theme Token (`theme.token`) | Rasam Token | Value (Light) | Value (Dark) |
|---|---|---|---|
| `colorPrimary` | `brand-500` | `#E71D36` | `#E71D36` |
| `colorPrimaryHover` | `brand-600` | `#C81329` | `#FF4D64` |
| `colorPrimaryActive` | `brand-700` | `#9F0D20` | `#D8142D` |
| `colorBgBase` | `ink-50` | `#F6F7F9` | `#121214` |
| `colorBgContainer` | `ink-0` | `#FFFFFF` | `#1C1C1F` |
| `colorBgElevated` | `ink-0` | `#FFFFFF` | `#222227` |
| `colorBorder` | `ink-200` | `#DDE1E8` | `#35353C` |
| `colorBorderSecondary` | `ink-100` | `#ECEEF2` | `#26262B` |
| `colorText` | `ink-900` | `#14171C` | `#F2F2F5` |
| `colorTextSecondary` | `ink-500` | `#6E7787` | `#9494A3` |
| `colorTextDisabled` | `ink-400` | `#9AA2B1` | `#6E6E7C` |
| `colorSuccess` | `success-500` | `#16A34A` | `#22C55E` |
| `colorWarning` | `warning-500` | `#D97706` | `#F59E0B` |
| `colorError` | `danger-500` | `#DC2626` | `#EF4444` |
| `colorInfo` | `info-500` | `#0284C7` | `#38BDF8` |
| `borderRadius` | `radius-control` | `8px` | `8px` |
| `borderRadiusLG` | `radius-card` | `14px` | `14px` |
| `controlHeight` | `control.height` | `40px` | `40px` |
| `controlHeightLG` | `control.height-lg` | `44px` | `44px` |
| `fontFamily` | `font.family` | `Estedad, Vazirmatn, sans-serif` | `Estedad, Vazirmatn, sans-serif` |

---

## 11. Normalizations & Deviations from Reference

### Unifications & Normalizations Across Screens:
1. **Control Heights:** Several prototype screens had mixed heights for search bars and inputs (36px, 40px, 44px). **Normalized:** Desktop input/button height is unified to **40px**; touch/mobile action height is unified to **44px**; dense table quick-insert fields are unified to **34px**.
2. **Text Contrast in Dark Mode:** In earlier iterations, pure `#E71D36` red text was used on dark backgrounds, causing eye strain and failing WCAG AA contrast. **Normalized:** All dark-mode red text, links, and inline validation messages are mapped to `brand-text` (`#F26B7C`), while red buttons retain white text on `#E71D36`.
3. **Card Corner Rounding:** Cards varied between 8px and 20px. **Normalized:** Inputs and form controls use `8px`; Buttons use `10px`; Cards, Drawers, and Modals use `14px` (or `16px` on large desktop monitors); Mobile bottom sheets use `20px`.
4. **Document Flow Direction:** Earlier screens showed varied arrow directions. **Normalized:** All process timelines and document flows in RTL strictly advance right-to-left using leftward arrows (`←` / `ChevronLeft`).
5. **Currency Display:** Unified to **تومان (Toman)** with thousands separators for all UI screens, eliminating occasional occurrences of raw Rials in display cards.

---

## 12. Open Decisions & Assumptions

1. **Jalali Calendar Library:** Implementation assumes `dayjs` + `jalaliday` plugin or `@erprash/jalali-datepicker`. The exact server API exchange standard must remain ISO 8601 UTC strings.
2. **Offline Local PWA Storage:** For the mobile warehouse app, indexedDB sync intervals and draft conflict resolution policies require backend consensus.
3. **DataGrid Component Vendor:** While screens reflect AG Grid Enterprise features (column pin, multi-column sort, quick filter), code uses wrapped AntD Table / AG Grid Community. Enterprise license scope should be confirmed.
