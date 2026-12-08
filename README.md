# amolpratap.com

Personal portfolio and technical showcase for **Amol Pratap**, built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

Live site: [amolpratap.com](https://amolpratap.com)

## Overview

- **Flagship Product Showcase**: Case study for [AlphaResult](https://alpharesult.in) covering its Next.js web platform, React Native Android app, FastAPI backend, and PyMuPDF document pipeline.
- **Projects & Systems**: Showcases active development ([digitalattendance.online](https://www.digitalattendance.online)), live demos, planned 3D architecture, and open-source repositories.
- **Interactive Skills & Credentials**: Filterable technical stack, engineering experience, academic track, and competition achievements.
- **Printable CV**: Dedicated `/resume` route formatted with `@media print` for clean PDF export.
- **SEO & Metadata**: Dynamic Open Graph image, app icons, `sitemap.xml`, and `robots.txt`.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```text
src/
├── app/
│   ├── page.tsx              # Main portfolio route
│   ├── resume/page.tsx       # Printable technical CV
│   ├── layout.tsx            # Metadata, fonts, JSON-LD
│   ├── opengraph-image.tsx   # Dynamic OG card
│   ├── sitemap.ts            # Sitemap generator
│   └── robots.ts             # Robots policy
├── components/               # Section & UI components
└── data/
    └── portfolio.ts          # Portfolio content & configuration
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Optional Environment Variables

See `.env.example` for optional public contact and resume link overrides.

```bash
npm run lint
npm run build
```

## Author

- **Website**: [amolpratap.com](https://amolpratap.com)
- **GitHub**: [@amolapratap](https://github.com/amolapratap)
- **LinkedIn**: [linkedin.com/in/amolpratap](https://www.linkedin.com/in/amolpratap)
- **Email**: [amol.amolpratap@gmail.com](mailto:amol.amolpratap@gmail.com)
