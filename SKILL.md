---
name: adhd-proof-ui-ux
description: ADHD-proof UI and UX rules for apps built with AI agents. Answer the user's question in one glance, cut small print, keep layouts stable, make motion calm and enforce it all with a check script so the agent can't drift. Use this whenever you build, restyle, review or redesign any user-facing screen, component, page, dashboard, mobile view, modal, empty state, error message, loading state or animation, and whenever the user says the UI looks cluttered, cheap, generic, "AI-looking", sloppy, overwhelming, inconsistent or "not premium", asks to make it look good, asks for a design system or design rules, or asks you to propose UI options. Also use it before calling any UI work done. It applies to React, Next.js, Vue, Svelte, plain HTML/CSS, SwiftUI and Flutter, with or without Tailwind.
---

# ADHD-proof UI/UX

UI that people with no attention to spare can read in one glance. That includes the person on a moving train, the person with ADHD, and everyone else on a bad day. It also covers how an agent should build it so it stays that way after the fiftieth prompt.

These rules come from a real-time app that a solo developer built almost entirely with coding agents over a few months. The agents shipped features fast and quietly broke consistency. Most rules here exist because something went wrong without them.

## The one idea

**Every screen answers its most common question first, in the biggest type, and makes everything else wait its turn.** Clutter is not too many features. It is too many things asking for attention at the same moment. Your job is to decide what goes first.

## The attention budget (the ADHD-proof core)

Each rule spends the reader's attention on purpose. The *why* matters more than the number, so when a case doesn't fit, follow the why.

1. **One answer per screen.** Name the one question this screen exists to answer ("when is my next train?", "did the payment go through?"). That answer gets the biggest type, at the top. Allow at most **two hero figures** on a phone screen. With three, the eye has nowhere to land.
2. **One primary action per view.** One filled button. Everything else is secondary or quieter. With two loud buttons the reader has to make a decision before they can act.
3. **A row is two lines at most.** One primary line and one secondary line. A third fact goes into line two or behind a tap. Rows that grow to four lines turn a list into a wall.
4. **One caption per card, at most.** Use it for the source or the timestamp. Small grey text piles up. One app counted 340 uses of 10–12 px text before cutting.
5. **A floor for text you act on:** 13 px (or 0.8125rem). 12 px is for timestamps, sources and legends. 10 px is only for badge digits and uppercase eyebrows.
6. **No eyebrow over a title.** A small caps label above a heading must say something the heading doesn't, or it goes.
7. **Say it in a sentence.** "Running late, about 6 min" beats a table of three stats. Give each level one verdict sentence (item, group, whole) and use it everywhere.
8. **Quiet when normal, colour when not.** The normal state is neutral grey. Colour marks only a deviation. If on-time is green, the reader has to check every green dot to find the one amber dot.
9. **Nothing pops in.** Everything that appears fades in, and content swapped in place fades too. A sudden change in the corner of the eye pulls attention away from the task. Exits are fast.
10. **Nothing jumps.** A tap never resizes a container. Text that swaps after an action shares one grid cell with the text it replaces. Space for a caption that sometimes shows is reserved, not inserted. Late content never pushes content the reader is touching.
11. **Show the last known data, then refresh it in place.** Use a skeleton the first time and never a spinner over a list. Blank screens make people tap away and lose their place.
12. **No first-second interruptions.** No tooltip, tour or prompt the moment a screen opens. Tips wait for a sign of interest (a second visit, a few seconds on the feature) and show once. Never more than one at a time.
13. **Interrupt only on change.** A notification, badge or banner means something changed. One false alarm teaches people to ignore you, including the alarm that matters.
14. **Answer the press at once, act on release.** Show the pressed state within 100 ms. Act on pointer-up, so a scroll that starts on a button stays a scroll.
15. **Few doors.** Four tabs leave room; five is the ceiling on a phone. Every new top-level item costs every user a decision on every visit.
16. **Defaults over settings.** A good first screen beats a settings page. Infer what you can (location after a tap, the last thing they opened) and ask once, in context.
17. **Undo, don't confirm.** For the user's own things (saved, starred, deleted), apply at once and offer a quiet undo. "Are you sure?" dialogs train people to tap yes without reading.

## Slop tells: what makes UI look AI-generated

Check for these first in a review. Each one is cheap to fix.

- Everything is a card, and every card has a border, a shadow and a gradient.
- Three or more accent colours. Tailwind's default palette next to the theme's own colours (two greens on one screen).
- An emoji used as an icon. Use a real icon set, or nothing.
- An icon on every button and every heading, including the ones where it only illustrates the word.
- Loud pills: "ACTIVE", "NEW", "LIVE" badges in saturated fills stuck on top of content.
- Uppercase tracked eyebrows over every section, then a title, then a subtitle, then the content.
- Spacing like 6, 10, 14, 18 mixed with 8, 12, 16. Radii like 6, 8, 12, 16, 24 on one screen.
- A pulse or glow that runs forever and doesn't mean "live right now".
- Stretched SVG boxes posing as illustrations: square corners, flat fills, `preserveAspectRatio="none"`.
- Signed numbers that need decoding ("+4", "-2.3%") where words would do ("4 min late").
- Decimals nobody acts on ("16.2 min average").
- A full-width red "ERROR" bar for a recoverable hiccup.
- Glassmorphism on content instead of only on chrome that floats over something.
- A spinner centred over a list that had data a second ago.
- Hand-built `<button>` styles that differ slightly on every screen.

## How to work (the agent loop)

Agents are good at adding and poor at holding a line across sessions. So write the rules down, check them with a script, and keep decisions with the human. Full detail: [references/agent-workflow.md](references/agent-workflow.md).

1. **Find the project's rules first.** Look for a design-rules doc (`DESIGN.md`, `docs/ui*`, a section in `AGENTS.md` / `CLAUDE.md`) and the token file (CSS variables, Tailwind theme, a theme object). The project's rules beat this skill wherever they conflict. If there are none, offer to start one from [templates/DESIGN_RULES.md](templates/DESIGN_RULES.md).
2. **Decide the job before the pixels.** For a new screen or feature, write one line: the question it answers, its tier (Useful / Important / Cool, see [references/hierarchy.md](references/hierarchy.md)), and where it lives on mobile and on desktop.
3. **Use the system and don't invent styles.** Use tokens for colour, spacing, type, radius, elevation and motion, and the existing components for buttons, notices and cards. A new need becomes a new variant in the kit, not a one-off. See [references/system.md](references/system.md).
4. **"Propose" means render and stop.** When the user asks you to propose, suggest or show options, render 2–3 distinct options at real size (an HTML mockup with the real tokens, screenshotted at 390 px wide, light and dark) and wait for their pick. Change no product files until they choose. "Build", "fix" and "change" are requests to implement.
5. **Look at it before you call it done.** Take a screenshot at phone width (390×844) and desktop width in both themes, and check it against the attention budget. Judge smoothness on a production build or a real phone, never on the dev server.
6. **Enforce the rules with a script.** Run `node <skill-dir>/scripts/ui-guard.mjs <src-dir>`. It counts the mechanical violations (off-grid spacing, raw colours, emoji, raw buttons, tiny text, layout animations, undefined keyframes) against a baseline that may only go down. It's a ratchet: adopt it on a messy codebase today, and from then on the count can only fall. Scan the folder with your global CSS too, so it can see your keyframes. It skips theme files (`tailwind.config.*`, `theme.*`, `*tokens.*`); if your tokens live elsewhere, pass `--ignore=<that file>`. It covers web stacks only, so SwiftUI and Flutter get the rules but not the script. Details are in the script header.
7. **Record each decision where the next session will find it.** When the user picks an option, write the rule into the design doc with the date and "the user's call". Then the next agent doesn't undo it.

## Pre-ship checklist

- [ ] The screen's one question is answered at the top, in the biggest type, without a tap.
- [ ] No more than two hero figures and one primary button are visible.
- [ ] Rows are two lines at most, cards have one caption at most, and actionable text is 13 px or larger.
- [ ] Colour appears only on deviations, and the normal state is quiet.
- [ ] Every number reads in words or with its unit, has no unexplained sign and no useless decimals, and uses tabular digits wherever it updates.
- [ ] Every new surface fades in, swapped content fades, nothing changes size on tap, and motion uses only transform and opacity.
- [ ] Loading shows last known data or a skeleton, errors say what happened and what to do, and empty states offer the next step.
- [ ] It fits a 320 px-wide phone with no horizontal scroll, respects safe areas, and every target is 44×44 or larger on touch.
- [ ] Keyboard focus is visible, dialogs trap focus and return it, and `prefers-reduced-motion` is honoured.
- [ ] All values come from tokens and every control from the kit, and `ui-guard` shows no new violations.
- [ ] It works on both layouts (mobile and desktop) if the app has two.
- [ ] It's checked in a screenshot at phone width, in both themes.

## Reference files

Read the one you need, not all of them.

| File | Read it when |
|---|---|
| [references/hierarchy.md](references/hierarchy.md) | deciding what goes on a screen and in what order; ranking features; writing verdicts and figures; a redesign |
| [references/system.md](references/system.md) | setting up or using tokens, spacing, type ramp, icons, the button kit, cards, notices, modals |
| [references/motion.md](references/motion.md) | anything that appears, moves, loads or follows a finger; performance on phones |
| [references/words.md](references/words.md) | labels, numbers, errors, empty states, status colours, notifications, i18n |
| [references/taste.md](references/taste.md) | the user says it looks cheap, generic or not premium; drawing illustrations; a mascot or brand moment |
| [references/agent-workflow.md](references/agent-workflow.md) | proposing options, running a redesign, verifying, enforcing with tests, reporting back to the human |
| [templates/DESIGN_RULES.md](templates/DESIGN_RULES.md) | the project has no written design rules yet |
| [scripts/ui-guard.mjs](scripts/ui-guard.mjs) | checking a codebase or a diff mechanically |
