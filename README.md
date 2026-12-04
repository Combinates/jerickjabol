# Jerick Jabol — Spirit Blossom Portfolio

A personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. This update preserves the existing Spirit Blossom background scene, decorative illustrations, falling petals, and theme styling. The desktop navigation is a compact fixed liquid-glass dock on the right; mobile uses a six-item bottom dock.

## Run locally

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build`.

## Where to edit content

- `src/data/site.ts` — name, Home introduction, tagline, About Me, education facts, public email/GitHub, and navigation labels.
- `src/data/skills.ts` — skill categories and technologies. Keep this list accurate to your actual experience.
- `src/data/projects.ts` — project descriptions, technologies, screenshots, and optional repository/demo links.
- `src/components/Navigation.tsx` — right-side liquid-glass navigation, petal active marker, and responsive behavior.
- `src/components/Certifications.tsx` — certificate details and additional credential cards.
- `src/components/ResumeViewer.tsx` — resume viewer actions.
- `src/app/globals.css` — theme colors, falling petals, background styling, and glass effects.

## Replace your profile photo

Replace `public/images/jerick-jabol.webp` with your updated portrait (keep the same filename), or change `avatar` in `src/data/site.ts` to the new path.

## Add project screenshots

Put screenshots in `public/images/projects/`, then add their paths to the matching project's `images` array in `src/data/projects.ts`. The first image in `images` is shown in the project detail gallery; `image` is used as the card cover.

## Update your resume

Replace `public/resume/jerick-jabol-resume.pdf` with the revised PDF, keeping the same filename. The About section provides an embedded viewer, a new-tab option, and a download link. The phone number is included in the resume PDF only, not the public contact section.

## Add certificates

Place the original PDF and a preview image in `public/certifications/`, then add another card in `src/components/Certifications.tsx`.
