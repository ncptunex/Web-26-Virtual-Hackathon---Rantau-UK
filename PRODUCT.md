# Product

<!-- impeccable:product-schema 1 -->

> Source of this record: the hackathon brief and the owner's written approvals in the planning session. No structured question tool was available, so facts marked (assumed) are inferred from the brief and need the owner's confirmation.

## Platform

web

## Stack

Astro, static output, vanilla TypeScript and CSS. No UI framework. Deployed on the owner's free Vercel account from the owner's existing GitHub repository. The owner confirmed this stack.

## Users

- Primary audience: hackathon judges at BPN UK & Eire (WEB '26). They score Visual Design 25%, UX & Navigation 20%, Functionality & Responsiveness 20%, Brief & Content 20%, Lighthouse 15%.
- Secondary audience (the fiction the page speaks to): Malaysians in the UK (students, families, professionals, campus societies and regional associations) and anyone with a connection to Malaysia.
- Situation: judges open the live link on desktop and phone, often briefly, and compare many entries that were all built from the same content pack.

## Product Purpose

A single-page landing site for Rantau UK, a fictional Malaysian community network invented for the WEB '26 hackathon. The page must present five required sections: About, History, Vision & Mission, Committee, Flagship Event. Success is a memorable, fast, accessible, fully content-complete site. The winning design and code may be adopted and developed into the official BPN website.

## Positioning

Rantau UK's own truth is "Far from home, close at heart": a volunteer-run network of 42 associations in 7 regional chapters, founded 1998, running Festival Rantau, a welfare helpline and an Arrival Buddy scheme. What no other entry can copy is a design built on one governing idea (the string that never breaks between a wau and the hand that holds it) rather than a template.

## Operating Context

- All entries share one supplied content pack, `content.json`. It is the single source of truth.
- The site is frontend only. Buttons may scroll, open a mock form or show a success message. No real data is collected.
- All dates and times are Europe/London. English language; Malay words stay as written.

## Capabilities and Constraints

- `content.json` is read-only. Never modify, rename, move, restructure or replace it.
- Never invent organisational facts, names, figures, dates, events or quotes. Every required and optional field is shown on the page.
- A visible "Demo content — fictional organisation" label must always be present.
- Social links use `#`. No real accounts, ticketing sites or organisations. No embedded real map; Riverside Fields is fictional, so use illustration or placeholder.
- Design own logo. No real BPN UK name or logo, official crests or the Jata Negara.
- UK map shows the 7 chapters and the committee members' UK base cities as two separate layers. No assumed or invented chapter-to-city relationships.
- Responsive across desktop, tablet and mobile. Lighthouse performance, accessibility, best practices and SEO are scored.
- Open (assumed): final font choices are subject to the owner's review of the design preview.

## Brand Commitments

- Governing idea, chosen by the owner: "The String Never Breaks". The Malaysian wau bulan is the central visual metaphor for the journey from home to belonging.
- The wau must read as a carefully designed wau bulan, not a generic kite. Songket-inspired geometry is used subtly.
- The string connects the sections and becomes part of the History timeline.
- Section transitions must feel intentional. The day-to-night progression must feel sophisticated, not like unrelated coloured blocks.
- Avoid heavy use of cards. Prefer editorial layouts, asymmetric composition, typography and visual storytelling.
- The Flagship Event finale must be memorable and atmospheric.
- Tone: warm, welcoming, proudly Malaysian, a little playful, never bureaucratic. English with Malay words used naturally.
- Avoid stereotypes, official symbols and anything that could be mistaken for real BPN branding.
- Palette suggestions in `content.json` (navy `#0B1033`, yellow `#F5C400`, red `#B4182D`, off-white `#F5F6FA`) are optional. Jalur Gemilang colours are used sparingly.

## Evidence on Hand

- `content.json` (v2.1, 26 Nov 2026): About with 5 key facts and 7 chapters; History with 8 milestones; Vision, mission, 4 commitments and 3 values; Committee of 8; Festival Rantau 2027 with description, 4 last-year figures, 5 highlights, an 11-item programme over 2 days, 4 ticket types and 3 CTAs; 2 testimonials; 4 get-involved items; contact and footer.
- Absent and not to be fabricated: photographs, real portraits, a real venue map, logos, real social accounts.
- Illustrations, portraits and the logo are authored for this project, as vector art made for the design.

## Product Principles

1. The content is the product. Interactions enhance content and never hide it.
2. One idea carries the page: a single unbroken string from the hero to the festival.
3. Craft over quantity. Fewer, finer moments beat many effects.
4. Fast and accessible by construction: static HTML, small JavaScript, transform and opacity motion, reduced-motion support.
5. Honest fiction: the demo label is always visible and nothing real is imitated.

## Accessibility & Inclusion

- Target WCAG 2.2 AA: contrast, visible focus, keyboard operation, semantic landmarks, skip link, 44px touch targets.
- Respect `prefers-reduced-motion`. No content may depend on animation to appear.
- Decorative illustration is hidden from assistive technology. The map has a text alternative.
- Malaysian terms are shown as written. Wrap Malay terms in `lang="ms"` where practical.
