# Jerick Jabol — Spirit Blossom inspired portfolio

A personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. 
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



## Update your resume

Replace `public/resume/jerick-jabol-resume.pdf` with the revised PDF, keeping the same filename. The About section provides an embedded viewer, a new-tab option, and a download link. The phone number is included in the resume PDF only, not the public contact section.

## Add certificates

Place the original PDF and a preview image in `public/certifications/`, then add another card in `src/components/Certifications.tsx`.
