# Words, numbers and status

Most "cluttered" UI is really cluttered writing. Plain words cost the reader less than symbols they have to decode.

## Writing style for UI text

- **Plain, short words in sentence case.** "Save train", not "SAVE TRAIN" or "Persist Selection".
- **Say what, then what to do.** "Can't reach the server. Showing times from 08:12." beats "Error 503".
- **Say whose.** "The rail operator says: …", "Your bank declined the card". People need to know who the message comes from.
- **Say how fresh.** "Updated 2 min ago" or "from the timetable" beside any data that can be stale. Never freeze silently.
- **Hedge honestly.** When a number is inferred, write "at least 13". When it's a timetable value, say so. A precise-looking number that turns out wrong costs more trust than a vague one.
- **Give status words a meaning and keep it.** If "out of service" means a broken lift, don't also use it for a closed line.
- **Be warm only when things are fine.** "Good morning, your train is on time." When something is wrong, be flat and factual: "Line closed between A and B." Never be cute in bad news.
- **No first-person mascot voice** in errors, notifications or support text.
- **Use no emoji.** Use icons from the set, or words.

## Numbers

- **Use words over signs.** "4 min late", not "+4". A "+" can read as gained or lost.
- **Use whole numbers in consumer views.** Keep decimals for press tables and CSV exports.
- **Show relative and absolute time together:** "6 min · 08:14". Past an hour, show the clock alone.
- **Say the population once:** "38% on time (of trains arrived today)".
- **Don't blend groups that differ.** One average across two networks hides both. Show one figure per group.
- **Use tabular digits** wherever numbers update or line up.
- **Under a column that names the unit**, the bare figure is enough ("Delay: 4 min").
- See [hierarchy.md](hierarchy.md) › One way to write each figure for the format table.

## Status colour

| Colour | Means | Never |
|---|---|---|
| Neutral grey | normal, on time, nothing to see | — |
| Amber | a deviation: late, degraded, needs a look | a decorative accent |
| Orange → red | serious, or doesn't work | warnings that still work |
| Magenta / a distinct hue | cancelled or removed (if you need it apart from red) | — |
| Green | a **good record or result** (a share on time, a passed check, a chart bar) | live "normal" state, delay text |

Why "on time" is grey and not green: the normal state is the most common one. Painting it green makes most of the screen colourful, and the amber exception has to fight for attention. Keep green for results that are scored (records, percentages, charts), where grey would read as "no data".

- Put the colour **on the figure itself**, not on a pill around it.
- Colour never carries meaning alone. Pair it with a word or an icon (colour-blind readers, greyscale screenshots).
- Keep one key per kind of chart (one component that draws the bands and their legend). Reuse it everywhere; never restyle a copy.

## Errors, empty states, offline

- **Errors** say what happened, whether the data shown is stale, and what the reader can do. Use the app-notice pill for the app's own problems (see [system.md](system.md) › Cards, notices and errors).
- **Empty states** offer the next step: "No saved trains yet. Save one from any train's card." plus the button. Don't show a sad illustration with nothing to do.
- **Offline**: keep showing what you have, with its age, and say what won't work.
- **No results**: show what you searched, suggest a nearby query or a filter to remove, and keep the search box filled.

## Notifications and nudges

- **Notify only on change** the reader asked about. Let them choose which kinds of event.
- **No marketing in alert channels.** One donation prompt in the middle of a journey teaches people to mute you, and then they miss the delay alert too.
- **One-time tips:** never in a screen's first second. Wait for interest (a few seconds on the feature, or a second visit). Show each once, one at a time, and only when the target is on screen. A tip never covers a live figure.
- **Prompts that ask one thing** (rate us, save your progress, install) are short bottom sheets with one primary button and a quiet way out. Keep them rare and never at launch.

## Language and i18n

- **Never hardcode UI text.** Every visible string goes through the dictionary (`t('key')`), with every supported language filled in when the key is added. Agents forget the second and third language, so a test that compares the key sets across languages catches it.
- **Leave room for the longest language.** German and Catalan often run 30% longer than English. Test the longest one at 320 px.
- **Test casing in every language.** Uppercase changes some languages: Catalan "l·l" in bold lowercase can read as "lHl". Write cancelled states in caps where lowercase breaks.
- **Put language in the URL** for content pages (`/es/...`, `/en/...`), with canonical and alternate links, so search engines and shared links keep it.
