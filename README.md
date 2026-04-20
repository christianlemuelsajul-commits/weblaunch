# WebLaunch

Modern multi-page marketing website for the `WebLaunch` brand, built with React, Vite, Tailwind CSS, and React Router.

## Live Site

- Production: `https://weblaunch-brand-site.vercel.app`

## Current Features

- Four pages: `Home`, `About`, `Projects`, `Contact`
- Mobile-first responsive layout
- Light and dark theme toggle with saved preference
- Real project portfolio links
- Direct Facebook contact buttons
- Inquiry form clearly marked as not live yet
- Optimized logo asset and custom favicon

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- ESLint
- Vercel

## Project Structure

```text
src/
  assets/
  components/
  layouts/
  pages/
  sections/
    about/
    home/
  content.js
public/
```

## Main Content Files

- `src/content.js`
  Shared navigation, contact links, pricing, services, and project content
- `src/layouts/SiteLayout.jsx`
  Theme state, shared background treatment, navbar, and footer shell
- `src/pages/ContactPage.jsx`
  Contact messaging, Facebook CTA, and inquiry form status notice
- `src/sections/home/HomeHero.jsx`
  Main homepage hero and primary CTAs

## Pricing

Current displayed pricing:

- `Basic`: `PHP 6,999`
- `Standard`: `PHP 13,999`
- `Premium`: `Custom pricing`

## Contact Flow

- Primary contact method is Facebook:
  `https://www.facebook.com/profile.php?id=61572151678417`
- Contact email:
  `hello@weblaunch.ph`
- The inquiry form is intentionally shown as unavailable until it is connected

## Commands

Install dependencies:

```bash
npm install
```

Start local development:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Deployment

This project is linked to Vercel and can be deployed with:

```bash
vercel build --prod --yes
vercel deploy --prebuilt --prod --yes
```

## Notes

- Generated folders like `.vercel/` and `dist/` are ignored by lint
- The optimized navbar/footer logo is `src/assets/images/WebLaunch-optimized.png`
- The browser icon is served from `public/favicon.png`
