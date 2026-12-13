# Information hierarchy

How to decide what goes on a screen, how big, and in what order. This is most of the work. Visual polish pays off only after these decisions are right.

## Contents
1. Start from jobs, not features
2. Tiers: Useful, Important, Cool, Cut
3. The type ramp
4. The text budget
5. One way to write each figure
6. One verdict sentence per level
7. Order on each surface
8. The first screen
9. Two doors: the app and the website

## 1. Start from jobs, not features

List what people come to do, in order of how often. Base the order on evidence: analytics, page paths, support messages. The founder's favourite feature doesn't count as evidence. One real example: 78% of visits were phones and about 90% of real visits went to one screen, the live map. The analytics page the team was proudest of was barely read on phones.

Write the jobs as questions in the user's words:

1. Where is my train / is it coming? (tied with) What's leaving my station next?
2. Is my line working right now?
3. How reliable is my usual train?
4. Plan a trip.
5. League tables, calendar, history.
6. Cool extras.

Moving a job up on purpose is fine (for example, the thing no rival does), as long as you say why.

## 2. Tiers

Give every datum and control on a surface one tier. Be ruthless. If a component's only reason to exist is that it was fun to build, demote it or cut it.

| Tier | Where it goes | Typical examples |
|---|---|---|
| **Useful** | answers the top jobs, at most one tap away, in hero or title type | the next departures, the delay and arrival time, the order's status, the balance |
| **Important** | one level down: the second section, or small print | incidents, today against usual, related items |
| **Cool** | behind a disclosure ("More about this station") or on a second screen | telemetry, weather, 3D views, trivia, stats for enthusiasts |
| **Cut** | removed | internal codes, duplicated status, hints nobody reads, blended averages that hide the truth |

Keep a written **Cut list** in the design doc, so a later session doesn't bring the cut items back. Typical cuts: an internal ID in a header, a status eyebrow that repeats the badge, a "long-press to…" hint, item counts used as a headline, decimals in a consumer app, breadcrumbs on phones (the tab bar already says where you are), empty months before data starts.

## 3. The type ramp

Use five steps and give each a job. Map them onto the project's tokens.

| Step | Phone | Desktop / web page | Style | Holds |
|---|---|---|---|---|
| **Hero** | 28 | 34 | display font, bold, tabular digits, slight negative tracking | the one answer. Two per phone screen at most |
| **Title** | 20 | 24 | display font, bold | panel or page title, section head |
| **Primary** | 15 | 17 | text font, semibold | a row's main text, the verdict sentence |
| **Secondary** | 13 | 15 | text font, regular or medium, muted colour | times, counts, metadata |
| **Caption** | 12 (eyebrow 10, caps, tracked) | 12 | text font, faintest text colour | sources, timestamps, legends |

Put status colour on the figure itself, never on a pill around it.

## 4. The text budget

The ramp says how big; the budget says how much.

1. A row is two lines at most: the Primary line and one Secondary line.
2. A card carries one Caption line at most.
3. No eyebrow on a card that already has a title, and at most one eyebrow per screen section.
4. Space separates groups, not dividers. A 1 px divider goes only between like rows of one list.
5. 13 px is the floor for anything you read in order to act.

To audit, count `font-size` values under 13 px, uppercase eyebrows and 1 px borders per screen. The `ui-guard` script counts tiny text.

## 5. One way to write each figure

Pick one format per kind of figure and use it everywhere: app, widgets, notifications, share images. Make a table like this one in the project's design doc.

| Figure | Write | Never |
|---|---|---|
| A delay | "4 min late" (amber from the first minute, red when serious) | "+4", "+4 MIN", green for any delay |
| On time | "On time", in neutral grey | green text, a checkmark pill |
| A typical value | "usually 4 min late"; a bad day: "a bad day, 44 min" | "avg +3.8 min" |
| A share | "38% on time", whole number, with the population said once ("of trains arrived today") | "37.6%", one blended % hiding different groups |
| Time until something | "6 min · 08:14", "now" under a minute, past an hour the clock alone | minutes without the clock |
| A count | "13 of 19 trains are late" | "19 trains · 13 delayed" as a title |
| Inferred numbers | "at least 13" | "≥ 13" on its own |
| Money | "€12.40", locale-formatted, no sign unless it's a refund ("refund €12.40") | "-12.4" |

All digits that update or line up in columns use tabular numerals (`font-variant-numeric: tabular-nums`), so they don't jitter.

## 6. One verdict sentence per level

Readers under pressure scan rather than read, so give them a sentence. Define one formula per level and reuse it, so two screens never disagree.

- **Item:** "4 min late · arrives 08:31" · "On time · arrives 08:27" · "Cancelled" · "No live data · timetable 08:27"
- **Group, now:** "Running normally" · "Running late: about 6 min" · "Closed between A and B" · "No service now"
- **Group, today:** "Today 38% on time; usually 52%"
- **Whole:** one sentence per independent part, never blended ("Network A: 6 of 10 late now" · "Network B: running normally")

Be honest about missing data. "No live data" is a verdict in its own right, so never show a stale number as live.

## 7. Order on each surface

Write an order list for every major surface, top to bottom. Examples from a transit app:

- **Detail card (station):** name and badges on one row → one incident line, if any → departures, with the first row above the fold at half height → filters → more departures → "More about this station" (zone, access, weather).
- **Detail card (vehicle):** line and destination → hero: minutes to your stop with the delay word beside it → where it is → its record on one row → actions (follow, share) → extras (cool tier). A tip never covers a live figure.
- **Group view (line):** verdict now → incidents → by hour → live items → today against usual → "Full history ›".
- **Analytics front page:** find your item → today per part (hero) → this week → ranked list → history, extras and press as links.

The general rule: **verdict → exceptions → the live list → context → links out.**

## 8. The first screen

- Open on the user's own thing, if they have one (a saved trip, their station, their account balance).
- If you know nothing, ask one question with two buttons ("Use my location" / "Choose a station"). Ask the browser for permissions only after a tap.
- Every launch opens in the same predictable place, unless a link or notification names a target.
- Don't hold the reader on a tour. At most a few full-screen slides before the first question, and no coach marks laid over the live UI.
- Estimates that read as promises need care. One app showed "5 min walk" only up to 12 minutes and with a good GPS fix. Further out it said "nearest station" and gave no minutes.

## 9. Two doors: the app and the website

If the product has an app (or an app-like main view) and content pages:

- **The app shows now and yours:** live state, the user's saved things, quick actions.
- **The website shows breadth and citations:** history, every item, rankings, permalinks, proof pages.
- Each door links to the other at the top ("Open X live ›", "Full history ›").
- Decide, for each new feature, whether it goes on the web, in the app or in both, and write the decision down.

## Redesign mode

For a full redesign, follow the agent workflow in [agent-workflow.md](agent-workflow.md) › Redesign mode: evidence → inventory at 390 px → rank by jobs → tier everything → define the system → 2–3 rendered directions → stop for the pick → write the rules.
