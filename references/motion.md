# Motion and performance

Motion should tell the reader where something came from and what changed, and then get out of the way. The bar for speed: a touch answers within 100 ms, and anything that follows a finger runs at the screen's frame rate on a mid-range phone. Smooth beats rich. An effect that drops frames gets cut or simplified, however good it looks in a still.

## Tokens

| Token | Value | For |
|---|---|---|
| `--dur-fast` | 120 ms | hover, press, colour changes |
| `--dur-base` | 180 ms | toggles, and **every exit** |
| `--dur-slow` | 240 ms | panels entering |
| `--dur-fade` | ~320 ms | the one shared fade-in |
| `--ease-standard`, `--ease-enter`, `--ease-exit` | Material 3 standard and emphasized curves | moves |
| `--ease-fade` | a gentle start (ease-in-out-ish) | fades. The emphasized curves are nearly opaque after a frame or two and read as a pop |
| `--press-scale` | 0.97 | press feedback |

`prefers-reduced-motion: reduce` collapses all of it in one global rule.

## Appearing

- **Nothing pops in.** Every panel, card, list, overlay or block that appears fades in on the shared fade. A surface that also moves (a sliding panel, a rising sheet) runs the fade alongside its movement.
- **Swapped content fades too.** When an open card switches to another item, wrap the content in an element keyed on the item (`key={item.id}`) with a `fade-enter` class, so React remounts it and the fade replays.
- **Exits are fast** (`--dur-base` + `--ease-exit`). People wait for things to arrive, never for them to leave.
- **No overshoot.** Springs that bounce past their target feel toy-like in a tool. Use critically damped curves.
- **Every `animation:` names a keyframe that exists.** A typo (`fadeIn` vs `fade-in`) fails silently and the element snaps in. `ui-guard` checks this.
- **Small surfaces in place** use a few shared keyframes: `pop-in` (scale 0.96 → 1 + fade) for cards, `slide-down` for dropdowns and toasts, and plain `fade-in` for inline notes that sit in the page flow and shouldn't scale.
- **A card leaving while the screen stays** (a tour's steps) plays its exit before the next one enters, so one card never snaps into the next.

## Moving

- **Animate only `transform` and `opacity`.** Never animate `top`, `left`, `width`, `height`, `margin`, `box-shadow`, `filter`, `backdrop-filter` or gradients per frame. Transform and opacity are composited on the GPU. The rest re-lay out or repaint the page every frame. To animate a shadow or blur, put it on its own layer and fade that layer's opacity.
- **A sheet keeps its full height and moves with `translateY`**, cut at its visible edge with `clip-path`. A spacer at the end of its scroller keeps the last rows reachable at any height.
- **Release at the finger's speed.** A sheet let go after a drag settles on a curve whose duration matches the flick (roughly 0.2–0.42 s): a fast flick lands sooner and a slow drop takes the standard time. Past its last detent it follows the finger at less than half speed (rubber band) instead of stopping dead.
- **Disclosures to `height: auto`** can use `interpolate-size: allow-keywords` as an enhancement, but must look fine snapping open where it isn't supported (iOS Safari, as of late 2026).
- **A theme switch doesn't animate.** Turn transitions off while the colours change (add a class, force a reflow, remove it), so everything changes in one frame instead of in a staggered wave.
- **Repeating motion is for live data only.** A pulse means "updating right now". A logo that animates forever spends that signal. Markers grow on selection with `scale`, never by animating their size.

## Touch

- **Show the press at once** (pressed state on pointer-down, with optional haptics), but **act on release**. Lists, sheets and tab bars are also drag surfaces, and acting on pointer-down turns scrolls into taps.
- **Use a tap slop.** A touch stays a tap until it moves about 6 px. Render nothing and cancel no `touchmove` before then. One app lost taps on its tab bar because `touchstart` triggered a re-render.
- **No React render per frame for big trees.** During a drag, update the moving element through refs or CSS variables, and let lists keep their last render until release.

## Waiting

- **Show last known data first, then fresh data.** Keep the previous result on screen during a refresh and swap it in place (with the fade).
- **Use a skeleton the first time, never a spinner over a list.** Use a small spinner for a button or a field.
- **Delay loaders by about 150 ms**, so a fast load never flashes one.
- **For a wait of a couple of seconds** (a framed page, a big archive), show one calm loading illustration centred where the content will appear.
- **Optimistic updates for the user's own things** (save, star, follow): apply at once, sync in the background, and undo quietly if the server refuses.
- **Fetch ahead what the next tap needs** when it's cheap (the starred item's details, the row under the finger), within your API and hosting budgets.

## Heavy work off the touch path

- Load the heaviest script (maps, editors, charts) when the page is idle, not on first paint.
- Render long lists in chunks or windows. Don't parse or sort thousands of rows inside a render.
- Run expensive computation on the server or in a worker.

## Checking it

- **Judge smoothness only on a production build** (`build` + `start`) or a real phone. The dev server is several times slower and lies in both directions.
- In Chrome DevTools, profile a drag with 4× CPU throttling. Look for no long frames (over 50 ms) while the finger moves.
- Check with `prefers-reduced-motion` on: everything should still work, just without the motion.
