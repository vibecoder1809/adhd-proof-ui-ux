# <Product> — design rules

> The rules every UI change follows. Agents: read this before any UI work. Each decision carries its date and whose call it was. Change a rule in place; don't append a contradicting one.

## 1. Who it's for and the jobs

Measured <date range>: <x>% phones, <y>% of visits go to <screen>.

1. <the most common question, in the user's words>
2. <…>
3. <…>

## 2. Tiers

| Tier | Where | On this product |
|---|---|---|
| Useful | top, hero/title type, ≤ 1 tap | <…> |
| Important | second section or small print | <…> |
| Cool | behind a disclosure / second screen | <…> |
| Cut | removed | see §9 |

## 3. Tokens

All values live in `<path to tokens file>`. Never hardcode a hex, px size, radius, shadow or duration; brand colours that are data are the only literals.

- Surfaces: `--canvas` · `--surface` · `--raised` · `--control` (+ hover, active)
- Text: `--text` · `--text-2` · `--text-3` (each ≥ 4.5:1 on every surface, both themes)
- Accent: `--accent` + `--on-accent` (fills), `--accent-text` (text)
- Status: `--green` / `--amber` / `--red` (+ `-fill`, `-solid` + `--on-*`). Soft tints: `color-mix(in srgb, var(--x) 14%, transparent)`
- Spacing: 4 px grid, `--gutter`, `--section-gap`, `--stack-gap`, `--card-pad`
- Radii: <list by role>
- Elevation: `--elev-1` … `--elev-4`
- Motion: `--dur-fast` 120 · `--dur-base` 180 · `--dur-slow` 240 · `--dur-fade` 320 · eases

## 4. Type ramp

| Step | Phone | Web | Holds |
|---|---|---|---|
| Hero | 28 | 34 | the one answer (≤ 2 per phone screen) |
| Title | 20 | 24 | panel / section title |
| Primary | 15 | 17 | row main text, verdicts |
| Secondary | 13 | 15 | metadata |
| Caption | 12 (eyebrow 10 caps) | 12 | sources, timestamps |

Text budget: two lines a row, one caption a card, no eyebrow under a title, 13 px floor for anything you act on.

## 5. Components (the kit)

| Need | Use | Never |
|---|---|---|
| Any button | `<Button variant=…>` / `IconButton` / `Chip` / `Segmented` | a hand-styled `<button>` |
| Note in a panel | `Notice` | a custom box |
| App problem | `AppNotice` pill | a full-width red bar, "ERROR" |
| Card | `CARD` style | a border on one, none on the next |
| Modal | `ModalShell` | a custom overlay |

## 6. Figures and words

| Figure | Write | Never |
|---|---|---|
| <delay / change> | "<4 min late>" | "+4" |
| <share> | "<38% on time>" | decimals, blended averages |
| <time until> | "<6 min · 08:14>" | minutes alone |

Verdict sentences: item "<…>" · group "<…>" · whole "<…>".
Normal is neutral grey; colour marks only deviation.

## 7. Order on each surface

- <Surface A>: <verdict → exceptions → live list → context → links>
- <Surface B>: <…>

## 8. Motion

Nothing pops in (shared fade); exits fast; transform and opacity only; no overshoot; act on release; last known data first; skeletons, not spinners over lists.

## 9. Cut list

1. <thing removed> (<date>, <why>)

## 10. Decision log

- <date>: <rule> (the user's call / measured / agreed after <mock-up>)

## Pre-ship checklist

- [ ] Answers the screen's one question at the top
- [ ] ≤ 2 heroes, 1 primary button
- [ ] Text budget held
- [ ] Tokens and kit only; `ui-guard` passes
- [ ] Fades in, never jumps, transform/opacity only
- [ ] 320 px fits; safe areas; 44 px targets; focus visible; reduced motion
- [ ] Both layouts; both themes; every language
- [ ] Screenshot at 390×844 checked
