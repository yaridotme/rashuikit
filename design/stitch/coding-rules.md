# CODING_RULES — Rasam ERP frontend

Frontend and UI rules for the ERP Rash internal panel. Use them together with the Rasam design system (`index.html`, `tokens.json`, `tokens.css`).
Sources: the repo's `CLAUDE.md`, the lexa kit (`.claude/skills/lexa/`), `brand/rasam/BRAND.md`, `docs/04-standards/07-brand.md`, `docs/03-tech/04-frontend.md`, decision 007, the MainPanel brand implementation, and the existing code in `frontend/`.

**Precedence:** the project's own docs and `tokens.json` come first. Generic design advice never overrides them.

---

## 1. Stack

- **React 19 + TypeScript + Vite**, in a pnpm monorepo.
- **Ant Design 6** is the component library. It uses the custom Rasam theme `rasamTheme(mode)`, applied once by `RasamProvider`: `ConfigProvider direction="rtl"`, locale `fa_IR`, inside AntD's `App`.
- **Icons: Lucide** (`lucide-react`, re-exported by the kit as `Lucide`). New screens use Lucide. AntD icons stay inside AntD components and in older code.
- **Data grid: AG Grid Community**, wrapped as `DataGrid`. It is right-to-left, Persian, and uses the brand colours.
- **Dashboard layout:** `react-grid-layout`, wrapped as `DashboardGrid`.
- **Dates:** `dayjs` + `jalaliday` for the Jalali `DatePicker`. Display formatting uses the browser's `Intl` (`fa-IR-u-ca-persian`).
- **Data and routing:** TanStack Query and React Router. Real-time data is a WebSocket that only says "topic X changed". The data itself is always re-read over REST.
- **Styling in practice:**
  - Inline React `style={{…}}` objects, using **logical properties** (`marginBlockEnd`, `paddingInline`, `inlineSize`).
  - AntD theme tokens, through `theme.useToken()` or the exported `tokens`.
  - One small global stylesheet in the kit, with `rasam-`-prefixed classes.
  - **No Tailwind** in this project.
- **No CDN, external font, external library or external API** on the critical path. Fonts and icons are bundled locally.

## 2. Modular structure and folders

```
frontend/
  apps/panel      internal panel (+ warehouse PWA)
  apps/portal     agent portal (external server)
  packages/ui     Rasam kit on AntD — the ONLY place antd is imported
  packages/api-client   typed client generated from the backend OpenAPI (never hand-edited)
  packages/realtime     WebSocket connection (useLive)
```

- Package names are `@erprash/<name>`.
- Apps import every UI piece from `@erprash/ui`, never from `antd` or `@ant-design/*`. ESLint enforces this.
- Each domain gets its own folder in the app (`calls/`, `parties/`, `identity/`, `office/`, `org/`, `items/`, `inbox/`, `dashboard/`, `comments/`, `files/`). Each folder holds:
  - its page and modal components;
  - one `queries.ts` with that domain's TanStack Query hooks.
- Cross-domain pages live in `pages/`.
- **One page registry:** `apps/panel/src/pages.ts` feeds the side menu, the header search and the breadcrumb. A new page adds one row there: `menu`, `search`, `keywords`, `can` (the permission it needs), and `parent`.
- All pages render inside one error-boundary frame, so errors show inside the shell. Unknown URLs show "این صفحه پیدا نشد" ("page not found") with a way back home.

## 3. Naming

| What | Convention | Examples (from the code) |
|---|---|---|
| Component files | PascalCase `.tsx`, one main component each | `CallLogModal.tsx`, `PartyPage.tsx` |
| Role suffixes | `…Page` (route), `…Modal` (dialog), `…Tab` (tab panel), `…Picker` (server-searched selector), `…Button` | `UsersPage`, `UserCreateModal`, `HistoryTab`, `AssigneePicker`, `DialButton` |
| Non-component modules | camelCase `.ts` | `queries.ts`, `pages.ts`, `permissions.ts`, `wallboard.ts` |
| Props types | `<Component>Props` | `StatusTagProps`, `DataGridProps` |
| Union "kinds" | lowercase string literals | `StatusTone = "success" \| "yellow" \| "warning" \| "neutral" \| "info" \| "danger"` |
| Global CSS classes | `rasam-` prefix | `rasam-sr-only`, `rasam-ltr`, `rasam-skip` |
| Design tokens | kebab-case `family-step` | `brand-500`, `ink-50`, `success-700`, `series-1`, `brand-text`; radius `control` / `button` / `card` / `hero` |
| Code, comments, commits | English | the UI copy is Persian |

## 4. Design tokens

- **There is one source: `packages/ui/src/theme/tokens.json`.** Every colour (light and dark), the font, radius, shadow, control height, focus ring, disabled opacity and motion values come from it.
- A new colour or size is added to `tokens.json` only, **with its light and dark values together**. Never add one in a page, in HTML, or in `theme.ts`, which a test checks for colour literals.
- **Colour:**
  - **Brand red `brand-500` (#E71D36) is only for:** the main action, the active state, errors and the logo.
  - Everything else uses the neutral `ink-*` scale.
  - Red text such as links and error labels uses `brand-text`, which is lighter in dark mode.
- **Status colours:**
  - Each status has three steps: `*-50` background, `*-500` dot and `*-700` text.
  - The tones are `success`, `yellow`, `warning`, `info` and `neutral`. `danger` is only for a real failure.
- **Category colours** (`series-1` … `series-6`, `series-internal`) only tell several categories apart in one view. None of them is red.
- **Module colours:** when items such as app modules need their own colour, it tints only the icon tile, never the text or buttons.
- **Surfaces:** the page background is `ink-50` and cards are `ink-0`.
- **Text:**
  - The faintest allowed text colour is `ink-500` (contrast ≥ 4.5:1).
  - `ink-300` and `ink-400` are only for decorative icons and lines.
- **Radius:** `control` 8px for inputs, `button` 12px, `card` 16px for cards and dialogs, `hero` 24px for banners. Status pills use full rounding.
- **Shadow:** `card` for normal cards, `raised` for clickable cards, `dialog` for modals, `xs` for subtle elements.
- **Control height:** 44px, small 36px (`control.height`, `control.height-sm`).
- **Typography:**
  - Font: Estedad only.
  - Weights: titles 700, subtitles 600, labels and buttons 500, body 400 (`font.weight.*`).
  - Base size: 14px, AntD's default. See Open #1.

## 5. RTL, Persian, font, numbers, Jalali dates

- The whole UI is RTL (`direction="rtl"`).
- **Use logical properties only:** `margin-inline-start`, `padding-inline-end`, `inset-inline-*`, `text-align: start`. Never `left`/`right` or `ml`/`mr`.
- **Never use `letter-spacing` on Persian text.**
- **Font:** Estedad, local `.woff2` files, weights 400/500/600/700, `font-display: swap`. Fallback: `Tahoma`, `Segoe UI`, system sans.
- **Digits:**
  - Numbers inside Persian text are shown with Persian digits, using `faNum()`.
  - Persian digits are used **at display time only**. Data, the API and exports keep Latin digits. Typed Persian digits go back to Latin with `latinDigits()`.
  - Codes, usernames, addresses, IPs and versions stay **Latin and left-to-right**, wrapped in `.rasam-ltr`.
  - Phone numbers in tables are shown with Persian digits, laid out left-to-right (`TwoLine`).
- **Separators:**
  - Never put a middle dot "·" next to Persian digits; it reads as zero (۰).
  - Use "،" between counters and "—" before an explanation.
- **Dates:**
  - The API is always UTC. Display is Jalali in Tehran time, through `formatDate`, `formatDateTime` or `formatTime`. Example: «۱ فروردین ۱۴۰۵، ۱۲:۰۰».
  - An unknown date shows "—", never 1970.
  - The `DatePicker` is Jalali, Saturday first, Persian digits. Its value is sent as `value.toISOString()`.
- **Money:**
  - Money is a **string**, stored in rials. Never use `parseFloat` or `Number` on it, and do no money arithmetic in the frontend.
  - Toman is for display only, and the unit is always shown.
  - The thousands separator goes on money only. Years and codes do not get one.
- **Direction icons:** in RTL, "forward" is the left arrow and "back" is the right arrow.

## 6. Light and dark theme

- The app follows the OS setting by default. A toggle cycles "مثل سیستم ← روشن ← تیره" (system → light → dark).
- The choice is saved in `localStorage`, key `theme`. "System" means nothing is saved.
- A boot script sets `data-theme` on `<html>` **before first paint**, so a dark page never flashes white.
- **Pages get no separate dark styles.** Every token carries its own dark value, and code reads tokens for the current `mode` (`useThemeMode()`).
- In dark mode the `ink` scale flips: `ink-0` is the card surface (#1C1C1F), `ink-50` is the page (#121214), `ink-900` is the main text.
- The button red stays #E71D36 in dark mode, with white text. Red *text* becomes `brand-text` #F26B7C.
- Never use hard white text on an `ink-*` background, because it inverts in dark mode. Use `ink-0`.
- The logo switches to its all-white version in dark mode (`BrandLogo`).
- `theme-color`, the mobile browser bar colour, matches the top bar (`ink-0`), not red.

## 7. Component patterns

- **The kit wraps AntD.** Apps use kit components, or AntD components re-exported by the kit. Brand-specific pieces live in `packages/ui`:
  - `AppShell`: an 80px top bar with logo, breadcrumb, search, user, theme toggle and logout; side menu; footer. Below 768px the menu becomes a drawer.
  - `ShellFooter`, `BrandLogo` (`horizontal` / `vertical` / `mark`), `ThemeToggle`.
  - `StatusTag`: tone + dot + word.
  - `DirectionMark`: call direction, a Lucide icon on an `ink-50` tile in a category colour, plus the word.
  - `TwoLine`: a two-line cell; with no name it shows one line, never "—".
  - `Badge`: AntD Badge with Persian digits and «۹۹+».
  - `QuickFilter`: segmented control whose first choice is «همه» ("all").
  - `FilterButton`: "فیلتر" ("filter") button with a count of active filters. It opens a modal with «پاک کردن همه» ("clear all") and «اعمال» ("apply"); the page changes only on apply.
  - `TablePager`: page sizes 15 (default) / 25 / 50 / 100, in Persian digits. Changing the size goes back to page 1.
  - `DataGrid`:
    - `searchColumn()` adds a magnifier in a column header. The search is server-side, 400 ms after the last key.
    - `onShowRow` hides columns that don't fit and adds an "eye" column to show the whole row, instead of scrolling sideways.
    - `rowMenu` is a right-click menu showing only the actions the user is allowed.
    - Row height is 60 for two-line cells.
  - `DashboardGrid`: 12 columns, logical positions. One column and no editing below 640px. The drop placeholder uses the `info` tone, not red.
  - `Comments`, `AudioPlayer` (no download), `DatePicker` (Jalali), `InputNumber` (Persian digits shown, any digits typed).
- **One wrapper per concern.** A brand fix to an AntD piece, such as Persian digits in `Badge` or `Pagination`, is made once in the kit and re-exported under the same name, so every app gets it.
- **Permission-aware UI:**
  - Menus and buttons check `useCan(code)`. Without the permission the page is read-only.
  - The `rowMenu` gets only the permitted actions; an empty list means no menu.
  - This is UX only; the server enforces security.
- **Forms:**
  - Every AntD `Form` has a unique `name`.
  - A field showing a server value uses `value={x ?? null}`, never `undefined`.
  - A server rejection is shown under its field, or else as a message in the server's own Persian text.
  - After a save, the edit form re-keys from the server value.
- **Pickers** for users and people search the server; they never load everything. A missing search permission is said plainly, not shown as "nothing found".
- **"Empty" and "failed" are different states.** Show an error state when loading fails, never an empty list.
- **Trees** stay open except what the user closed. A long name is cut with "…" inside its row.
- **Read-only records** (for example a merged party) show no forms or buttons. They say why.
- Error text and stack traces are never shown to the user; they go to the console only.

## 8. Accessibility and reduced motion

- **Focus:** a 3px brand-red ring for the keyboard only (`:focus-visible`). Never remove the outline without a replacement.
- **Disabled:** 45% opacity and `cursor: not-allowed`, with no colour change.
- **Touch targets:** 44px control height.
- **Contrast:** all text ≥ 4.5:1 in both themes, including hints, placeholders and disabled rows. Large text ≥ 3:1.
- **Colour is never alone:** a status always has its word next to it, and colour-only marks also get `rasam-sr-only` text. A `sr-only` element inside a scroll box needs that box to be `position: relative`.
- **Icons:**
  - Decorative icons get `aria-hidden="true"`.
  - Icon-only buttons need an `aria-label` and a real Tooltip (mouse, keyboard and touch). Never a bare `title`.
- **Skip link:** the first Tab on every page is «پرش به محتوای اصلی» ("skip to main content"), pointing to `<main id="main">` (`.rasam-skip`).
- **Messages:** an error has `role="alert"`; other messages have `role="status"`.
- **Modals:** Esc closes; focus is trapped inside and returns to the opener; only the body scrolls, while the title and footer buttons stay fixed.
- **Mobile tables** (below 768px) become cards: each cell except the first carries `data-label`. Put `dir="ltr"` on an inner `<span>`, not on the `<td>`.
- **Motion:**
  - Durations are `fast` 120ms, `mid` 200ms and `slow` 300ms, with ease `cubic-bezier(0.4, 0, 0.2, 1)`.
  - Animate only `transform` and `opacity`.
  - No bounce, blink, pulse or ping effects.
  - `prefers-reduced-motion: reduce` turns motion off.
- **Testing:** a real browser at widths 1366 and 390, light and dark, with long text, empty data and error states. The console must be error-free and there must be no horizontal page scroll.

## 9. Do / Don't

| Do | Don't |
|---|---|
| Take every colour and size from `tokens.json` (light + dark) | Hard-code hex, rgb or shadow values in pages |
| Use red for the one main action, the active state and errors | Use red for repeated row or card buttons and links; use grey ghost buttons instead |
| Import UI from `@erprash/ui` | Import `antd` or `@ant-design/*` in apps |
| Use Lucide SVG icons through the kit | Use icon fonts, emoji, or external icon CDNs |
| Use logical CSS properties (RTL) | Use `left`/`right`, `margin-left`/`right`, or `letter-spacing` on Persian |
| Use Persian digits in Persian sentences; keep codes, IPs and usernames Latin and LTR | Put "·" next to Persian digits |
| Show dates as Jalali in Tehran time; send UTC | Do date or money math with floats; use `parseFloat` on money |
| Use flat, matte surfaces (`ink-50` page, `ink-0` cards) | Use gradients, glassmorphism/blur, glows or emoji |
| Put the status word next to every status colour | Use colour alone to carry meaning |
| Give every token a dark value through `data-theme` | Add per-page dark-mode classes or `text-white` on `ink-*` |
| Bundle the local Estedad font | Use Google Fonts, a CDN, or a second typeface |
| Use short motion with transform and opacity | Use bounce, pulse or decorative animation |

---

## Open / Undecided

These were not found as rules in the sources. Treat them as open questions, not as rules.

1. **Type scale.** There are no font-size tokens. The base is AntD's default 14px; headings use AntD defaults. The code also uses inline sizes (12px most often, plus 13, 15, 18, 22 and 28). There is no defined scale.
2. **Spacing scale.** There are no spacing tokens. The code uses literal pixel values (gaps of 4, 6, 8, 12, 16, 24 and `Space` sizes 2, 4, 8, 12, 16), with 8, 12 and 16 most common. No rule names a scale.
3. **Breakpoints.** Only specific values appear: 768px (shell drawer, table to cards) and 640px (dashboard single column). There is no general breakpoint system.
4. **Motion library.** MainPanel uses the Motion library with presets (`pageIn`, `boxInOut`, `listStagger`, `SLIDE`). This project has no Motion dependency and only AntD's motion tokens. Page and list transition patterns are undecided here.
5. **Line height, letter case and icon sizes** are not specified as tokens. Icons are sized ad hoc: 14–18px, and about 58% of their tile in `DirectionMark`.
6. **Z-index layers and the z-index scale** are not defined.
7. **Content and voice rules for Persian copy.** No tone guide was found beyond "no emoji" and the separator rules.
8. **Portal app (`apps/portal`)** has no rules of its own yet. Whether it follows the same shell is undefined.
9. **Charts.** There is no chart library or chart style rule. Only the `series-*` colours exist.
10. **`07-brand.md` is marked as a draft** ("پیش‌نویس"), so some of its rules may still change.
