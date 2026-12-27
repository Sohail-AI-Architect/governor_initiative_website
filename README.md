# Governor Sindh Initiative Website

[![CI](https://github.com/Sohail-AI-Architect/governor_initiative_website/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/governor_initiative_website/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive Next.js website for the **Governor Sindh Initiative** tuition-free IT education program. The project presents the program mission, course tracks, application flow, result lookup, and contact/social information in a clean public-facing experience.

> **Phase-2 note:** This upgrade preserves the original/real UI design and content intent while improving code quality, SEO, accessibility, documentation, and CI reliability.

## Try the demo

Compare the navigation and course layout on a small screen. The deployment notes explain how the project works under a GitHub Pages subpath.

[Open the demo](https://sohail-ai-architect.github.io/governor_initiative_website/) · [Inspect CI runs](https://github.com/Sohail-AI-Architect/governor_initiative_website/actions)

## What It Solves

- **Public program presence:** clearly communicates the Governor Sindh Initiative mission and available technology tracks.
- **Course discovery:** showcases Core and Advanced courses with visual course cards.
- **Application access:** provides a structured registration form UI for prospective students.
- **Result lookup:** includes a registration/CNIC-based result lookup UI.
- **Trust & maintainability:** adds SEO metadata, cleaner code, CI checks, and project documentation for client-grade handoff.

## Screenshots

| Desktop (Home) | Mobile (Home) |
|---|---|
| ![Desktop home](docs/screenshots/home-desktop.png) | ![Mobile home](docs/screenshots/home-mobile.png) |

| Apply Page | Result Page |
|---|---|
| ![Apply page](docs/screenshots/apply-desktop.png) | ![Result page](docs/screenshots/result-desktop.png) |

## Architecture

```mermaid
flowchart LR
    U[Visitor] --> N[Next.js App Router]
    N --> H[Home Page]
    N --> A[Apply Page]
    N --> J[Jobs Page]
    N --> R[Result Page]

    H --> NAV[Navbar]
    H --> HERO[Hero + Program Copy]
    H --> SLIDER[Event Image Slider]
    H --> COURSES[Core/Advanced Course Cards]
    A --> FORM1[Registration Form UI]
    R --> FORM2[Result Lookup Form UI]

    N --> SEO[Metadata / OG Image / Robots / Sitemap]
    N --> FOOTER[Footer + Social Links]
    CI[GitHub Actions CI] --> L[Lint]
    CI --> T[Typecheck]
    CI --> B[Build]
```

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router)
- **Language:** TypeScript
- **UI:** React 19 + Tailwind CSS
- **Components/Icons:** Radix UI primitives (available), Lucide/React Icons
- **Slider:** React Slick + slick-carousel
- **Quality:** ESLint (`next/core-web-vitals` + TypeScript), TypeScript `tsc --noEmit`, Next build
- **CI:** GitHub Actions (`.github/workflows/ci.yml`)

## Project Structure

```text
src/app/
  components/        # Navbar, hero sections, cards, slider, footer
  apply/             # Registration form page
  jobs/              # Jobs/internships page
  result/            # Result lookup page
  layout.tsx         # Root layout + SEO metadata
  page.tsx           # Homepage composition
  robots.ts          # Robots policy
  sitemap.ts         # Sitemap
  opengraph-image.tsx# Dynamic OG image
public/images/       # Program/course images and branding assets
docs/screenshots/    # README verification screenshots
```

<details>
<summary>Blank configuration checklist</summary>

Copy only the settings you need into local environment files. Keep credentials outside Git.

| Template | Variable | Local value |
| --- | --- | --- |
| [.env.example](.env.example) | `NEXT_PUBLIC_SITE_URL` | |

</details>

## Local Setup

```bash
# 1) Install dependencies
npm ci

# 2) Run development server
npm run dev
```

Open http://localhost:3000.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Environment Variables

No secrets are required for this static/public UI project.

See [`.env.example`](./.env.example) for optional public configuration:

- `NEXT_PUBLIC_SITE_URL` - canonical/OG base URL (defaults to `http://localhost:3000`)

## Security & Hygiene Notes

- No secrets/tokens are committed.
- Unused template/junk assets and dead files were removed.
- Form pages are demo-safe (no fake external submission endpoint).
- External links use safe `rel="noopener noreferrer"` where applicable.

## Known Limitations

- Apply/Result forms are UI/demo flows (no backend submission or real lookup integration).
- "Get Admit Card" and social destinations are external links and depend on third-party availability.
- Course dropdown links point to the official Governor Sindh Initiative website.

## License

MIT - see [LICENSE](./LICENSE).
