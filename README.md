<a id="top"></a>

<h1 align="center">🎮 Chris — Pixel Portfolio</h1>

<p align="center">A retro, pixel-styled personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.</p>

<p align="center">
  <a href="#table-of-contents">📑 Contents</a> ·
  <a href="#features">✨ Features</a> ·
  <a href="#roadmap">🗺️ Roadmap</a>
</p>

<a id="table-of-contents"></a>

<h2 align="center">📑 Table of Contents</h2>

- [🧩 Overview](#overview)
- [🚀 Quickstart](#quickstart)
- [🎨 Styling](#styling)
- [✨ Features](#features)
- [🗂️ Project Index](#project-index)
- [🗺️ Roadmap](#roadmap)

<a id="overview"></a>

<h2 align="center">🧩 Overview</h2>

This is a single-page portfolio: the hero, about, projects, skills, and contact sections all live on the home page. The `/about`, `/projects`, `/skills`, and `/contact` routes redirect to their matching `#hash` anchors, so navigation stays fast and shareable.

Content is kept in `src/data/*.tsx` and typed in `src/types/*.ts`. The components read those values, so adding a project or skill does not require touching layout code.

<a id="quickstart"></a>

<h2 align="center">🚀 Quickstart</h2>

Prerequisites: **Node.js 20.9+** and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. To verify a change locally:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run start` serves the production build after `npm run build`.

<a id="styling"></a>

<h2 align="center">🎨 Styling</h2>

- **Header alignment:** centered (this document uses centered HTML headings).
- **Table of Contents style:** bulleted links.
- **Emoji:** enabled throughout.
- **Font:** Cozette, loaded from `public/fonts/CozetteVector.ttf` via `localFont` in `src/app/layout.tsx`.
- **Palette:** black page background, white text, `#1a1a1a` card surfaces, `#00ff99` accent, and `#ff79c6` selection highlight.
- **Effects:** `image-rendering: pixelated`, smooth scrolling, and `section[id] { scroll-margin-top: 5rem; }` so the sticky navbar never covers a section title.

<a id="features"></a>

<h2 align="center">✨ Features</h2>

- 🎯 Hash-based navigation with real URL updates and a sticky responsive navbar.
- 📱 Mobile menu that closes when a link is chosen.
- 🧱 Pixel-styled cards with hard shadows and green tag chips.
- 🗃️ Typed sample content for projects, skills, and social links.
- ✉️ Contact form that validates inputs and opens a prefilled email via `mailto:`.
- ✅ Last local check: lint, TypeScript, and build pass; Lighthouse scored 1 for accessibility, SEO, and best practices.

<a id="project-index"></a>

<h2 align="center">🗂️ Project Index</h2>

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Assembles the single-page sections. |
| `src/app/layout.tsx` | Root layout, Cozette font, metadata, and navbar. |
| `src/app/globals.css` | Tailwind imports, pixel styling, smooth scroll, and section offset. |
| `src/app/about/page.tsx`, `src/app/projects/page.tsx`, `src/app/skills/page.tsx`, `src/app/contact/page.tsx` | Route redirects to the matching `#hash` anchor. |
| `src/components/layout/navbar.tsx` | Desktop and mobile hash navigation. |
| `src/components/sections/*.tsx` | Section wrappers and titles. |
| `src/components/ui/button.tsx`, `sectionTitle.tsx`, `retroGrid.tsx` | Implemented shared UI pieces. |
| `src/components/projects/*`, `src/components/skills/*`, `src/components/contact/*` | Cards, grids, social links, and the contact form. |
| `src/data/projects.tsx`, `skills.tsx`, `social.tsx` | Editable sample content. |
| `src/types/project.ts`, `skill.ts` | Content type definitions. |
| `public/fonts/CozetteVector.ttf` | Pixel font asset. |
| `src/components/about/*`, `src/components/home/*`, `src/components/layout/footer.tsx`, `src/components/ui/card.tsx`, `src/components/ui/pixelBox.tsx`, `src/hooks/*`, `src/lib/*`, `src/styles/*` | Empty stubs reserved for future work. |

<a id="roadmap"></a>

<h2 align="center">🗺️ Roadmap</h2>

- [x] Fix the metadata description and make hash navigation update the URL.
- [x] Fill the Projects, Skills, and Contact sections with typed sample content.
- [ ] Replace the sample projects, skills, email, and social links in `src/data/*.tsx` with real details.
- [ ] Build the About bio/timeline and footer from the existing stubs.
- [ ] Replace the `mailto:` form with a backend or form service.
- [ ] Wire or remove the remaining empty stubs under `src/components/home`, `src/components/about`, `src/hooks`, `src/lib`, and `src/styles`.
- [ ] Deploy and add the live URL here.
