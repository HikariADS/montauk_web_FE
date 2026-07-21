# Montauk Coffee & Vinyl

A production-oriented Next.js frontend for Montauk: a quiet, cinematic listening cafe and cocktail bar in Hanoi.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. When `NEXT_PUBLIC_API_URL` is empty, the application automatically uses typed mock content.

## Commands

```bash
npm run dev
npm run typecheck
npm run build
npm run start
```

## Architecture

- `src/app` — App Router pages, metadata, loading/error states, sitemap and robots
- `src/features` — domain UI and interactive components for home, drinks, gallery, reservations, and space
- `src/shared` — reusable layout, motion, providers, typed mock content and primitives
- `src/services` — backend boundary and endpoint-specific services
- `src/config` — environment, site details, and navigation routes

Pages remain Server Components unless they need browser interaction. Menu filtering, gallery lightbox, reservations, navigation, smooth scrolling and the space preview are isolated Client Components.

## API integration

The service layer is prepared for:

- `GET /api/v1/drinks`
- `GET /api/v1/drinks/featured`
- `GET /api/v1/gallery`
- `GET /api/v1/events`
- `GET /api/v1/vinyl`
- `POST /api/v1/reservations`

Set `NEXT_PUBLIC_API_URL` to enable live requests. Keep backend response mapping inside the service layer so feature components continue to consume stable frontend types.

## Space / 3D tour

The Space route contains a dynamically imported, mobile-safe experience boundary and visual fallback. When the optimized GLB model is ready, replace `SpaceExperience` internally with a dynamically loaded React Three Fiber canvas. This keeps Three.js out of the homepage and the initial app bundle.

## Content and production notes

- Replace the current visual placeholders and `/public/images/hero.jpg` with licensed AVIF/WebP photography using `next/image` when final assets arrive.
- Update the address, telephone, social links and canonical URL in `src/config/site.ts`.
- The site supports reduced motion, keyboard-accessible dialogs, escape-to-close, responsive layouts and visible focus states.

## Production deployment

The frontend has its own production image and deployment lifecycle. Public Next.js variables are embedded during image build, so rebuild whenever `NEXT_PUBLIC_API_URL` or `NEXT_PUBLIC_SITE_URL` changes.

```bash
NEXT_PUBLIC_API_URL=https://api.montauk.vn docker compose -f compose.deploy.yml up -d --build
```

The container runs as a non-root user on port `3000`. Terminate TLS and configure the public hostname at the reverse proxy or hosting platform. Frontend and backend remain independently built, versioned, and deployed.
