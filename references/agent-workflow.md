# Agent workflow

How to build UI with coding agents without the product drifting. The pattern: the human decides, the doc remembers, the script enforces, and the agent shows before it claims.

## Contents
1. Where rules live
2. Propose means render and stop
3. Redesign mode
4. Building
5. Verifying
6. Enforcing with scripts
7. Recording decisions
8. Reporting back to the human
9. Many agents, one codebase

## 1. Where rules live

- **One design-rules doc** (for example `docs/DESIGN_RULES.md`), linked from `AGENTS.md` / `CLAUDE.md` with one line: "Read docs/DESIGN_RULES.md before any UI change." Agents read the entry file every session. They read the design doc only when told to.
- **Point, don't repeat.** Each fact lives in one place and other docs link to it. Two copies drift apart, and then the agent follows the wrong one.
- **Keep the entry file short.** Put the critical conventions there (tokens, the kit, the delay-wording rule) and the detail in the design doc.
- Start from [../templates/DESIGN_RULES.md](../templates/DESIGN_RULES.md).

## 2. Propose means render and stop

When the user says *propose*, *suggest*, *show me options*, *what could this look like*:

1. Render **2–3 genuinely different options**, not three shades of one idea. Use the project's real tokens (copy the CSS variables into the mock-up) so it looks like the product.
2. Show them **at real size**: 390×844 for phones, in light and dark, side by side. Either an HTML page you screenshot with headless Chrome, or a published page the user can open.
3. Under each option, write one line on what it prioritises and what it gives up.
4. **Stop.** Change no product files until the user picks. An implemented proposal skips their decision and leaves code they may not want.

"Build", "do", "change" and "fix" are requests to implement. If the request is ambiguous and the change is visible to users, render first.

Hand over files as clickable links with full paths, so the user can open them in one click.

## 3. Redesign mode

For "redesign this", "it's too complicated", "users get lost". One session per phase, and no product code in phase 1.

1. **Preconditions.** Check the working tree. Uncommitted changes to the files the redesign will rewrite must be committed first; tell the user which.
2. **Evidence before opinions.** Read analytics (page paths, events, device split), and if there are no event counters for tabs or cards, propose a small set (`tab_open`, `item_open`, `search`) and say what each would tell you. The redesign doesn't wait for the data.
3. **Inventory every surface** as a phone sees it (390×844), one screenshot each, ideally from production so no dev server is needed. Include every nudge competing for attention: tips, tours, install prompts, donation prompts, banners. For each surface, write a table of every datum and control, its size, and how many taps it takes to reach.
4. **Rank by jobs** (see [hierarchy.md](hierarchy.md)), correcting the list with the evidence.
5. **Tier everything:** Useful / Important / Cool / Cut. Be ruthless.
6. **Define the system:** type ramp, the figure formats, one verdict sentence per level, an order list per surface, and what lives in the app versus the website. Add a differentiation note: what you share with rivals, and what you lead with instead.
7. **Render 2–3 directions** for the key surfaces, at 390 px in both themes. Stop for the pick.
8. **After the pick:** write the rules into the design doc (new section, dated) and add a phased checklist to the roadmap. Then build phase by phase, and stop at each push and at each undecided behaviour.

## 4. Building

- **Read before writing.** Before adding a component, search for one that does the job (`Notice`, `Button`, `Card`, `Sheet`). Most drift comes from a second version of something that already exists.
- **New shared math goes in a shared lib**, imported by both callers. Don't paste it twice.
- **Wire both layouts.** If the app has a separate mobile root and desktop root, a user-facing feature usually has to be added to both. Write it on the checklist.
- **Keep the comment density.** Write a short comment above non-obvious logic: the *why*, often a platform or data gotcha. Never narrate what the code does.
- **Don't churn unrelated files** to fix old lint findings. It bloats the diff and collides with other work.

## 5. Verifying

"It compiles" isn't "it works", and "it works on desktop" isn't "it works".

- **Take screenshots at 390×844 and at desktop width, light and dark**, and check them against the SKILL.md checklist before you say done. Hand the screenshots over as links.
- **For motion, capture frames.** Freeze animations at chosen moments (negative `animation-delay` + `animation-play-state: paused`) and screenshot a strip of frames. Assemble them into a GIF or video with ffmpeg if the user needs to see the motion.
- **Judge smoothness only on a production build** or a real phone, never on the dev server.
- **In headless testing, do multi-step checks in one browser session.** Each new session may re-emulate the viewport, and the page briefly renders at desktop width in between.
- **Keep the machine light.** Run one dev server and one headless browser at most, and stop everything you started. On Windows, killing a dev server can orphan its worker processes, so check for them.
- **Some things need a real device:** sheet flick feel, keyboard behaviour, safe areas, haptics. List them for the human instead of claiming them.

## 6. Enforcing with scripts

Agents forget rules between sessions. Tests don't. Turn every mechanical rule into a check that runs with the test suite.

- Run `node <skill-dir>/scripts/ui-guard.mjs <src-dir> --init` once. It writes `.ui-guard.json` with the current counts. Commit it.
- Then add `node <skill-dir>/scripts/ui-guard.mjs <src-dir>` to `npm test` (copy the script into the repo's `scripts/` so CI has it).
- **It's a ratchet.** The build fails only when a count goes up. When a count goes down, it says so, and you lower the baseline with `--update`. **Never raise the baseline to make it pass.** Fix the code, or ask the human.
- Add project-specific checks beside it, in the same style: a badge without a size class, a delay written with a "+", a raw `<button>` outside the kit, a missing translation key, a link component that loses the language prefix.
- When a bug comes from a rule nobody checked (an animation that named a keyframe that didn't exist, so five toasts snapped in for weeks), add the check the same day.

## 7. Recording decisions

- When the user picks, write the rule into the design doc in one or two sentences, with the date and "the user's call". Example: "Segmented controls use the accent thumb, like the tab bar (12 Dec, the user's call: one switch style app-wide)."
- When the user reverses a decision, edit the rule in place and note the reversal. Don't append a contradicting rule.
- Keep a **Cut list**. Removed things come back otherwise.
- Record the reason, not only the rule. The next agent can then judge an edge case instead of guessing.

## 8. Reporting back to the human

The person reading your report may be tired, distracted or on a phone. Apply the attention budget to your own messages:

- **Lead with the answer:** what changed, and whether it works.
- **Put a decision the human must make in its own short paragraph at the end**, phrased as a question with the options named.
- **Stop when a decision or a push is due.** Don't carry on through an undecided behaviour, even inside "do all the steps".
- **Give files as clickable links** with full forward-slash paths.
- **Say what you didn't check** (real device, other language, slow network) as one line, not a hedge on every sentence.
- **Use no walls of text.** Short paragraphs, plain words, and a table when you compare options.

## 9. Many agents, one codebase

When several agent sessions edit the same working tree:

- Never `git stash`, `git add -A` or `git commit -a`. They grab or hide other sessions' half-done work.
- Commit an explicit list of paths, and only your own hunks.
- If the project uses claim files (a list of paths each session is editing), check them before you touch a file.
- Push only after checking what's ahead, and not while another session's change to the same files is still in CI.
