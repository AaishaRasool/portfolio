# Aaisha Ayaz — Personal Portfolio

A light-and-dark, editorial personal website for **Aaisha Ayaz**, Computer
Science and Engineering graduate and early-career software developer. Built with
React, TypeScript and Vite — component-based, accessible and fully responsive.

Dark is the default. Light applies when dark mode is off, taken from the
visitor's system preference — and the nav has a **theme toggle button** that
overrides the system choice and remembers it for next visit.

## Quick start

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally
```

## What's inside

```
src/
├── components/        Reusable UI: Nav (with theme toggle), Footer,
│   │                  SectionHeading, ProjectCard, Reveal, ScrollLink, Icons
│   └── projects/      Detail-page sections: ProjectHeader, ProjectOverview,
│                      ProjectFeatures, HowItWorks, TechnologyList,
│                      ProjectGallery, ContributionSection, ProjectLinks
├── data/              All site content — edit these, not the components
│   ├── site.ts        Name, headline, availability, email, phone, social links, CV
│   ├── projects.ts    The four projects: copy, features, screenshots, repo links
│   ├── experience.ts  Work history
│   └── skills.ts      Grouped skill display
├── sections/          Hero, Work, About, Experience, Skills, Contact
├── pages/             Home, ProjectDetail, NotFound
├── lib/               Scroll helpers, page-meta hook
└── styles/            Design tokens → base → components → sections → project
```

Routing uses `HashRouter`, so the built site works on **any** static host
(GitHub Pages, Netlify, Vercel, S3…) with no server rewrite rules, and every
project has its own shareable URL (`#/projects/job-tracker`).

## How theming works

`src/styles/tokens.css` defines the dark palette on `:root` and the light
palette on `:root[data-theme='light']`. A small inline script in `index.html`
sets `data-theme` **before first paint** (no flash), choosing the saved
preference or falling back to `prefers-color-scheme`. The toggle in
`src/components/Nav.tsx` flips it, saves it to `localStorage`, and updates the
`theme-color` meta so the browser chrome matches.

## Current contact details

Set in **`src/data/site.ts`** — all real, no placeholders:

| What | Value |
| --- | --- |
| Email | `aaishaayaz04@gmail.com` |
| Phone | `+971 56 784 8745` (shown as a channel alongside email) |
| LinkedIn | `linkedin.com/in/aaisha-ayaz-r-191534383` |
| GitHub | `github.com/AaishaRasool` |
| Availability | Available for opportunities in the UAE |
| Location | Open to opportunities across the UAE — **set your actual location in `site.ts`** |

**CV:** replace `public/Aaisha-Ayaz-CV.pdf` (currently a placeholder file) with
the real CV, keeping the same file name. Every *Download CV* button points at
it — easiest to do right after hosting.

## Project detail pages

Every project page is built from one shared structure — data in
`src/data/projects.ts`, components in `src/components/projects/`
(ProjectHeader, ProjectOverview, ProjectFeatures, HowItWorks,
TechnologyList, ProjectGallery, ContributionSection, ProjectLinks). Each
page shows: header (name, category, description, technology badges) →
Overview → Key features → How it works → Screenshots → My contribution,
with a sticky aside holding the technology list and the repository link.

**Repository links** are live for all four projects — including SocialPulse,
which is now public. Feature lists and "How it works" steps were checked
against each repository's README. Two projects (Job Listings Tracker and
AI Document Intelligence Assistant) are deployed on Render and show a
second "Live site" row in the same Links card — same styling, no extra
buttons.

> **Note on project 4:** its README states that retrieval uses **TF-IDF and
> cosine similarity — not neural embeddings or an external vector database**
> (no ChromaDB). The page follows the README, not the older
> embeddings/ChromaDB wording.

## Screenshots

All 11 captures are in place in `public/screenshots/` and wired up in
`src/data/projects.ts`:

| Project | Files |
| --- | --- |
| AI Document Intelligence Assistant | `ai-pdf-assistant-1.png`, `ai-pdf-assistant-2.png` |
| Job Listings Tracker | `job-tracker-1.png` … `job-tracker-3.png` |
| SocialPulse | `socialpulse-1.png` … `socialpulse-3.png` |
| Setup File Generator | `setup-file-generator-1.png` … `setup-file-generator-3.png` |

The AI assistant uses **two** captures — its question-and-answer screenshot
also shows an example generated answer, so no third image is needed.
Gallery frames keep the 16:10 shape and use `object-fit: contain`, so wide
captures are shown in full (letterboxed) rather than cropped; clicking an
image opens the lightbox at its natural ratio.

To swap or add a capture later: replace the file in `public/screenshots/`
under the same name — or add an entry to that project's `screenshots`
array in `src/data/projects.ts` (`src`, `alt`, `caption`). Anything left
with `src: ''` renders as a labelled placeholder.

Never commit screenshots containing API keys, cookies or other credentials —
including the SocialPulse Amazon integration views.

## Content that still needs your confirmation

- **Your actual location** — `location` / `locationLine` in `src/data/site.ts`
  currently read *"Open to opportunities across the UAE"* (neutral, doesn't
  claim you're physically there). Replace with your real city when ready.
- **Jaaji internship dates** — `src/data/experience.ts` shows *"Remote
  internship"* + *"Approx. 3 months"* with a TODO; swap in the real date
  range when you have it.
- **Contribution wording** for Setup File Generator and SocialPulse — edit
  `contribution` in `src/data/projects.ts` if the phrasing doesn't match
  what you actually did.
- **SocialPulse emotion analysis** — the repo README documents *sentiment*
  (positive/negative/neutral); your brief describes sentiment **and emotion**
  analysis. The summary and screenshot caption follow your brief — confirm
  emotion analysis is present in the code before publishing.
- **Project 4 technology wording** — follows the repo README (TF-IDF, no
  ChromaDB/embeddings). See the note above.

## Design system

Defined once in `src/styles/tokens.css`:

- **Palette** — dark: blue-black ink (`#0a0e17`), crisp bone text, electric blue
  accent (`#4c93ff` / `#3d8bff`); light: paper ground (`#f6f7f9`), ink text,
  deeper blue (`#1f66e0`) for AA contrast. Accent used sparingly.
- **Type** — Cormorant Garamond for display headings (with one italic accent
  word per heading), Inter for body text. Fluid `--step-*` scale.
- **Motion** — gentle staggered fade-ins via IntersectionObserver, honouring
  `prefers-reduced-motion` throughout.
- **Layout** — 1160px container, generous section rhythm, hairline separators.

Accessibility: semantic landmarks, skip link, focus-visible outlines, labelled
form controls, `aria-expanded` menu, theme toggle with descriptive labels,
live-region status messages, and full keyboard support.

## Build output

`npm run build` produces a self-contained `dist/` folder — deploy it as-is.
