---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Rantau UK landing page (route `/`)

Scope and visitor mode: Persuade. One static landing page, five required sections plus join, testimonials and footer.

## Audience, job, action, proof, constraints

- Judges of WEB '26 open the live link on desktop and phone. They must grasp what Rantau UK is, find all five sections, and be impressed by craft within seconds.
- Primary actions in the fiction: get Festival Rantau tickets (`#festival`, `#tickets`), join (`#join`). All actions are mock: scroll, a native dialog, or a success message.
- Proof: only `content.json`. Never invent. Demo label always visible.
- Constraints: Astro static, vanilla TypeScript and CSS, no backend, Lighthouse 95+, WCAG 2.2 AA, `content.json` read-only.

## Direction contract

THESIS: The String Never Breaks. One yellow-or-ruby string runs from a wau bulan in the first viewport to the festival lights, so the whole page reads as a single journey from home to belonging. It refuses the template landing page (hero, row of equal cards, testimonial slider) and the generic "Malaysian pattern wallpaper" treatment.

OWN-WORLD: A single day-to-night sky. Mist #F2F5FB, Sky #DCE7F6, Gold #F2DFA0, Sunset #8E1226, Dusk #1B1F5E, Night #0B1033, with ruby #B4182D and wau yellow #F5C400 as the only accents. Bricolage Grotesque 800 for display at 96px max, Literata for reading. Ruled lists, big numerals, awnings, a hawker price board, and monogram roundels instead of cards. Songket geometry (pucuk rebung, belah ketupat) appears on the wau and as small ornament only. The wau bulan has a crescent low in the body, outspread wings and a tail.

STORY: A visitor sees the tagline and a wau on a string tied to a kampung roof, understands it is a Malaysian diaspora network, and scrolls as the sky moves from morning to night. By the Pasar Malam they have met the history, the values, all eight committee members and the festival, and they act: tickets, join, volunteer, stall.

FIRST VIEWPORT: 1360 wide. A 30px navy demo bar, then a transparent header (wordmark left, five links, "Join, it's free"). Headline "Far from home, close at heart." at 96px bottom-left of centre, with "close at heart." in ruby. The summary and two actions sit directly below it: ruby primary "Get Festival Rantau tickets", underlined secondary "Join Rantau UK — it's free". A 560px wau, tilted 11 degrees, flies at upper right. Its string sags across the screen to a kampung roof at bottom left. English and Malay full names sit bottom right.

FORM: Persuade landing page. Code-led comp, taken from the design preview board (pending owner approval) in `design-preview/index.html`. Seed: none (pinned), the owner's words: "The String Never Breaks", "wau bulan", "songket-inspired geometric details subtly", "day-to-night visual progression", "avoid excessive use of cards".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Signature interaction and motion grammar

- Signature: one scroll thread. One passive, rAF-throttled listener writes `--p` (0 to 1). The wau and string move with transforms only. History knots light as the string passes. Festival string lights come on once when the section enters view.
- Mobile: the string becomes a slim left rail with a small wau marker. No path animation.
- Reduced motion: the wau is static, the string is a plain line, lights are on, numbers are final.

## Unresolved decisions (owner to confirm)

- Portraits: monogram roundels (recommended) or illustrated portraits (stretch goal).
- Fonts: Bricolage Grotesque with Literata, as shown on the board.
- Whether to ship five History spot illustrations beyond the three drawn, or lean on type.
