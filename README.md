# ADHD-proof UI/UX

**ADHD-proof UI/UX rules for vibecoders and coding agents.** A Claude skill.

Your agent ships screens fast. Then, fifty prompts later, you have six button styles, three greens, 10 px grey text everywhere, a spinner over every list, and a UI that makes your eyes slide off it. `adhd-proof-ui-ux` gives the agent a rulebook for screens people can read in one glance, a workflow that keeps the decisions with you, and a script that stops the drift.

It comes from a real product: a real-time transit app used on phones on moving trains, built almost entirely with coding agents. Most rules exist because something broke without them.

## What's inside

```
adhd-proof-ui-ux/
├── SKILL.md                    the attention budget (17 rules), slop tells, the agent loop, pre-ship checklist
├── references/
│   ├── hierarchy.md            jobs → tiers (Useful / Important / Cool / Cut), type ramp, text budget, verdict sentences
│   ├── system.md               tokens, 4px grid, icons, the button kit, notices, modals, touch, glass
│   ├── motion.md               nothing pops in, transform-only motion, touch, waiting, performance
│   ├── words.md                plain words over symbols, numbers, status colour, errors, notifications, i18n
│   ├── taste.md                cheap vs crafted, where premium comes from, anti-patterns, mascot rulebook
│   └── agent-workflow.md       propose = render and stop, redesign mode, verifying, ratchets, reporting back
├── templates/DESIGN_RULES.md   a starter design doc for your repo
└── scripts/ui-guard.mjs        zero-dependency ratchet check (Node 18+)
```

## The ten-second version

- Every screen answers its most common question first, in the biggest type.
- At most two hero figures and one primary button per screen.
- A row is two lines at most and a card has one caption at most. Nothing you act on is under 13 px.
- The normal state is quiet grey. Colour marks only what's wrong.
- Nothing pops in, nothing jumps, nothing nags in the first second.
- "Propose" means render the options and wait for the human to pick.
- A script enforces the mechanical rules, so the agent can't drift.

## Install

**Claude Code:**

```bash
git clone https://github.com/vibecoder1809/adhd-proof-ui-ux ~/.claude/skills/adhd-proof-ui-ux
```

Or copy this folder to `~/.claude/skills/adhd-proof-ui-ux/` (for all your projects) or to `<project>/.claude/skills/adhd-proof-ui-ux/` (for one project). Claude picks it up when you build or review UI, or when you say things like "this looks cluttered" or "make it look premium".

**Claude apps:** install the packaged `adhd-proof-ui-ux.skill` file from where you manage your skills.

## ui-guard

A ratchet: it counts mechanical UI slips and fails only when a count goes **up**. Adopt it on a messy codebase today; from then on the mess can only shrink.

```bash
node scripts/ui-guard.mjs src            # report
node scripts/ui-guard.mjs src --init     # write .ui-guard.json from today's counts; commit it
node scripts/ui-guard.mjs src            # in CI / npm test: fails if anything got worse
node scripts/ui-guard.mjs src --update   # lock in improvements (never raises)
```

It checks:
- off-grid spacing (inline styles, CSS and Tailwind half steps)
- raw colours and Tailwind palette classes that bypass your tokens
- emoji in the UI
- raw `<button>`s outside your kit
- text under 12 px
- layout-property transitions and `transition: all`
- animations that name keyframes that don't exist
- lucide icon sizes off the scale
- `z-index: 9999` wars

Options: `--kit=`, `--ignore=`, `--icon-steps=`, `--baseline=`, `--strict`, `--all`, `--json`.

It skips theme files (`tailwind.config.*`, `theme.*`, `*tokens.*`), where colour literals belong, and covers web stacks only. It works line by line with regular expressions, so it's fast and dependency-free, and it isn't a parser. The ratchet absorbs the odd false positive. Never raise the baseline to make a build pass.

## Licence

MIT
