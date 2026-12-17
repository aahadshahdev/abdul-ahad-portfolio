# PROJECT PLAN & IMPLEMENTATION ROADMAP — Abdul Ahad Shah Portfolio

**Repository:** `c:\Users\pc\documents\abdul-ahad-portfolio`  
**Remote:** `https://github.com/aahadshahdev/abdul-ahad-portfolio.git` (`main`)

---

## 1. Verified Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.x` (App Router) | Server Components, Metadata API, `sitemap.ts`, `robots.ts`, dynamic `/work/[slug]` routes |
| **UI & Language** | React `19.x` + TypeScript (`strict`) | Type-safe architecture and centralized portfolio domain models |
| **Styling** | Tailwind CSS `v4` + CSS Tokens | Utility-first styling paired with custom architectural theme tokens |
| **3D / WebGL** | `three` + `@react-three/fiber` `v9` + `@react-three/drei` `v10` | Lightweight interactive 3D Modular System Lattice (React 19 compatible) |
| **Motion & Scroll** | `framer-motion` + `lenis` | Orchestrated preloader, editorial reveals, interactive tabs, and smooth scroll |
| **Icons** | `lucide-react` + custom SVG monograms | Clean UI icons and architectural brand marks |
| **Validation** | `zod` (or lightweight TypeScript validation) | Contact form validation with `mailto:` fallback |

---

## 2. Target Folder Architecture

```text
abdul-ahad-portfolio/
├── README.md
├── PROJECT_PLAN.md
├── DESIGN_SYSTEM.md
├── DEVELOPMENT_LOG.md
├── DEPLOYMENT.md
├── next.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
├── public/
│   ├── images/
│   ├── projects/
│   ├── models/
│   └── documents/
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── page.tsx
    │   ├── icon.tsx
    │   ├── opengraph-image.tsx
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   └── work/
    │       └── [slug]/
    │           └── page.tsx
    ├── components/
    │   ├── layout/
    │   │   ├── navbar.tsx
    │   │   ├── mobile-menu.tsx
    │   │   ├── footer.tsx
    │   │   └── smooth-scroll.tsx
    │   ├── animations/
    │   │   ├── preloader.tsx
    │   │   ├── reveal.tsx
    │   │   └── text-reveal.tsx
    │   ├── three/
    │   │   ├── hero-lattice-canvas.tsx
    │   │   ├── hero-lattice-scene.tsx
    │   │   └── hero-blueprint-fallback.tsx
    │   ├── ui/
    │   │   ├── button.tsx
    │   │   ├── badge.tsx
    │   │   ├── section-header.tsx
    │   │   └── architectural-frame.tsx
    │   └── sections/
    │       ├── hero.tsx
    │       ├── about.tsx
    │       ├── experience.tsx
    │       ├── selected-work.tsx
    │       ├── skills.tsx
    │       ├── beyond-the-code.tsx
    │       ├── education.tsx
    │       └── contact.tsx
    ├── data/
    │   ├── profile.ts
    │   ├── navigation.ts
    │   ├── experience.ts
    │   ├── projects.ts
    │   └── skills.ts
    ├── hooks/
    │   ├── use-reduced-motion.ts
    │   └── use-webgl-support.ts
    ├── lib/
    │   ├── cn.ts
    │   └── contact.ts
    ├── styles/
    │   └── tokens.css
    └── types/
        └── portfolio.ts
```

---

## 3. Implementation Milestones

### Milestone 1 — Documentation & Creative Direction *(Completed)*
- [x] Inspect repository, Git configuration, and local Node/npm environment
- [x] Verify React 19 / Next.js / R3F v9 / Drei v10 dependency compatibility
- [x] Author `DESIGN_SYSTEM.md` and `PROJECT_PLAN.md`
- [x] Confirm FarmOS implemented tech stack, LinkedIn URL, public email (`ahaddev12@gmail.com`), and omit Resume per user direction

### Milestone 2 — Scaffolding, Tooling & Design Tokens *(Completed)*
- [x] Initialize Next.js App Router project with TypeScript (`strict`), Tailwind CSS v4, ESLint
- [x] Install `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`
- [x] Configure `next.config.ts`, fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`), `tokens.css`, `globals.css`
- [x] Create centralized types (`src/types/portfolio.ts`) and data layer (`src/data/*`)
- [x] Verify `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run dev` HTTP 200

### Milestone 3 — Core Layout, Preloader & 3D Hero Experience *(Completed)*
- [x] Build `Preloader` (editorial `AAS` typographic reveal, reduced-motion aware)
- [x] Build `Navbar`, `MobileMenu`, `Footer`, and `SmoothScroll` (`Lenis` wrapper)
- [x] Build `HeroBlueprintFallback` (crisp SVG architectural diagram)
- [x] Build `HeroLatticeScene` & lazy-loaded `HeroLatticeCanvas` (WebGL error boundary + viewport pause + Intel iGPU optimizations)
- [x] Assemble `Hero` section with headline, positioning, CTAs, social links, and scroll indicator

### Milestone 4 — Editorial Content & Interactive Sections *(Completed)*
- [x] Build `About` section (editorial narrative from UET Peshawar CS to full-stack engineering)
- [x] Build `Experience` timeline (`TAK Devs (Private) Limited` + `BERD`, `AGSA Consultant`)
- [x] Build `SelectedWork` showcase (`FarmOS` flagship composition, `BERD` enterprise blueprint composition, extensible future project cards)
- [x] Build `/work/[slug]` dynamic project detail route (`generateStaticParams`, `generateMetadata`, `loading.tsx`)
- [x] Build interactive `Skills` matrix (category filters, zero fake progress bars)
- [x] Build `BeyondTheCode` (AI / RAG / Agents exploration) & `Education` (UET Peshawar BS CS, 2024, 3.34/4.00)
- [x] Build `Contact` section with validated inquiry form + `mailto:` fallback + copy-to-clipboard + graceful Resume status

### Milestone 5 — SEO, Accessibility, Testing & Deployment Readiness *(Completed)*
- [x] Implement dynamic `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `twitter-image.tsx`, `sitemap.ts`, `robots.ts`, and JSON-LD `Person` schema
- [x] Implement custom `not-found.tsx` and `error.tsx`, semantic HTML, keyboard focus order, ARIA labels, contrast, and `prefers-reduced-motion`
- [x] Run `npm run lint`, `npm run typecheck`, `npm run build`
- [x] Verify rendered production routes (`next start`) across `/`, `/work/farmos`, `/work/berd`, SEO routes, and 404 (automated Chrome DevTools was unavailable; manual browser check recommended)
- [x] Finalize `README.md`, `DEVELOPMENT_LOG.md`, and `DEPLOYMENT.md` for GitHub & Vercel
