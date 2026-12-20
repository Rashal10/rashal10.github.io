# Rashal Jeet Singh — Portfolio

Personal site built with Next.js, React and TypeScript, exported as static files.

## Run locally

```sh
npm ci
npm run dev
```

Then open http://localhost:3000.

## Build

```sh
npm run typecheck
npm run build
npm start
```

The static site is written to `out/`. Set `NEXT_PUBLIC_SITE_URL` to the live origin before building so share links resolve correctly.

## Where things live

- `src/data/profile.ts` — profile, projects, experience, education, skills and links
- `src/data/stories.ts` — the case studies served at `/projects/<slug>/`
- `src/app/globals.css` — base typography and colour themes
- `src/app/portfolio.css` — portrait, archive, reading layouts and mobile menu
- `public/media` — portrait, project illustrations, hover videos and fonts (licenses included)
- `public/resume.pdf` — CV
