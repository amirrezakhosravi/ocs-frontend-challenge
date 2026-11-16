# OCS Frontend Challenge

A Figma-faithful, responsive RTL landing page for Osuli Customs Services. The implementation targets the `1512px` desktop design first, while preserving usable tablet and mobile layouts.

[Figma reference](https://www.figma.com/design/O3rPSVuod14BcekpX0zU8Z/Test-Exam--Copy-)

## Stack

- Next.js 16 App Router and React 19
- TypeScript in strict mode
- Tailwind CSS 4 with project-specific CSS for exact Figma geometry
- `next/font` with local Peyda WOFF2 files
- `next/image` with Sharp, responsive sizing, AVIF/WebP output and lazy loading

## Run locally

Node.js 22+ and npm are recommended.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
app/                    Next.js entry points, global styles and local fonts
src/components/home/    Home-page sections and interactions
src/components/layout/  Header and footer
src/components/ui/      Shared presentational components
src/i18n/fa/            Persian content dictionaries
public/assets/          Figma exports and image assets
```

## Engineering decisions

- **Design fidelity:** dimensions, spacing, typography, gradients and exported assets are grounded in the Figma source rather than approximated with generic components.
- **Stable content mapping:** localized records use stable IDs; images and layout configuration are mapped with typed `Record<ID, Config>` objects instead of parallel array indexes.
- **Localization-ready:** visible copy, metadata, alt text and accessible labels live outside components. A second locale can implement the exported `Messages` shape.
- **RTL and accessibility:** the document is natively RTL, semantic landmarks are used, Hero tabs support keyboard navigation, focus states are visible and animation respects `prefers-reduced-motion`.
- **Asset performance:** only the four Peyda weights currently used are registered at runtime. Raster images are delivered at responsive widths in AVIF/WebP, while exact SVG artwork is served directly.

## Current scope

This challenge implements the supplied landing-page experience. Exchange rates, vehicle data, article content and contact actions are static presentation data; production API integration and form submission are intentionally outside this repository's current scope.
