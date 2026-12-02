# Rantau UK

**Far from home, close at heart.**

A single-page storytelling website for Rantau UK, a fictional Malaysian diaspora network, built for the **WEB '26 Virtual Hackathon** (BPN UK & Eire challenge). The whole page is held together by one visual idea: a string that runs, unbroken, from a hand-drawn wau bulan in the hero to the string lights of the closing festival.

[![Astro](https://img.shields.io/badge/Astro-7.4-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Status](https://img.shields.io/badge/status-demo%20%2F%20fictional%20content-yellow)]()

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Live Demo](#live-demo)
3. [Screenshots / Preview](#screenshots--preview)
4. [Key Features](#key-features)
5. [Design Concept](#design-concept)
6. [Technology Stack](#technology-stack)
7. [Project Structure](#project-structure)
8. [Getting Started](#getting-started)
9. [Content and Data](#content-and-data)
10. [Accessibility and Responsiveness](#accessibility-and-responsiveness)
11. [Demo Limitations](#demo-limitations)
12. [Hackathon Information](#hackathon-information)
13. [Author](#author)

---

## Project Overview

Rantau UK is presented here as a volunteer-run network connecting Malaysians living in Britain — students, families, professionals, and the community associations they belong to. The site exists to answer, in under a minute of scrolling, five questions a visitor (or a judge) might have about the organisation:

- **What is it?** — its name, founding story and the scale of its network.
- **Where did it come from?** — a timeline from a 1998 mailing list to a nationwide federation.
- **What does it stand for?** — its vision, mission, commitments and values.
- **Who runs it?** — the elected committee, their roles, hometowns and UK bases.
- **What does it actually do?** — Festival Rantau, its flagship annual event.

The intended audience is twofold: **hackathon judges** evaluating visual design, UX, functionality, content completeness and Lighthouse scores, and — in the fiction the page itself speaks to — **Malaysians in the UK** looking for a community to belong to. The project's main purpose is to demonstrate that a single governing design idea, built entirely from a shared content pack, can carry a landing page further than a generic template of hero-plus-cards-plus-testimonial-slider.

## Live Demo

**[https://rantau-uk.vercel.app/](https://web-26-virtual-hackathon-rantau-uk.vercel.app/)]([https://rantau-uk.vercel.app/](https://web-26-virtual-hackathon-rantau-uk.vercel.app/))**

This is the live, deployed version of the project. It is a static site with no backend — everything you see runs entirely in the browser.

## Screenshots / Preview

> Screenshots have not been added to this README yet. Replace the placeholders below with real captures (for example, saved under `docs/screenshots/`) before sharing this README externally.

| Section | Preview |
|---|---|
| Hero — "Far from home, close at heart." | `![Hero section screenshot](docs/screenshots/hero.png)` |
| History timeline | `![History timeline screenshot](docs/screenshots/history.png)` |
| Committee + UK map | `![Committee and map screenshot](docs/screenshots/committee.png)` |
| Festival Rantau | `![Festival section screenshot](docs/screenshots/festival.png)` |
| Mobile view | `![Mobile layout screenshot](docs/screenshots/mobile.png)` |

## Key Features

### The five required sections, fully content-complete
About, History, Vision & Mission, Committee and Flagship Event are all present, each rendering every field supplied in `content.json` — no key facts, milestones, members or programme items are summarised away.

### One scroll-linked string
A single passive, frame-throttled scroll listener (`src/scripts/thread.ts`) tracks page progress and writes it to CSS custom properties. A small wau "marker" rides this string down the page, and the large hero wau sways in response to scroll — all driven by `transform`/`opacity` only, so it stays smooth and respects reduced motion.

### Day-to-night section transitions
Between each major section sits a wordless `Seam` component — a gradient band with silhouette art (kampung roofs, a setting sun, string lanterns) that carries the page's colour from morning sky through gold, sunset, dusk and into night, so no section boundary feels like an abrupt colour block.

### History timeline on the string itself
The string becomes the spine of the History section. Eight milestones (1998–2026) alternate left and right along it, each marked with a diamond node and an illustration — three detailed hand-drawn scenes and five simpler geometric/typographic ones.

### Independent UK chapter map
`UkMap.astro` renders a single stylised SVG of the UK with **two separate, independently toggleable layers**: the seven regional chapter areas (from `about.chapters`) and the eight committee members' UK base cities (from `committee.members[].uk_base`). Per the brief, no line, label or relationship connects a chapter to a city — selecting a city highlights only the committee members based there, with a live status region for assistive technology.

### Committee roster
All eight elected committee members are shown with a monogram "roundel" avatar (initials on a songket-lattice circle — deliberately not AI-generated faces), role, hometown-to-UK-base route, bio and quote, laid out beside the sticky UK map on desktop.

### Festival Rantau programme and planner
The Flagship Event section includes last year's attendance figures, five highlights, a two-day programme (Saturday/Sunday) presented as accessible ARIA tabs, a ticket price table, and a **"My Festival Day" planner** — visitors can add programme items to a personal list that lives only in page memory (nothing is saved, sent or stored).

### Mock, consequence-free interactions
Ticket, volunteer and stall actions open a shared native `<dialog>` that clearly states "This is a demonstration. Nothing is sent, stored, reserved or bought" before and after any action — satisfying the brief's no-real-backend constraint without faking success silently.

### Count-up statistics
Key figures (members, associations, chapters, festival attendance) count up from zero once scrolled into view, using an `IntersectionObserver`. The real, final number is always present in the server-rendered HTML first, so nothing ever shows "0" if JavaScript is slow, disabled, or the element never scrolls fully into view.

### Fully responsive, from 390px to desktop
Layouts are rebuilt per breakpoint rather than simply shrunk: the header collapses into a full-screen mobile menu, the committee map and roster stack into a single column, and the hero's fixed-ratio desktop artboard becomes a stacked mobile composition.

## Design Concept

The guiding idea, named explicitly in the project's own brief, is **"The String Never Breaks."** A wau bulan (a traditional Malaysian moon kite) sits in the hero, tethered by a string that visually continues down the entire page: across the hero, through the kampung rooftops, along the History timeline as its spine, past the Vision & Mission section, beside the Committee roster, and finally into the string lights of Festival Rantau's night market. The metaphor is deliberate — a thread connecting someone far from home to everything they've built and found community in.

The visual language built around that idea includes:

- **A single day-to-night sky** as the page's only colour system: mist and sky blue at the top, gold and sunset through the middle, dusk and night by the festival — six colours total, plus ruby and wau-yellow as the only accents.
- **Songket-inspired geometry** (the `pucuk rebung` and `belah ketupat` motifs seen in Malaysian weaving) used subtly, as ornament on the wau and in small repeating patterns, not as wallpaper.
- **Typography-led storytelling over cards.** Large display numerals, ruled lists, a hawker-style price board and monogram roundels replace the generic grid-of-cards pattern common to template landing pages.
- **Bricolage Grotesque** for display type and **Literata** for reading copy — a bold/geometric and warm/literary pairing, self-hosted as Latin-subset WOFF2 files.
- **Hand-authored SVG illustration** throughout (the wau, kampung houses, UK terrace roofs, History spot illustrations, festival stalls and lights) rather than stock photography or AI-generated imagery, keeping the whole page lightweight and consistent in style.

## Technology Stack

| Technology | Role |
|---|---|
| **[Astro](https://astro.build)** (v7.4, static output) | Site framework — renders every component to plain HTML at build time, with no client-side framework runtime shipped. |
| **TypeScript** (strict, via `astro/tsconfigs/strict`) | Typed content access (`src/data/content.ts`) and all client-side behaviour scripts. |
| **Vanilla CSS** | All styling, using CSS custom properties for the colour/spacing design tokens and `clamp()` for fluid type and spacing — no CSS framework or utility library. |
| **Native `<dialog>` element** | Powers every mock interaction (tickets, volunteering, stall applications) with built-in modal semantics. |
| **`IntersectionObserver` Web API** | Drives the count-up statistics and the festival string-lights reveal. |
| **Self-hosted web fonts** | Bricolage Grotesque and Literata, served as WOFF2 from `public/fonts/`, preloaded in the document head. |
| **Vercel** | Static hosting for the live deployment. |

No UI framework (React, Vue, etc.), no CSS framework (Tailwind, Bootstrap, etc.), and no backend, database or server runtime are used — this is intentionally a lightweight, framework-free static build.

## Project Structure

```
.
├── content.json                # Single source of truth for all site copy (read-only, untouched)
├── astro.config.mjs            # Astro config: static output, inlined stylesheets, site URL
├── package.json                # Scripts and the project's one dependency (astro)
├── tsconfig.json                # Strict TypeScript config
├── public/
│   ├── favicon.svg
│   ├── robots.txt / sitemap.xml
│   └── fonts/                  # Self-hosted Bricolage Grotesque + Literata WOFF2 files
└── src/
    ├── data/
    │   └── content.ts          # Typed import of content.json, plus small formatting helpers
    ├── layouts/
    │   └── Base.astro          # HTML shell: meta/SEO tags, font preloads, skip link, scroll marker
    ├── components/
    │   ├── Header.astro        # Demo-content bar, sticky nav, mobile menu
    │   ├── Hero.astro          # "Far from home, close at heart." + the wau on its string
    │   ├── About.astro         # Section 1: name, summary, key facts, chapters
    │   ├── History.astro       # Section 2: milestone timeline along the string
    │   ├── Spot.astro          # The eight per-year History illustrations
    │   ├── Vision.astro        # Section 3: vision, mission, commitments, values
    │   ├── Committee.astro     # Section 4: the eight-member roster
    │   ├── UkMap.astro         # The two-layer UK chapter/base-city map
    │   ├── Festival.astro      # Section 5: Festival Rantau — stats, programme, tickets, planner
    │   ├── GetInvolved.astro   # Optional: get-involved items and testimonials
    │   ├── Footer.astro        # Contact, social (placeholder), demo-content label
    │   ├── Seam.astro          # The wordless day-to-night transition bands between sections
    │   ├── MockDialog.astro    # The shared "demo only" dialog used by every mock action
    │   └── SvgDefs.astro       # Shared inline SVG definitions (wau, rooftops, patterns)
    ├── scripts/                # Small, focused vanilla TypeScript modules, one per concern
    │   ├── main.ts             # Entry point — imports every other script
    │   ├── thread.ts           # The single scroll listener driving the string/wau motion
    │   ├── nav.ts              # Header theme switching, scroll-spy, mobile menu
    │   ├── counters.ts         # Count-up statistics via IntersectionObserver
    │   ├── map.ts              # UK map layer toggles and city/member highlighting
    │   ├── festival.ts         # Festival day tabs and the "My Festival Day" planner
    │   └── dialog.ts           # The shared mock-action dialog, including its focus trap
    ├── styles/
    │   └── global.css          # Design tokens, base styles, buttons, reduced-motion rules
    └── pages/
        └── index.astro         # Assembles every section and Seam into the single page
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.20.8 or newer (Astro 7's minimum supported version)
- npm (ships with Node.js)

### Installation

```bash
git clone https://github.com/ncptunex/Web-26-Virtual-Hackathon---Rantau-UK.git
cd Web-26-Virtual-Hackathon---Rantau-UK
npm install
```

### Run the local development server

```bash
npm run dev
```

This starts Astro's dev server (by default at `http://localhost:4321`) with hot reloading.

### Create a production build

```bash
npm run build
```

Outputs a fully static site to `dist/`.

### Preview the production build locally

```bash
npm run preview
```

Serves the contents of `dist/` exactly as a static host would.

## Content and Data

All visible copy on the site — the organisation's name, its history, vision and mission, committee members, and the Festival Rantau programme — comes from a single file: **`content.json`**, at the project root. It is treated as read-only and is imported into the codebase through `src/data/content.ts`, which adds TypeScript types and a handful of formatting helpers (such as splitting `"5,800+"` into a count target and suffix for the count-up animation) without altering the underlying data.

**This content is entirely fictional**, written for the WEB '26 hackathon brief. Rantau UK, its founding date, its committee members, its figures and Festival Rantau itself do not describe a real organisation or real people. The site displays a permanent **"Demo content — fictional organisation"** label (in the header bar and the footer) so this is never ambiguous to a visitor.

## Accessibility and Responsiveness

- **Semantic structure** — a single `<h1>`, one `<h2>` per major section, consistently nested `<h3>`/`<h4>` subheadings, a skip-to-content link, and `role`/`aria-label`/`aria-live` attributes on interactive widgets (the UK map, the festival tabs, the mock dialog).
- **Keyboard navigation** — every interactive element (navigation links, the mobile menu, the UK map's city markers, the festival programme tabs, the "My Festival Day" add/clear buttons, and the mock dialogs) is operable by keyboard, with a visible focus ring (`:focus-visible`) that switches colour to stay legible against each section's background.
- **Focus management** — the mock-action dialog traps Tab navigation within itself while open and returns focus to the button that opened it when closed.
- **Reduced motion** — every decorative animation (the swaying kite, the scroll-linked string marker, the festival lights' fade-in) is scoped inside `@media (prefers-reduced-motion: no-preference)` or removed by script when the user has requested reduced motion. Nothing — including the count-up statistics — depends on an animation actually playing to show its final, correct value.
- **Responsive layout** — the design is rebuilt, not just scaled, across breakpoints from small mobile phones up to large desktop monitors, including a dedicated mobile navigation pattern and a UK map/roster layout that stacks on narrower screens.

## Demo Limitations

This is a **frontend-only demonstration project**. Specifically:

- There is **no backend, server, database or API** — the entire site is static HTML, CSS and JavaScript.
- There are **no real ticket purchases, payments or transactions**. Every ticket, volunteer and stall-application action opens a dialog that explicitly states nothing is sent, stored, reserved or bought.
- **No real personal data is collected, stored or transmitted.** The "My Festival Day" planner exists only in the browser's page memory for the current session and is never saved or sent anywhere.
- **Social media links are placeholders** (`#`) and do not point to real accounts.
- **Rantau UK is a fictional organisation**, invented for this hackathon. Its name, history, committee members, figures, and Festival Rantau event do not correspond to any real organisation or real people.
- The UK map is a **stylised illustration**, not a real geographic map, and the festival venue ("Riverside Fields, London") is explicitly fictional.

## Hackathon Information

This project was built for **WEB '26**, a virtual hackathon run by **BPN UK & Eire**, in response to the **Rantau UK challenge brief**: build a single-page landing site for a fictional Malaysian diaspora network, covering five required sections (About, History, Vision & Mission, Committee, Flagship Event) from a shared `content.json` content pack supplied to every entrant.

Per the brief, submissions are evaluated against:

| Criterion | Weight |
|---|---|
| Visual Design | 25% |
| UX & Navigation | 20% |
| Functionality & Responsiveness | 20% |
| Brief & Content | 20% |
| Lighthouse | 15% |

## Author

**Chan Jie Lin**

Built for the WEB '26 Virtual Hackathon (BPN UK & Eire).
