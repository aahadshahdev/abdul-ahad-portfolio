# Abdul Ahad Shah — Personal Software Engineering Portfolio

A bespoke personal portfolio built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **Framer Motion**, and **Lenis** under the *"Architectural Precision / Systems in Motion"* design direction.

## Highlights

- **Creative Direction:** Obsidian Editorial Canvas (`#090A0C`) paired with Architectural Amber (`#E5A93C`), Ice-Steel (`#7DD3FC`), and `Space Grotesk` / `Inter` / `JetBrains Mono` typography.
- **Interactive 3D Modular System Lattice:** Lightweight Three.js + React Three Fiber experience engineered for smooth performance on integrated graphics (capped DPR, instanced nodes, zero heavy post-processing, viewport/tab render pausing, and automatic 2D SVG blueprint fallback for non-WebGL and `prefers-reduced-motion`).
- **Centralized Domain Architecture:** Typed portfolio data (`src/data/*`) covering **TAK Devs (Private) Limited**, **AGSA Consultant**, **FarmOS** (multi-tenant SaaS with clear separation between implemented and planned capabilities), **BERD**, **Technical Expertise**, **Beyond the Code**, and **Education (UET Peshawar)**.
- **Dynamic Case-Study Pages:** Static-generated `/work/[slug]` pages with page-specific Open Graph metadata, architecture notes, and capability breakdowns.
- **SEO & Accessibility:** Programmatic favicon, Apple icon, Open Graph & Twitter images, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, keyboard focus visibility, and reduced-motion support.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Language:** React 19, TypeScript (`strict`)
- **Styling:** Tailwind CSS v4
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion, Lenis
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Turbopack development server |
| `npm run typecheck` | Run TypeScript type verification (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server locally |

## Optional Configuration

- **Canonical URL (`NEXT_PUBLIC_SITE_URL`):** Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in production environment variables (e.g., Vercel) for canonical metadata, `sitemap.xml`, and `robots.txt`.
- **Resume PDF (Optional):** Placing `abdul-ahad-shah-resume.pdf` inside `public/documents/` automatically enables direct PDF download in the Contact section; when absent, a graceful email-request fallback is shown with no broken links.
- **Contact Form:** Validates locally and opens the visitor's email client via `mailto:` (no third-party form backend is required).

## Project Documentation

- [PROJECT_PLAN.md](./PROJECT_PLAN.md)
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
- [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
