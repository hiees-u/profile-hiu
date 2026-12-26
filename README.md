# Nguyen Minh Hieu — Portfolio

A responsive, statically generated Nuxt 3 portfolio. It uses Vue 3, TypeScript, Tailwind CSS, and no backend.

## Visual system

- **Art direction:** Swiss editorial typography with an architectural 12-column desktop grid; no centered SaaS-style card stack.
- **Color:** warm paper `#F4F3EE`, near-black `#171817`, acid-lime `#C8F169`, muted grey `#777971`, and neutral rule `#D8D8CF`. Dark mode inverts paper/ink while retaining lime.
- **Type:** Inter throughout; oversized, tightly tracked name and project titles; small uppercase monospace labels for dates, indexes, and metadata.
- **Spacing:** an 8px rhythm, with 8/16/24/32px local steps and 64/96/128px section intervals.
- **Grid:** 12 columns at desktop, 4 columns on mobile, fluid gutters, and a 1440px maximum reading canvas.
- **Composition:** editorial hero with a right metadata rail; profile and grouped skills on distinct rhythms; frontend and backend experience entries with factual metrics; Smart Check as the dominant work feature; varied secondary project spans; high-contrast contact close.
- **Responsive behavior:** metadata rail reflows beneath the hero, editorial columns collapse into a readable single column, and project feature and gallery controls remain touch-friendly.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Nuxt. Other useful commands:

```bash
npm run build
npm run generate
npm run preview
npm run lint
npm run format:check
```

The static site is generated in `.output/public`.

## Deploy

### Vercel

Import the repository into Vercel. It detects Nuxt automatically; use `npm run generate` as the build command and `.output/public` as the output directory for static hosting.

### GitHub Pages

For a repository site hosted at `https://<user>.github.io/<repository>/`, generate with the repository path as the Nuxt base URL:

```powershell
$env:NUXT_APP_BASE_URL = '/<repository>/'
npm run generate
```

Publish the contents of `.output/public` as the Pages artifact. For a user/organization site or custom domain at the domain root, use `/` (the default base URL).

## Edit portfolio content

- `data/projects.ts`: project details, multi-category assignments, links, tags, media paths, alt text, and captions.
- `data/skills.ts`: frontend, state/API, backend, testing/tool, and AI-assisted skill groups.
- `data/experience.ts`: separate frontend and backend periods and their attributed achievements.
- `components/AboutSection.vue`: about copy, education, and language.
- `components/HeroSection.vue`: hero copy and the Full-stack/Backend CV download menu.
- `nuxt.config.ts`: site title, contact email, fonts, and static base URL.

The profile title is Full-stack Developer, with frontend and backend experience presented across Vue/React and Node/NestJS/Hapi.js. The English level is listed as TOEIC 700 with basic-to-working communication. WECONS is identified as freelance work and the HDWEBSOFT website as a company project. Exact HDWEBSOFT website technologies were not provided, so its project does not claim an unsupported technology stack.

Set a project's optional `previewUrl` in `data/projects.ts` to show an embedded website in its project cover. ManuOpz, Messio, and HDWEBSOFT use iframe previews; the cover falls back to the project's first image if the frame errors or does not load in time. Add `01.webp` under ManuOpz and Messio for those fallback covers. A website may block embedding with `X-Frame-Options` or CSP; WECONS currently sends `X-Frame-Options: SAMEORIGIN`, so its supplied screenshots remain the cover unless that site's frame policy is changed.

## Project media

Each project folder has placeholder entries in `data/projects.ts`. Add these files under `public/projects/<slug>/`; image paths, alt text, captions, and video poster paths can be edited in that project's `media` array:

| Folder                           | Add                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| `public/projects/smart-check/`   | Provided `01.webp`; add `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp` |
| `public/projects/admin-portal/`  | Provided `01.webp`; add `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp` |
| `public/projects/manu-opz/`      | Add fallback `01.webp`, `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp` |
| `public/projects/wecons/`        | `01.webp`–`04.webp` (provided screenshots); optional `demo.mp4` and `poster.webp`  |
| `public/projects/hdwebsoft/`     | `01.webp`, `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp`              |
| `public/projects/amazon-sp-api/` | `01.webp`, `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp`              |
| `public/projects/messio/`        | Add fallback `01.webp`, `02.webp`, `03.webp`, `demo.mp4`, optionally `poster.webp` |

Use sanitized/abstract visuals for the confidential Smart Check, Admin Portal, and Amazon SP-API projects. Their cards and details explicitly label visuals as sanitized. Missing images fall back to an abstract visual instead of showing a broken-image icon. Videos are muted by default, have controls, and never autoplay.

# profile-hiu
