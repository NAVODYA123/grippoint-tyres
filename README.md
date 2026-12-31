# GripPoint Tyres

A fictional tyre-shop concept built with Next.js, TypeScript and Tailwind CSS. It is mobile-first, includes an interactive SVG tyre-size finder, and is configured for static export.

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

Run `npm run build`; the static site is generated in `out/`. Connect the repository to Vercel and use the detected Next.js build settings. The site is configured for Vercel deployment, not Netlify.

## Before launch

The contact form sends to the Formspree endpoint `https://formspree.io/f/mzegwvoo` and keeps `name`, `email`, and `message` field names. Replace the placeholder phone number, email address, and opening hours before launch.
