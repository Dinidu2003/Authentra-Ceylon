# Authentra Ceylon

Authentra Ceylon is a multilingual travel website for discovering tailor-made tours and experiences in Sri Lanka. Visitors can explore destinations and journeys, learn about the company, and plan or enquire about a trip.

## Features

- Responsive pages for the home page, about, experiences, journeys, trip planning, and contact.
- Journey detail pages with URL-based routes.
- English, French, German, and Italian translations, with language-aware routes.
- Page metadata and search-engine-friendly site files.
- Animated page transitions and smooth scrolling.

## Tech stack

- React
- Vite
- React Router
- i18next and react-i18next
- Framer Motion
- TypeScript compiler for project type-checking

## Requirements

- Node.js and npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Type-check the project and create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

To build and preview the production version:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/            Static images, icons, PDFs, robots.txt, and sitemap
src/
  assets/          Application assets
  components/      Shared UI components
  data/            Site and journey data
  locales/         English, French, German, and Italian translations
  pages/           Route-level pages
  App.jsx          Application routes and language-aware rendering
  i18n.js          Translation configuration
```

## Languages and routes

The site supports `en`, `fr`, `de`, and `it`. English is the fallback language. Language-prefixed routes are available, for example `/fr/experiences` and `/de/journey`.

## Deployment

Build the site with `npm run build` and publish the generated `dist/` directory to a static web host. Because the site uses client-side routes, configure the host to serve `index.html` for application routes so direct visits and page refreshes work correctly.

## Search engine files

The static SEO-related files are in `public/`, including `robots.txt` and `sitemap.xml`. Update the sitemap and canonical/site metadata when changing the production domain or adding public routes.
