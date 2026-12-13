# The system: tokens and components

A design system that an agent can't drift out of. Tokens hold every value. Components hold every pattern. A script checks both.

## Contents
1. Colour tokens
2. Spacing
3. Type
4. Shape and elevation
5. Icons
6. The button kit
7. Cards, notices and errors
8. Modals and sheets
9. Touch, safe areas and focus
10. Glass and translucency

## 1. Colour tokens

Give each surface step one job (the Radix model), and in dark mode make each layer lighter than the one below it, as Apple's elevated surfaces are.

| Token | Job |
|---|---|
| `--canvas` | app background |
| `--surface` | sidebars, panels, sheets, menus |
| `--raised` | cards sitting on a surface |
| `--control`, `--control-hover`, `--control-active` | buttons, inputs, list rows, and their states |
| `--border`, `--border-2`, `--border-3` | separators, control edges, hovered edges |
| `--border-input` | text inputs; needs a 3:1 boundary (WCAG 1.4.11) |
| `--text`, `--text-2`, `--text-3` | titles, metadata, timestamps; each ≥ 4.5:1 on every surface in both themes |
| `--accent` + `--on-accent` | a fill that carries text (primary button, active tab) |
| `--accent-text` | the accent used as text, link or icon. Never put `--accent` itself on text: a fill-strength blue often fails contrast as text |
| `--accent-soft` | selected chips and rows |
| `--focus-ring` | keyboard focus, applied globally on `:focus-visible` |
| `--green`, `--amber`, `--red` (+ `-fill`, `-solid` + `--on-*`) | status as text, as fills (charts, dots), as solid pills |

Rules:
- **Never hardcode a hex for a surface, text, border or status colour.** Brand colours that are data (a subway line's colour, a team's colour) are the only literals.
- **Make soft tints from tokens**, not from a second palette: `color-mix(in srgb, var(--green) 14%, transparent)` for a fill and about 30% for an edge. Mixing Tailwind's `#22c55e` with the theme's own green gives two greens on one screen and no light-mode version.
- **Text-strength and fill-strength shades differ.** A colour deep enough to read as text on a light card looks muddy as a large fill. Keep `--x` (text) and `--x-fill` (fills) apart.
- **Avoid pure white in light mode.** White cards on a near-white canvas glare. Use a cool grey canvas with off-white surfaces.
- **Brand colour as text** on a tinted chip: `color-mix(in srgb, <brand> 60%, var(--text))` keeps the hue and passes contrast in both themes.
- **Text on a brand colour:** white, with dark ink only when white falls below about 2:1 (yellows). Compute it with a helper, never hardcode `#fff`.

## 2. Spacing

- **Use a 4 px grid.** Every padding, margin and gap is a multiple of 4. Values of 0–3 px are allowed only as optical nudges inside badges. `ui-guard` checks this.
- **The container owns the edges.** A sheet, sidebar or page pads by a gutter token (`--gutter`: 20 on phones, 16 on desktop). Components mounted inside add no outer spacing of their own. A full-bleed strip cancels the padding with `calc(-1 * var(--gutter))` and re-applies the gutter inside.
- **Two rhythm tokens:** `--section-gap` (about 20) between sections and `--stack-gap` (about 12) between items. Use a `Stack` / `Section` primitive instead of hand-typed margins between blocks.
- **Cards inset by one token** (`--card-pad`, for example 12×16), so text sits at the gutter on its own and at gutter + 16 inside a card, on every screen.

## 3. Type

- Size tokens follow the platform's text styles (Apple: 11, 12, 13, 15, 17, 20, 24, 28, 34) and are multiplied by a `--font-scale` variable, so an in-app text-size setting scales everything.
- Use weights 400 / 500 / 600 / 700. Use 700 for figures, times and titles and 600 for buttons and labels. Keep 800 for one marketing hero at most.
- Give uppercase labels about +0.06em tracking, and large display figures about −0.025em.
- Use tabular numerals on every time, count, price, percentage and countdown.
- Balance headings (`text-wrap: balance`).
- See [hierarchy.md](hierarchy.md) › Type ramp for what each step holds.

## 4. Shape and elevation

- **Give radii roles:** 2 (tiny badges), 4 (bars, tags), 6 (chips in rows), 10 (buttons, inputs), 14 (cards, menus, banners), 22 (modals, sheets), full (pills, round icon buttons). Keep nested shapes concentric: inner radius = outer radius − padding.
- **Set elevation by what sits on it:** level 1 controls and cards, level 2 floating controls and toasts, level 3 menus and side panels, level 4 modals and sheets. In dark mode, each level can carry a 1 px top highlight (`inset 0 1px 0 rgba(255,255,255,0.05)`), which reads as a physical edge.
- **Make every card the same.** Same fill, same radius, same padding, all with a border or all without. A border on one card and none on the next is the most common drift.

## 5. Icons

Use one icon set (for example lucide: 24-unit grid, 2 px stroke). An icon's size follows the text beside it, at about 1.2 × the font size:

| Icon | Beside text of | Use |
|---|---|---|
| 12 | 10–12 | chips, meta rows, captions |
| 14 | 13 | buttons, list rows (the default) |
| 16 | 15 | toolbar and header buttons |
| 20 | 17–20 | map or floating controls, primary navigation |
| 24 | — | empty states and illustrations only |

- Use no in-between sizes. Pick the step of the text, not of the box.
- Align an icon to one line, never to a block. Beside wrapping text, use `align-items: flex-start` and a small top margin so the icon sits on the first line.
- Always add `flex-shrink: 0`, or a long label squeezes the icon to a few pixels.
- The gap to the text is 4 at 12, 6 at 14 and 8 at 16 and up.
- **Titles of modals, sheets and panels carry no icon.** The button that opened them already showed it.
- **A labelled button needs a reason for its icon.** It shows a state, it's the known mark of the action (share, copy, refresh, external link), or it says the link leaves the site. An icon that only illustrates the label goes.
- Icons use `currentColor`. Give an icon a status colour only when the icon itself is the status.
- **No emoji in the UI.** They render differently on every platform, ignore your colour tokens and read as unfinished.

## 6. The button kit

Every pressable thing is one kind from the kit, picked by its job. Hover, press, focus, disabled and the 44 px touch area come with the kind. A raw `<button>` outside the kit fails the check.

| Kind | Job |
|---|---|
| `primary` | the one action the view exists for. One per view |
| `secondary` | every other action |
| `tertiary` | low-weight text actions next to content ("Clear all", "See stops") |
| `danger` | destroying or leaving something |
| `IconButton` | icon-only actions. Ghost (no disc) by default, even when toggled on |
| `Chip` | filters and on/off pills in a row |
| `Segmented` | a one-of-n choice (period, theme, language). Use one style app-wide |
| `RowButton` / `Disclosure` | a whole row that opens something, or unfolds what's under it (with `aria-expanded` and a chevron) |
| `SwitchRow` | a setting that turns on or off |
| `TabButton` | navigation between the views of one screen |
| `Pressable` | the escape hatch for targets whose shape is data (a calendar day, a chart bar). Keep a ratchet on how many exist |

- Size tokens: sm 28, md 34 (default), lg 44 (modal footers, full-width calls to action).
- A button never takes a brand or status colour. Things that *are* the brand item (a line badge) keep its colour.
- A button can't contain a button. A row that holds buttons is a `role="button"` container.
- When a new job appears, add a new kind to the kit. Never hand-style a one-off.

## 7. Cards, notices and errors

Use one component per kind of message, so the same thing always looks the same:

| Message | Component | Look |
|---|---|---|
| A note inside a panel ("times from an old timetable") | `Notice` with `tone` info / warning / danger / success / neutral, `dashed` for a caveat about data | quiet box inside the content |
| The app's own problems (offline, a feed down, a search failed) | `AppNotice` | a solid pill, left-aligned with other floating chips: red = doesn't work, yellow = half works, grey = only informs. Tappable when there's more to read |
| A third party's alert (a service disruption) | `AlertCard` | amber, title, two lines, who says it and since when, link to the source. Two shown, the rest under "N more" |
| Something shut or not finished | a caution stripe (yellow and black diagonal) **with words** ("No trains", "Not ready yet") | never for a broken lift or a minor fault; never without words |

- Never use a full-width red bar for a recoverable problem. Keep the full-width bar for a real outage, the only thing that should push the layout.
- Never write a tag reading "ERROR", and never use coloured text alone. Every message says what happened and what to do.
- Red means "doesn't work". Don't use red for warnings.

## 8. Modals and sheets

- Use one `ModalShell` for every modal. It holds the scrim, the elevation, the entrance and exit, focus trap and focus return, Escape and scrim click.
- **On phones**, anchor short prompts to the bottom as a sheet with a grabber, and drag-to-dismiss must actually work if the grabber is drawn. Centre panels that cover most of the screen (settings, long forms) between 5% and 95% of the viewport.
- Close with a ghost ✕ only. Add no extra "Close" button in the footer.
- **Stable size.** A tap must not resize the sheet. Text that swaps after an action shares one grid cell with the text it replaces: `grid-area: 1 / 1`, the hidden one `visibility: hidden`.
- **Typing on a phone:** while a field has focus, move the card to the top and cut it to the room the keyboard leaves. Don't position from the keyboard's reported offset, because iOS Safari pans and the card jumps.
- **Prefer context to takeover.** For things related to what's on screen (a map, a list), use a side panel or a bottom sheet that keeps the context visible, not a full-screen modal.

## 9. Touch, safe areas and focus

- Every control answers a 44×44 tap under `pointer: coarse`, through an invisible `::after` if it draws smaller.
- A horizontally scrolling chip row sets `overflow-y: hidden`, or the enlarged hit areas make it scroll vertically too.
- Use safe-area insets: `padding-top: calc(env(safe-area-inset-top, 0px) + 12px)`, and the same at the bottom. No close button or title should sit under a notch or home indicator.
- Every row fits a 320 px-wide screen without horizontal scroll. Stack a row rather than add columns.
- Focus is visible (`:focus-visible` ring from a token). Dialogs trap focus and return it to the opener.
- `theme-color` follows the app's theme, not the phone's.

## 10. Glass and translucency

- Use glass only for **chrome floating over something** (a map, media): top bars, floating buttons, a collapsed tab bar. Never on content.
- Define one material in three levels: chrome (lightest, with a visible rim so it doesn't melt into a busy background), sheet (dense enough to read), modal (nearly opaque over a scrim). Colour on top carries meaning, never the level.
- Keep core controls at 0.6 alpha or higher. Even Apple added a more opaque option after people found its glass hard to read.
- Keep scrims to about 6 px of blur. A 20 px blur across the whole screen turns the background to fog and costs frames on phones.
- Never stack two glass layers, and keep the number on screen small. Each `backdrop-filter` re-blurs every frame that something moves under it.
