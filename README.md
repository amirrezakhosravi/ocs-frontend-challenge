# OCS Frontend Challenge

**A Figma-to-code implementation of the Osuli Customs Services landing page, built with direct design inspection through a Figma MCP server.**

The MCP-assisted workflow made detailed design information available during implementation: instead of estimating the layout from a screenshot, I could inspect Figma frames and nodes, read their properties, and use those findings to guide component geometry and visual corrections.

[Live demo](https://ocs-frontend-challenge.vercel.app) · [Figma design](https://www.figma.com/design/O3rPSVuod14BcekpX0zU8Z/Test-Exam?m=auto&t=PSRwyIK9YYM9nQNz-6)

## Figma MCP in the workflow

The Figma MCP server connected design inspection to implementation. For selected frames and components, it provided access to design details such as:

- Frame and element dimensions, positions, spacing, and Auto Layout settings
- Typography, colors, fills, gradients, corner radii, and effects
- Component structure and references to image assets

I used this node-level information to implement the page in React and CSS, then compare the browser result with the design and refine the largest visible differences. This kept decisions grounded in the source design and reduced guesswork around spacing, sizing, and styling. The MCP server supported the design-to-code workflow; component implementation, responsive behavior, interactions, and final code remained part of the frontend work.

## Project highlights

- Persian, right-to-left landing page with responsive desktop, tablet, and mobile layouts
- Figma-informed sections: navigation, story rail, Hero slider, services, rates, articles, consultation, and footer
- Interactive Hero tabs and looping carousels for rates and articles
- Persian content stored in locale dictionaries, ready for additional locales
- Local Peyda fonts, accessible controls, and reduced-motion support
- Shared color tokens with a script to check for raw color values
- Responsive image optimization through Next.js Image and Sharp

## Tech stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS 4 and project CSS
- `next/font` with local Peyda WOFF2 files
- `next/image` and Sharp

## Run locally

Use Node.js 22 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project checks

```bash
npm run lint
npm run typecheck
npm run tokens:check
npm run build
```

## Deploy

The project is deployed on Vercel and does not require environment variables. The GitHub repository is connected to Vercel for deployments from `main`.

## Structure

```text
app/                    Next.js entry points, global styles, and local fonts
src/components/home/    Home page sections and interactions
src/components/layout/  Header and footer
src/components/ui/      Shared UI components
src/i18n/fa/            Persian content dictionaries
public/assets/          Image and vector assets
scripts/                Project maintenance scripts
```

## Engineering notes

- Content records use stable IDs and typed maps instead of relying on parallel array indexes.
- Visible copy, metadata, alt text, and accessible labels are kept outside UI components.
- The document uses native RTL direction, semantic landmarks, keyboard-accessible Hero tabs, visible focus styles, and `prefers-reduced-motion` support.
- Only the font weights used by the interface are registered at runtime; raster images use responsive delivery formats.

## Scope

This repository implements the supplied landing-page experience. Rates, vehicle details, and article content are presentation data; production API integration and form submission are outside the current scope.
