# Taste: crafted vs cheap

When a user says "it looks cheap", "generic", "AI-made" or "not premium", it's rarely one thing. It's a pile of small signals that say nobody decided. This file lists them and what to do instead.

## What reads as cheap, and what reads as crafted

These come from real reactions. One drawing was called "super cheap"; its redraw got "way better, I love it".

| Cheap | Crafted |
|---|---|
| A drawing built from stretched SVG rectangles (`preserveAspectRatio="none"`), square corners, flat colour blocks | The real object's silhouette made with CSS shapes (elliptical `border-radius` for a nose or a curve), one continuous body, soft gradient fills clipped to the shape, a brighter 1 px top line |
| Parts boxed separately with gaps everywhere | Parts sharing one body colour and hairline edge, 2–3 px apart |
| A loud saturated pill badge sitting on top of the drawing | A quiet small-caps label beside it |
| Figures in the body font | Figures in the display font, tabular, slightly tight |
| A generic diagram of a phone or a flow | An exact mock-up traced from real screenshots of the real UI, animated (tap ripples, progress bar, captions) |
| Glow, sparkle, 3D for its own sake | Restraint, with one signature moment |

**Real-UI fidelity wins over generic diagrams.** When you illustrate how to do something (install, share, set up), trace the real screens.

## Where premium actually comes from

From a study of apps people call premium (Flighty, Things, Halide, Mercury Weather, Copilot Money and others). Ranked by impact for the effort:

1. **Interrupt only on change**, and let people choose which changes. *(Strategy)*
2. **Answer the one question first:** one line per object, readable at a glance. *(Strategy)*
3. **Borrow a real-world mental model** people already read: the airport board, station signage, a camera dial. *(Strategy)*
4. **Use the platform's grammar** for everything that isn't your signature. Gestures, accessibility and system updates come for free. *(Free)*
5. **Treat numbers as type:** tabular figures, two-tier rows, relative time beside absolute time. *(Free)*
6. **Make accessibility and language part of the product.** *(Free)*
7. **Start with zero setup:** import, infer, start on your own. *(Strategy)*
8. **Earn trust with true data:** state freshness and cause, never freeze. *(Strategy)*
9. **Live outside the app:** widgets, lock screen, notifications that carry the answer. *(Craft)*
10. **Make motion carry state:** an item expanding into its card in place. *(Craft)*
11. **Give people a shareable artefact** of their own history. *(Craft)*
12. **One signature interaction**, with everything else stock. *(Craft)*

All six low-effort items are decisions, not pixels. Craft pays off only after the decisions are made. Premium apps break from the platform on purpose in **one or two places**. Because the rest is so conventional, the break reads as deliberate. If everything is custom, nothing stands out.

## Anti-patterns that look like polish

| Anti-pattern | Why it fails |
|---|---|
| Blur everywhere ("liquid glass") | Hard to read; costs frames over moving content. Glass is for floating chrome only |
| Copying a famous app's skin | Dark map plus purple gradient plus yellow pills reads as a clone. Borrow the method, not the look; find your own real-world model |
| Controls that look native and act foreign | A grabber that can't be dragged, a switch that doesn't slide. It feels broken |
| Pulses that don't mean "live" | Spends the one signal that should mean "updating now" |
| Effects on every tap | Haptics, springs and sounds everywhere become noise. Keep one signature |
| Polish on screens few people use | People judge quality in the core loop. Finish that first |
| Notifications as marketing | Teaches people to mute the alerts that matter |
| Settings instead of good defaults | Customisation doesn't replace a right first screen |
| The look without the data | The look takes weeks. Data and timing take years, and they're what people stay for |

## A mascot or delight element needs a rulebook

If the product has a mascot, an animated logo or any "delight" element, write its rules down before an agent sprinkles it everywhere:

- **Premium comes from restraint.** It moves only when it has a reason. When in doubt, leave it still, or leave it out.
- **List the approved uses** (place, animation, size, how often it plays). A new use needs a decision and a new row, not an improvisation.
- **List what never changes:** no new parts, no decoration (sparkles, sweat drops, "zzz"), no speech, one colour, the logo itself stays still.
- **Never beside bad news, a verdict on someone, or a serious moment.** A dancing character next to "your train is cancelled" reads as mocking.
- **Morph shapes; don't fade or swap parts.** It should feel like one object.
- Keep a gallery page that shows every animation, and rebuild it when the rules change.

## A quick taste pass

Before you show UI to the user:
1. Squint at the screenshot. Can you tell the one important thing in one second?
2. Count accent colours (≤ 1 plus status), radii (≤ 4 on screen), font sizes (≤ 4 on screen), icons that only illustrate (0).
3. Remove one thing. Is it worse? If not, leave it out.
4. Compare it with a screenshot of the best app in the category at the same size. Is the gap in decisions or in pixels? Fix decisions first.
