# DESIGN SYSTEM — Abdul Ahad Shah Portfolio

**Creative Direction:** *Architectural Precision / Systems in Motion*  
**Reference Benchmarks:** Linear, Vercel, Framer, Apple Editorial, Awwwards Studio Portfolios

---

## 1. Visual Philosophy & Creative Direction

This portfolio is designed as a bespoke digital studio experience reflecting **Abdul Ahad Shah**'s dual identity: a disciplined **.NET & Angular Software Engineer** and a product-minded **Full-Stack & AI Builder**.

### Guiding Principles
- **Architectural Restraint:** Generous negative space, 1px structural hairlines, and grid-aligned hierarchy replace cluttered cards and generic dashboards.
- **Tactile Dark Editorial Aesthetic:** Deep obsidian backgrounds with warm alabaster typography and subtle copper-amber accents—never generic neon cyan/purple gradients.
- **Intentional Motion:** Motion clarifies spatial hierarchy (reveals, layer separation, pointer depth) and respects `prefers-reduced-motion` without slowing navigation.
- **Hardware-Conscious 3D:** A single cohesive WebGL concept engineered specifically for smooth 60fps execution on integrated GPUs (16 GB RAM, Intel iGPU, no dGPU), paired with an instant SVG architectural fallback.

---

## 2. Color System

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#090A0C` | Primary page canvas (obsidian black) |
| `--bg-surface` | `#111318` | Elevated sections, cards, project frames |
| `--bg-surface-hover` | `#171A21` | Interactive card & row hover states |
| `--bg-glass` | `rgba(17, 19, 24, 0.78)` | Sticky navigation backdrop blur |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline structural dividers and grids |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Active borders and focused containers |
| `--text-primary` | `#F4F4F0` | Headings, primary editorial copy |
| `--text-secondary` | `#9CA3AF` | Descriptions, metadata, supporting copy |
| `--text-muted` | `#646B7A` | Indices (`01 /`), labels, subtle captions |
| `--accent-primary` | `#E5A93C` | Signature Architectural Amber (active states, indicators, CTAs) |
| `--accent-primary-soft` | `rgba(229, 169, 60, 0.14)` | Subtle amber badge fills and highlight washes |
| `--accent-tech` | `#7DD3FC` | Muted technical steel-blue for system/3D edge highlights |
| `--status-active` | `#34D399` | Live availability indicator dot |

### Contrast Compliance
- Primary text (`#F4F4F0`) on `#090A0C` exceeds **17:1** contrast (WCAG AAA).
- Secondary text (`#9CA3AF`) on `#090A0C` and `#111318` exceeds **7:1** (WCAG AA/AAA).
- Primary Amber (`#E5A93C`) on `#090A0C` exceeds **9:1** contrast.

---

## 3. Typography System

Loaded via `next/font/google` for zero layout shift (`display: swap`):

| Role | Font Family | Weights | Characteristics |
| :--- | :--- | :--- | :--- |
| **Display / Headlines** | `Space Grotesk` | 500, 600, 700 | Tight tracking (`-0.03em`), strong geometric engineering authority |
| **Body / Editorial** | `Inter` | 400, 500, 600 | High legibility for long-form about, timeline, and case study copy |
| **Technical / Indices** | `JetBrains Mono` | 400, 500 | Section indices (`01 /`), timestamps, API/stack tags, telemetry labels |

### Type Scale (Fluid `clamp()` tokens)
- **Hero Display (`h1`)**: `clamp(2.5rem, 6vw, 5.25rem)`, line-height `1.02`, tracking `-0.035em`
- **Section Heading (`h2`)**: `clamp(1.875rem, 3.5vw, 3rem)`, line-height `1.1`, tracking `-0.025em`
- **Card / Project Title (`h3`)**: `clamp(1.25rem, 2vw, 1.75rem)`, line-height `1.2`
- **Editorial Lead**: `1.125rem`–`1.25rem`, line-height `1.65`
- **Body**: `1rem`, line-height `1.65`
- **Mono Micro-Label**: `0.75rem`, uppercase, tracking `0.12em`

---

## 4. Layout Grid & Spacing

- **Container Width:** Max `1280px` (`max-w-7xl`) centered with responsive horizontal gutters (`px-5 sm:px-8 lg:px-12`).
- **Editorial 12-Column Grid:** Used asymmetrically (e.g., `4 cols` sticky section index + `8 cols` narrative/timeline, or `7 cols` visual + `5 cols` metadata for Selected Work).
- **Vertical Rhythm:** Generous section padding (`py-24 md:py-32 lg:py-36`) separated by hairline `1px` architectural dividers with corner coordinate markers (`+`).

---

## 5. 3D / WebGL Concept: "The Modular System Lattice"

### Concept
An abstract, precision-engineered **3D Layered Architecture Monolith** representing full-stack systems engineering:
1. **Three Floating Architectural Planes** (Presentation Layer, Application/API Core, Data & AI Layer) rendered with clean translucent dark geometry and crisp geometric wireframes (`Edges`).
2. **Interconnecting Structural Nodes** (≤ 48 instanced micro-nodes) along subtle orbital/grid axes symbolizing APIs, data flow, and intelligent automation.
3. **Interactive Response:**
   - Smooth damped cursor parallax tilting the assembly.
   - Subtle vertical layer separation linked to page scroll progress.
   - CTA hover subtle accent edge highlight.

### Performance Guardrails (Intel iGPU Optimized)
- **No post-processing pipeline** (no heavy Bloom/DoF/SSAO shaders).
- **Low triangle & particle budget** (< 2,500 triangles total; ≤ 48 nodes).
- **Capped DPR:** `dpr={[1, 1.5]}`.
- **Viewport Visibility Pause:** Canvas pauses rendering when scrolled past the hero (`IntersectionObserver`).
- **Dynamic Import (`ssr: false`)** with immediate **2D SVG Architectural Blueprint Fallback** for non-WebGL browsers, low-power mode, and `prefers-reduced-motion: reduce`.

---

## 6. Motion System

- **Primary Engine:** `framer-motion` (paired with `lenis` smooth scroll on desktop pointer devices).
- **Easing Curve:** Architectural Expo Ease `[0.22, 1, 0.36, 1]` (crisp acceleration, smooth authoritative settle).
- **Durations:**
  - Preloader sequence: `~950ms` total (non-blocking, immediately skipped under `prefers-reduced-motion`).
  - Hover micro-interactions: `180ms–260ms`.
  - Section reveal transitions: `550ms–700ms`, triggered once (`viewport={{ once: true, amount: 0.2 }}`).
- **Accessibility:** Global `MotionConfig reducedMotion="user"` plus CSS `@media (prefers-reduced-motion: reduce)` overrides.

---

## 7. Responsive Strategy

- **Mobile (`< 640px`):** Single-column editorial stack, full-screen drawer navigation, compact hero with lightweight SVG fallback or simplified 3D canvas, large touch targets (`≥ 44px`).
- **Tablet (`640px–1023px`):** 2-column skill and project grids, streamlined nav bar.
- **Desktop (`1024px+`):** Full 12-column asymmetric layout, sticky index columns, Lenis smooth scroll, full interactive 3D hero lattice.
