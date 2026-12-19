You are a senior frontend developer and UI designer. Build a personal portfolio website for me.

## 1. About me
- Name: [Nguyễn Minh Hiếu]
- Role: Frontend Developer, based in Ho Chi Minh City, Vietnam
- Experience: nearly 2 years (since Feb 2025) at HDWEBSOFT, building production web apps in FinTech and transaction-compliance domains
- Core stack: Vue.js 2/3 (Composition API), Nuxt.js, TypeScript, JavaScript, React, Next.js, HTML5, CSS3, SASS, Tailwind CSS, Bootstrap, Pinia, RESTful API, WebSocket, Jest, Vue Test Utils, Git, GitLab, GitHub, Vite, Webpack
- I also use AI coding assistants daily for scaffolding, refactoring, debugging, unit tests and documentation, and always review generated code.
- Education: Software Technology, Ho Chi Minh City University of Industry and Trade (Sep 2021 – Dec 2024)
- Languages: Vietnamese (native), English ([level])
- Contact: [nguyenminhhieuuuu.18@gmail.com], [039 3370 172], GitHub [https://github.com/hiees-u], LinkedIn [https://www.linkedin.com/in/hiu18/]
- Goal of this site: show recruiters that I can implement clean, responsive, detail-oriented interfaces and build real applications. I am applying for frontend roles in FinTech/banking and for web markup roles (Figma to HTML/SCSS) for Japanese clients.

## 2. Content to include
Use ONLY the facts below. Do not invent numbers, clients, awards or testimonials.

Hero: my name, title "Frontend Developer", a one-line value statement, and buttons "View projects" and "Contact me" (plus a CV download link: [cv url or #]).

About: 3 to 4 sentences. Production Vue/Nuxt/React experience, reusable components, API integration, performance optimization, collaboration with BA, Backend, QA, UI/UX and PM via GitLab merge requests and reviews.

Skills: group them as Frontend, State and API, Testing and Tools, AI-assisted development.

Experience (HDWEBSOFT, Frontend Developer, Feb 2025 – Present):
- Delivered 30+ production screens across 12 major features, handling requirements, API integration and testing.
- Key role in the Vue 2 to Vue 3 migration, using the Composition API for new mobile workflows while supporting the legacy desktop app.
- Reduced redundant API requests by 20% via deduplication, Pinia caching, debounce/throttle and pagination.
- Built a reusable component library and integrated RESTful APIs (authentication, token lifecycle, global error handling, file uploads).

Projects (card per project, with tags, my role, short description, and a link only where one exists):
1. Smart Check (company project, Apr 2025 – Jun 2026): multi-application transactional and compliance auditing platform. Vue 2/3, Vite, Pinia, Vant UI, Webpack, Bootstrap, Jest. Desktop and mobile workflows; transaction/customer management, Drawer/POS, Phone Verification, Check21/Bulk; reusable components; Vue 2 to 3 migration.
2. Admin Portal (company project, Sep 2025 – Mar 2026): enterprise FinTech admin and merchant management portal with 70+ pages. Next.js, React, TypeScript. I built about 20 pages, reusable components, API integration and URL-driven UI state for filters and sorting.
3. ManuOpz (personal project, Apr 2025 – May 2026): manufacturing operations dashboard. Nuxt 4, Vue 3, TypeScript, Pinia; authentication, route middleware, SSR, custom useChart composable with Nuxt Chart. Live demo: https://manu-opz.vercel.app (login demo/demo)
4. WECONS: corporate website for a design and construction company, with service pages, project showcase, news and a construction cost estimator. Live: https://wecons.vn/ Tech: [fill in]
5. HDWEBSOFT: multilingual company website of a software outsourcing firm, with mega menu, case studies and a filterable technology section. Live: https://www.hdwebsoft.com/ Tech: [fill in]

Media rules:
- Each project has its own media folder: public/projects/<slug>/ (slugs: smart-check, admin-portal, manu-opz, wecons, hdwebsoft). I will put images and videos there myself.
- Images are named 01.webp, 02.webp, ... Videos are named demo.mp4 with an optional poster.webp.
- In data/projects.ts, each project has a `media` array, typed as: { type: 'image' | 'video'; src: string; alt: string; caption?: string; poster?: string }. Generate placeholder entries for 3 images and 1 video per project so I only have to replace the files and edit the alt text and caption.
- Company projects (Smart Check, Admin Portal): add a boolean `confidential: true`. For these, show a small badge "Sanitized visuals" and make sure the UI never implies the images contain real customer data. If a project has no media yet, show an abstract CSS/SVG placeholder card instead of a broken image.
- Public projects (ManuOpz, WECONS, HDWEBSOFT): show media normally, plus a "Live demo" button.

Contact: simple section with email, GitHub, LinkedIn and a contact form UI that opens a mailto link (no backend).

## 3. Technical requirements
- Stack: Nuxt 3 (Vue 3, Composition API, <script setup lang="ts">), TypeScript in strict mode, Tailwind CSS (via @nuxtjs/tailwindcss), pnpm or npm.
- Rendering: static site generation (nuxt generate), deployable to Vercel or GitHub Pages. No backend.
- Structure: components/ (AppHeader, AppFooter, HeroSection, AboutSection, SkillsSection, ExperienceTimeline, ProjectCard, ProjectModal, ProjectGallery, ImageLightbox, ProjectFilter, ContactSection, ThemeToggle, BaseButton, BaseTag), composables/ (useTheme, useScrollSpy, useReveal), types/ (Project, MediaItem, Skill, Experience), and a data file (data/projects.ts, data/skills.ts, data/experience.ts) so I can edit content in one place.
- Type everything: no `any`, typed props and emits, typed data files.
- Tailwind: define colors, fonts and spacing in tailwind.config.ts (design tokens); mobile-first responsive utilities with 3 breakpoints (mobile, tablet, desktop); no horizontal scrolling; use @apply sparingly and only for repeated patterns.
- Interactions (no extra UI libraries): sticky header with mobile menu, smooth scroll with active-section highlight (scroll spy), project filter tabs (All / Company / Personal / Websites), project detail modal, scroll-reveal animations using IntersectionObserver.
- Media display:
  - ProjectCard shows the first media item as a cover (aspect-ratio 16/9, object-cover, rounded) with no layout shift (explicit width/height or aspect-ratio).
  - ProjectModal has a gallery: large viewer, thumbnails below, previous/next buttons, arrow-key navigation, swipe on mobile, and a counter (1/4).
  - Videos: <video controls playsinline preload="metadata" poster>, muted by default, never autoplay with sound; pause automatically when the modal closes or the slide changes.
  - Images: use <NuxtImg> or native loading="lazy" and decoding="async", provide width/height, serve WebP, include meaningful alt text.
  - Clicking an image opens a fullscreen lightbox with focus trap and Esc to close.
  - Respect prefers-reduced-motion for gallery transitions.
- Light and dark mode via Tailwind `dark` class strategy, defaulting to the system preference, with a manual toggle that persists in localStorage. Avoid a flash of wrong theme on load.
- Accessibility: semantic HTML, keyboard navigation, visible focus states, alt text, ARIA and focus trap for the menu, modal and lightbox, respect prefers-reduced-motion, sufficient contrast.
- Performance and SEO: useHead/useSeoMeta for title, description, Open Graph and Twitter tags, favicon, proper heading hierarchy, lazy-loaded images, self-hosted or Google Fonts with display=swap, aim for Lighthouse 90+ in all categories.
- Cross-browser: works on latest Chrome, Firefox, Safari and Edge.
- Code quality: ESLint + Prettier config, clean component boundaries, readable naming.

## 4. Design Direction — Strong Art Direction (Critical)

You are not building a generic developer portfolio template.

Design this website as a distinctive editorial-style digital portfolio that communicates strong frontend engineering skills, visual craftsmanship, and attention to detail.

### Creative Direction

Use a combination of:
- Swiss International Typographic Style.
- Contemporary editorial web design.
- Minimalist architectural layouts.
- Subtle technical / engineering aesthetics.

The result should feel like a carefully art-directed portfolio designed by a frontend developer who understands both visual design and production software.

Avoid the typical SaaS landing page appearance.

### Visual Identity

Use a warm, sophisticated, high-contrast visual system:

- Background: warm off-white (#F4F3EE).
- Primary text: near-black (#171817).
- Accent: acid lime (#C8F169).
- Secondary text: muted grey.
- Borders: subtle neutral grey.

Use one modern sans-serif typeface throughout the website.

Typography must be a major visual element:
- Oversized hero typography.
- Strong contrast between headings and supporting text.
- Large project titles.
- Small uppercase editorial labels.
- Carefully controlled line heights and letter spacing.
- Monospace typography for technical metadata where appropriate.

Do not make every element visually equal.

### Layout & Visual Hierarchy

Use an asymmetric editorial grid rather than stacking identical centered sections.

1. Hero:
   - Large, expressive typography.
   - Name and role must be immediately recognizable.
   - A short, memorable professional statement.
   - Strong visual contrast.
   - Asymmetric layout with intentional whitespace.
   - Clear primary and secondary CTA buttons.

2. Featured Work:
   - Make Smart Check the primary featured project.
   - Give the featured project significantly more visual space than other projects.
   - Use a large media preview with a strong project title.
   - Display project category, date, role and technology as secondary metadata.
   - Do not use identical cards for every project.

3. Other Projects:
   - Use a varied editorial grid.
   - Combine different card sizes and image proportions.
   - Make project names and screenshots the main focus.
   - Use subtle hover interactions to communicate interactivity.

4. Experience:
   - Use a clean editorial timeline or structured chronological layout.
   - Highlight meaningful engineering contributions and measurable results.
   - Do not turn every bullet point into a separate card.

5. Skills:
   - Use compact, carefully grouped typography.
   - Avoid a giant wall of technology pills.
   - Prioritize technologies relevant to frontend development.

6. About:
   - Use a two-column layout with a strong heading and readable body text.
   - Avoid excessive paragraphs.

7. Contact:
   - Create a visually strong closing section.
   - Make the email and contact CTA prominent.
   - Keep social links secondary.

### Visual Emphasis

Establish a strict visual hierarchy:

- Primary: name, hero statement, featured project titles.
- Secondary: project descriptions, experience achievements.
- Tertiary: technology tags, dates, metadata and supporting information.

Use whitespace as a design tool, not empty filler.

Every section must have its own visual rhythm. Do not repeat the same heading + paragraph + three cards pattern throughout the page.

### Motion & Interaction

Use restrained, purposeful interactions:

- Subtle entrance animations.
- Smooth project image transitions.
- Sophisticated hover states.
- Animated underline navigation.
- Small cursor or directional indicators where appropriate.
- Smooth modal and lightbox transitions.

Animations must never interfere with readability or accessibility.

### Strict Anti-Patterns

DO NOT:
- Use a generic SaaS landing page template.
- Use a centered container with identical sections everywhere.
- Put every piece of content inside a rounded card.
- Use excessive pill-shaped badges.
- Use excessive gradients, glows or glassmorphism.
- Use random decorative blobs or floating shapes.
- Use excessive shadows.
- Make all headings the same size.
- Give all five projects identical visual importance.
- Make the skills section look like a collection of random tags.
- Fill empty space with meaningless decorations.
- Use generic stock photos or random illustrations.
- Make the portfolio look like an admin dashboard.

### Quality Benchmark

The first viewport must immediately communicate:
1. Who I am.
2. What I do.
3. My technical specialization.
4. Where to explore my real projects.

A recruiter should recognize my professional identity within a few seconds.

The project section should be the visual centerpiece of the website.

The overall design must feel intentional, distinctive, polished and professionally art-directed rather than AI-generated from a standard portfolio template.

Prioritize visual hierarchy, typography, composition and project presentation over decorative effects.

## 5. Output format
1. A short project structure tree, including public/projects/<slug>/ with a note listing which media files I should add for each project.
2. Complete code for every file (nuxt.config.ts, tailwind.config.ts, tsconfig if needed, app.vue, pages, components, composables, types, data files, assets/css/main.css), each in its own code block with the file path.
3. A short README: install, dev, build/generate, deploy to Vercel and GitHub Pages, where to edit my content, and how to add images and videos.
If the answer is too long for one reply, split it into parts in a logical order (config, types and data first, then components, then pages) and tell me when you continue.
Do not leave TODO placeholders in the code except the bracketed fields I have not filled in.