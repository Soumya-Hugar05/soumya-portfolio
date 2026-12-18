# Soumya Hugar — Developer Portfolio

Personal portfolio for Soumya Hugar (Software Developer | Full Stack Developer | AI/ML Enthusiast), built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, shadcn/ui primitives and Lucide icons. Every page is statically generated and deploys to Vercel with no configuration.

## Features

- Hero, About, Skills (bento grid), Experience (expandable timeline), Projects, Research, Education, Achievements and certificates, Resume, Contact
- A detail page for every project at `/projects/<slug>`, generated from the content file
- NeuroInsight architecture diagram, built in code (no image needed)
- Dark and light themes that follow the system setting and remember the visitor's choice
- Certificate viewer dialog with image preview, PDF link and issuer verification link
- Resume preview, download and print
- Contact form with validation that opens the visitor's email app with the message pre-filled (it never pretends to send), plus copy-email
- SEO metadata, Open Graph and Twitter cards, a generated Open Graph image, JSON-LD, `sitemap.xml`, `robots.txt`, SVG favicon
- Keyboard accessible: skip link, visible focus rings, labelled controls, `prefers-reduced-motion` respected
- Self-hosted fonts (Schibsted Grotesk, JetBrains Mono), so builds work without access to Google Fonts

## Requirements

- Node.js 18.18 or newer (20 or 22 recommended)
- npm 9 or newer

## Installation and local development

```bash
npm install
npm run dev          # http://localhost:3000 with hot reload
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint (Next.js core-web-vitals and TypeScript rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run build` | Production build |
| `npm start` | Serve the production build on port 3000 |
| `npm run check` | Lint, typecheck and build in one go |

## Project structure

```
soumya-portfolio/
├── public/
│   ├── certificates/        Certificate PDFs and .webp previews
│   ├── images/              Profile photo and project screenshots
│   │   └── projects/
│   └── resume/              Resume PDF and its preview image
├── src/
│   ├── app/
│   │   ├── layout.tsx       Root layout, SEO metadata, theme provider
│   │   ├── page.tsx         Home page (assembles the sections)
│   │   ├── projects/[slug]/ Project detail pages
│   │   ├── opengraph-image.tsx  Generated social preview image
│   │   ├── sitemap.ts, robots.ts, icon.svg, not-found.tsx
│   │   └── globals.css      Design tokens (colours, fonts) and print styles
│   ├── components/
│   │   ├── sections/        One file per home page section
│   │   ├── ui/              shadcn/ui-style primitives (button, dialog, input)
│   │   └── ...              Header, footer, cards, diagram, certificate viewer
│   ├── content/
│   │   ├── portfolio.ts     ALL site content lives here
│   │   └── types.ts         Content types
│   └── lib/utils.ts
└── components.json          shadcn/ui config (lets you add components with the shadcn CLI)
```

## Updating content

All text, links and lists are in **`src/content/portfolio.ts`**. You never need to touch components to change content.

Conventions:

- An empty string `""` or empty array `[]` means "not provided yet". The site then shows a clearly labelled placeholder (for example *Dates to be added*) or hides the element. Buttons for GitHub or live demos only appear when a URL is filled in, so there are no broken links.
- Search the file for `TODO` to find everything still waiting for a value.

### Add a project

Copy any object in the `projects` array, give it a unique `slug`, and fill in the fields. A card appears in the Projects section and a page is created at `/projects/<slug>`. Set `featured: true` to show it as a large card. Put work that is planned but not built in `futureEnhancements`; it is shown separately under "Planned enhancements". Only put verified, measurable outcomes in `results`.

### Add experience, an achievement or a certificate

Add an object to `experience`, `achievements` or `certifications`. For a certificate, place the PDF in `public/certificates/` and set `certificate: "/certificates/<file>.pdf"`. Optionally add a preview image for faster viewing (see below).

### Publication status

Set `status` in `publications` (for example `"Accepted"`, `"Presented"` or `"Published"`) only once it is confirmed. Add `authors`, `date`, `doiUrl` and `pdfUrl` when available.

## Replacing images and the resume

| Asset | Where to put it | Then set |
| --- | --- | --- |
| Profile photo (portrait, about 800×1000) | `public/images/profile.jpg` | `profile.photo = "/images/profile.jpg"` |
| Project screenshots (16:10 works best) | `public/images/projects/<slug>-<name>.png` | the matching `screenshots[].src` |
| Resume PDF | replace `public/resume/soumya-hugar-resume.pdf` | nothing, if you keep the filename |
| Resume preview image | replace `public/resume/resume-preview.webp` | nothing |
| Certificate | `public/certificates/<name>.pdf` | `certificate` (and optionally `preview`) |

To regenerate a preview image from a PDF (needs poppler and ImageMagick or similar):

```bash
pdftoppm -r 130 -png -singlefile public/resume/soumya-hugar-resume.pdf /tmp/resume
magick /tmp/resume.png -resize 1100x1600 -quality 85 public/resume/resume-preview.webp
```

Images go through `next/image`, so they are resized and served in modern formats automatically.

To change colours or fonts, edit the CSS variables at the top of `src/app/globals.css`.

## GitHub setup

```bash
cd soumya-portfolio
git init                       # skip if .git already exists
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Soumya-Hugar05/soumya-portfolio.git
git push -u origin main
```

Create the empty `soumya-portfolio` repository on GitHub first (without a README, so the first push doesn't conflict).

## Deploying to Vercel

1. Push the project to GitHub (above).
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import the repository. Vercel detects Next.js; keep the default build settings.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final URL, for example `https://soumya-hugar.vercel.app` (see `.env.example`). This is used for canonical links, Open Graph previews and the sitemap.
4. Click **Deploy**. Every later push to `main` redeploys automatically.
5. Optional: add a custom domain under Project → Settings → Domains, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

After deploying, check the link preview with LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/).

## Notes

- No API keys or secrets are used. The contact form works by opening the visitor's email app, so there is nothing to configure or leak.
- The NeuroClarity and Andromeda Ignite pages are internship case studies. They describe individual contributions only and contain no source code, patient data, internal URLs or confidential information.
