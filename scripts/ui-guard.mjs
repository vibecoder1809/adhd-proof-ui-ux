#!/usr/bin/env node
// ui-guard: a ratchet for UI consistency. No dependencies; Node 18+.
//
// Counts the mechanical slips coding agents make when nobody is watching, and fails only when a
// count goes UP against a committed baseline. That lets you adopt it on a messy codebase today:
// the mess can shrink, never grow.
//
// Checks (each is a count, with locations):
//   offGridSpacing    padding / margin / gap not on the 4px grid (0–3px allowed as optical nudges);
//                     inline style objects, CSS, and Tailwind (p-[6px], gap-2.5, mt-1.5 …)
//   rawColors         hex / rgb() / hsl() literals outside a CSS custom-property definition, and
//                     Tailwind palette classes (bg-red-500) that bypass the theme's tokens
//   emoji             emoji used in UI source (use an icon set or words)
//   rawButtons        <button> outside the button kit (files named button.* / iconbutton.* /
//                     segmented.*, anything under components/ui/, or --kit=…)
//   tinyText          font sizes under 12px (text-[10px], fontSize: 10, font-size: 11px …)
//   layoutTransitions transitions on width / height / top / left / margin / padding, or `all`
//   undefinedKeyframes animation: names a @keyframes defined nowhere in the scanned dirs (it silently
//                     never runs). Scan the folder that holds your global CSS too
//   offScaleIcons     lucide icons with a size off the 12/14/16/20/24 steps (--icon-steps=…)
//   zIndexWars        z-index of 1000 or more
//
// Usage:
//   node ui-guard.mjs [dir …]            check against .ui-guard.json (report only if none exists)
//   node ui-guard.mjs src --init         write the baseline from today's counts (commit it)
//   node ui-guard.mjs src --update       lower the baseline where counts went down (never raises)
//   Options: --baseline=path  --kit=Button.tsx,Fab.tsx  --ignore=landing,legacy  --icon-steps=12,14,16,20,24
//            --strict (a missing baseline counts as all zeros)  --all (list every location)  --json
//
// Skipped: tests, stories, .d.ts, and theme files (tailwind.config.*, theme.*, *token(s).*), where colour
// literals belong. If your theme lives elsewhere, pass --ignore=<its folder or file name>.
// Web stacks only (JS/TS, Vue, Svelte, Astro, HTML, CSS); SwiftUI and Flutter get the rules, not the script.
//
// Never raise the baseline by hand to make a build pass: fix the code, or ask the human.

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const opt = (name, def) => {
  const a = args.find((x) => x.startsWith(`--${name}=`))
  return a ? a.slice(name.length + 3) : def
}
const dirs = args.filter((a) => !a.startsWith('--'))
if (dirs.length === 0) dirs.push(fs.existsSync('src') ? 'src' : '.')

const BASELINE = opt('baseline', '.ui-guard.json')
const KIT = new Set(opt('kit', '').split(',').filter(Boolean).map((s) => s.toLowerCase()))
const IGNORE = new Set(['node_modules', '.next', '.nuxt', '.svelte-kit', 'dist', 'build', 'out', '.git', 'coverage', ...opt('ignore', '').split(',').filter(Boolean)])
const ICON_STEPS = new Set(opt('icon-steps', '12,14,16,20,24').split(',').map(Number))
const EXT = /\.(tsx|jsx|ts|js|mjs|vue|svelte|astro|html|css|scss|sass|less)$/i
const THEME_FILE = /^(?:tailwind\.config\.\w+|theme\.\w+|.*tokens?\.\w+)$/i
const SHOW = flag('all') ? Infinity : 15

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out
  const st = fs.statSync(dir)
  if (st.isFile()) return EXT.test(dir) ? [...out, dir] : out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(e.name)) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    // Test files, stories, type declarations and theme/token files (that's where literals belong) are skipped.
    else if (EXT.test(e.name) && !/\.(test|spec|stories)\.\w+$/.test(e.name) && !/\.d\.ts$/.test(e.name) && !THEME_FILE.test(e.name)) out.push(p)
  }
  return out
}
const files = [...new Set(dirs.flatMap((d) => walk(d)))]
const rel = (f) => path.relative(process.cwd(), f).split(path.sep).join('/')
const isCss = (f) => /\.(css|scss|sass|less)$/i.test(f)
const isMarkup = (f) => /\.(tsx|jsx|vue|svelte|astro|html)$/i.test(f)
const isKit = (f) => {
  const b = path.basename(f).toLowerCase()
  return KIT.has(b) || /^(button|buttons|iconbutton|icon-button|segmented)\.\w+$/.test(b) || /(^|\/)components\/ui\//.test(rel(f))
}
const isComment = (line) => /^\s*(\/\/|\/\*|\*|<!--|#\s)/.test(line)

const found = {
  offGridSpacing: [], rawColors: [], emoji: [], rawButtons: [], tinyText: [],
  layoutTransitions: [], undefinedKeyframes: [], offScaleIcons: [], zIndexWars: [],
}
const hit = (check, file, i, line) => found[check].push(`${rel(file)}:${i + 1}  ${line.trim().slice(0, 140)}`)

const onGrid = (n) => Math.abs(n) <= 3 || Math.abs(n) % 4 === 0
const SPACING_JS = /\b(?:padding|paddingTop|paddingBottom|paddingLeft|paddingRight|paddingInline|paddingBlock|paddingInlineStart|paddingInlineEnd|margin|marginTop|marginBottom|marginLeft|marginRight|marginInline|marginBlock|gap|rowGap|columnGap)\s*:\s*/g
const SPACING_CSS = /(?:^|[\s;{])(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|bottom|left|right|inline|block|inline-start|inline-end|block-start|block-end))?\s*:\s*([^;}]*)/g
// Tailwind spacing utilities: p-[6px], gap-x-[10px], and the half steps that land off-grid (1.5 = 6px).
const TW_SPACE = /(?:^|[\s"'`:])-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-(?:\[(-?\d+(?:\.\d+)?)px\]|(\d+\.5))(?=[\s"'`]|$)/g

const KEYFRAME_WORDS = new Set(['none', 'inherit', 'initial', 'unset', 'revert', 'ease', 'linear', 'ease-in', 'ease-out', 'ease-in-out', 'step-start', 'step-end', 'infinite', 'forwards', 'backwards', 'both', 'normal', 'reverse', 'alternate', 'alternate-reverse', 'running', 'paused'])
const keyframesDefined = new Set()
const animationUses = []

const sources = files.map((f) => [f, fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')])
for (const [, src] of sources) for (const m of src.matchAll(/@keyframes\s+([\w-]+)/g)) keyframesDefined.add(m[1])
// Tailwind's built-in animations are defined by Tailwind itself, but only in a Tailwind project.
const pkg = fs.existsSync('package.json') ? fs.readFileSync('package.json', 'utf8') : ''
const usesTailwind = /"tailwindcss"/.test(pkg) || sources.some(([, src]) => /@import\s+['"]tailwindcss|@tailwind\s/.test(src))
if (usesTailwind) for (const k of ['spin', 'ping', 'pulse', 'bounce']) keyframesDefined.add(k)

for (const [file, src] of sources) {
  const lines = src.split('\n')
  let lucide = null
  const imp = src.match(/import\s*\{([^}]*)\}\s*from\s*['"]lucide-(?:react|vue-next|vue|svelte|solid|preact)['"]/)
  if (imp) lucide = imp[1].split(',').map((x) => x.trim().split(/\s+as\s+/).pop()).filter(Boolean)

  lines.forEach((line, i) => {
    if (isComment(line)) return

    // Spacing
    if (!isCss(file)) {
      let bad = false
      for (const m of line.matchAll(SPACING_JS)) {
        // Only this property's own value: up to the next `, key:` on the line.
        const value = line.slice(m.index + m[0].length).split(/,\s*[A-Za-z]\w*\s*:|\}/)[0]
        if (!/^\s*\{/.test(value)) {
          for (const n of value.matchAll(/(?:^|[?:]\s*)(-?\d+(?:\.\d+)?)(?=\s*(?:[,}]|$|\?|:))/g)) if (!onGrid(Number(n[1]))) bad = true
          for (const q of value.matchAll(/['"`]([^'"`\n]*)['"`]/g)) {
            if (/calc|clamp|min\(|max\(|var\(|%|em\b|vw|vh|\$\{/.test(q[1])) continue
            for (const px of q[1].matchAll(/(-?\d+(?:\.\d+)?)px/g)) if (!onGrid(Number(px[1]))) bad = true
          }
        }
      }
      if (bad) hit('offGridSpacing', file, i, line)
    }
    if (isCss(file) || /<style|style="/.test(line) || /\.(vue|svelte|astro|html)$/i.test(file)) {
      for (const m of line.matchAll(SPACING_CSS)) {
        if (/calc|clamp|min\(|max\(|var\(/.test(m[1])) continue
        if ([...m[1].matchAll(/(-?\d+(?:\.\d+)?)px/g)].some((px) => !onGrid(Number(px[1])))) { hit('offGridSpacing', file, i, line); break }
      }
    }
    for (const m of line.matchAll(TW_SPACE)) {
      const px = m[1] !== undefined ? Number(m[1]) : Number(m[2]) * 4
      if (!onGrid(px)) { hit('offGridSpacing', file, i, line); break }
    }

    // Colours: a custom-property definition is a token, everything else is a literal.
    const noTokens = line.replace(/--[\w-]+\s*:[^;}]*;?/g, '')
    if (!/href=|url\(/.test(line)) {
      const lit = noTokens.match(/(?:^|[\s'"`(:,])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|\b(?:rgba?|hsla?)\(\s*\d/)
      const tw = noTokens.match(/(?:^|[\s"'`:])(?:bg|text|border|ring|fill|stroke|from|via|to|outline|divide|shadow|accent|caret|decoration)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-\d{2,3}\b/)
      if (lit || tw) hit('rawColors', file, i, line)
    }

    // Emoji (not ©, ™, arrows or check marks, which are text symbols)
    if (/\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u.test(line)) hit('emoji', file, i, line)

    // Raw buttons
    if (isMarkup(file) && !isKit(file) && /<button\b/.test(line)) hit('rawButtons', file, i, line)

    // Tiny text
    const tiny =
      [...line.matchAll(/fontSize\s*:\s*['"`]?(\d+(?:\.\d+)?)(?:px)?['"`]?\s*[,}\n]/g)].some((m) => Number(m[1]) < 12) ||
      [...line.matchAll(/fontSize\s*:\s*['"`]?(\d+(?:\.\d+)?)(?:px)?['"`]?\s*$/g)].some((m) => Number(m[1]) < 12) ||
      [...line.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g)].some((m) => Number(m[1]) < 12) ||
      [...line.matchAll(/(?:^|[\s"'`:])text-\[(\d+(?:\.\d+)?)px\]/g)].some((m) => Number(m[1]) < 12)
    if (tiny) hit('tinyText', file, i, line)

    // Transitions on layout properties, or on everything
    const tr = line.match(/transition(?:-property)?\s*:\s*([^;}\n]*)/i) || line.match(/transition(?:Property)?\s*:\s*['"`]([^'"`]*)/)
    if ((tr && /\b(?:all|width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*|max-height|max-width)\b/.test(tr[1])) || /(?:^|[\s"'`])transition-all\b/.test(line)) hit('layoutTransitions', file, i, line)

    // Animation names, checked after every keyframe is known. In CSS the value is read as is; in
    // JS only quoted strings count (a ternary's condition or a variable is not a name).
    const am = line.match(/animation(?:-name|Name)?\s*:\s*(.*)$/i)
    if (am) {
      const raw = isCss(file) ? [am[1].split(/[;}]/)[0]] : [...am[1].split(/,\s*[A-Za-z]\w*\s*:|\}/)[0].replace(/[=!]==?\s*(['"`])[^'"`]*\1/g, '').matchAll(/['"`]([^'"`]*)['"`]/g)].map((q) => q[1])
      for (const value of raw) {
        if (/\$\{/.test(value)) continue
        for (const part of value.split(',')) {
          const names = part.trim().split(/\s+/).filter((t) => t && !KEYFRAME_WORDS.has(t) && !/^-?[\d.]+m?s$/.test(t) && !/^[\d.]+$/.test(t) && /^[a-zA-Z_][\w-]*$/.test(t))
          if (names[0]) animationUses.push([names[0], file, i, line])
        }
      }
    }
    for (const m of line.matchAll(/(?:^|[\s"'`:])animate-\[([\w-]+)/g)) animationUses.push([m[1], file, i, line])

    // Icon sizes
    if (lucide && lucide.length) {
      const re = new RegExp(String.raw`<(?:${lucide.join('|')})\b[^>]*?\bsize=\{?['"]?(\d+(?:\.\d+)?)`, 'g')
      for (const m of line.matchAll(re)) if (!ICON_STEPS.has(Number(m[1]))) hit('offScaleIcons', file, i, line)
    }

    // z-index escalation
    if ([...line.matchAll(/z(?:-index|Index)\s*:\s*['"`]?(\d+)/g), ...line.matchAll(/(?:^|[\s"'`:])z-\[(\d+)\]/g)].some((m) => Number(m[1]) >= 1000)) hit('zIndexWars', file, i, line)
  })
}
for (const [name, file, i, line] of animationUses) if (!keyframesDefined.has(name)) hit('undefinedKeyframes', file, i, line)

const counts = Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v.length]))

if (flag('json')) { console.log(JSON.stringify({ files: files.length, counts, found }, null, 2)); }

const writeBaseline = (obj) => fs.writeFileSync(BASELINE, JSON.stringify(obj, null, 2) + '\n')

if (flag('init')) {
  if (fs.existsSync(BASELINE) && !flag('force')) { console.error(`${BASELINE} exists. Use --update to lower it, or --init --force to rewrite it.`); process.exit(1) }
  writeBaseline(counts)
  console.log(`ui-guard: wrote ${BASELINE} from ${files.length} files:`)
  for (const [k, v] of Object.entries(counts)) console.log(`  ${k.padEnd(20)} ${v}`)
  console.log('Commit it. From now on these numbers can only go down.')
  process.exit(0)
}

const hasBaseline = fs.existsSync(BASELINE)
const base = hasBaseline ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')) : flag('strict') ? {} : null

let failed = false
const lowered = []
if (!flag('json')) console.log(`ui-guard: ${files.length} files in ${dirs.join(', ')}${base ? '' : ' (no baseline: report only; run with --init to start the ratchet)'}`)
for (const [k, v] of Object.entries(counts)) {
  const b = base ? (base[k] ?? 0) : null
  const up = b !== null && v > b
  if (up) failed = true
  if (b !== null && v < b) lowered.push(k)
  if (flag('json')) continue
  const mark = b === null ? (v ? '•' : '✓') : up ? '✗' : v < b ? '↓' : '✓'
  console.log(`  ${mark} ${k.padEnd(20)} ${String(v).padStart(4)}${b !== null ? `  (baseline ${b})` : ''}`)
  if ((up || b === null) && v) {
    for (const loc of found[k].slice(0, SHOW)) console.log(`      ${loc}`)
    if (found[k].length > SHOW) console.log(`      … ${found[k].length - SHOW} more (--all)`)
  }
}

if (flag('update')) {
  if (!hasBaseline) { console.error('No baseline to update; run --init first.'); process.exit(1) }
  if (failed) { console.error('Some counts went up; fix them before updating. The baseline never rises.'); process.exit(1) }
  writeBaseline(Object.fromEntries(Object.keys(counts).map((k) => [k, Math.min(counts[k], base[k] ?? 0)])))
  console.log(`ui-guard: baseline lowered for ${lowered.join(', ') || 'nothing'}.`)
  process.exit(0)
}
if (!flag('json')) {
  if (lowered.length) console.log(`ui-guard: counts went down (${lowered.join(', ')}). Lock it in with --update.`)
  if (failed) console.error('ui-guard: FAILED. A count went up. Fix the new lines above (use tokens and the kit); never raise the baseline to pass.')
  else if (base) console.log('ui-guard: passed.')
}
process.exit(failed ? 1 : 0)
