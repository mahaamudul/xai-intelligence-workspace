# Xai – Intelligence Workspace

A high-fidelity interactive product experience demonstrating how raw data transforms into structured intelligence, actionable insights, and AI-driven automations.

> **Live**: [Deployed URL] · **Stack**: Next.js 16 · React 19 · Three.js · GSAP · Framer Motion

---

## Product Concept

**Core Narrative**: *"From raw data → structured intelligence → actionable insight → AI Automations"*

The interface visually walks decision-makers through this transformation using purpose-built animation, 3D geometry, and scroll-driven motion — positioning the experience as a **calm, technically confident product UI**, not marketing collateral.

---

## Architecture

```
src/
├── app/
│   ├── globals.css          ← Design tokens, scrollbar, utilities
│   ├── layout.tsx           ← Root layout + Geist font
│   └── page.tsx             ← Section orchestrator
├── components/
│   ├── canvas/
│   │   ├── HeroCube.tsx     ← R3F 60-fragment cube (scatter → assemble → hover react)
│   │   └── DataVortex.tsx   ← R3F 180-particle convergence (scatter → helix → point)
│   ├── sections/
│   │   ├── Navbar.tsx       ← Glassmorphism nav, scroll-aware opacity
│   │   ├── Hero.tsx         ← Hero typography + 3D cube integration
│   │   ├── InsightFlow.tsx  ← Quad-state morph engine (3 stages)
│   │   ├── Dashboard.tsx    ← Mock product UI w/ sidebar + tab switching
│   │   ├── Signature.tsx    ← WOW moment — scroll-driven particle convergence
│   │   └── Footer.tsx       ← Minimal professional footer
│   └── ui/
│       ├── SidebarNav.tsx   ← Reusable sidebar navigation
│       ├── MetricCard.tsx   ← Animated stat card
│       ├── MiniChart.tsx    ← Pure SVG area chart
│       └── DataTable.tsx    ← Staggered-entrance data table
└── hooks/
    └── useInView.ts         ← IntersectionObserver for entrance animations
```

---

## Sections Breakdown

### 1. Hero — Data → Intelligence
- **3D Centerpiece**: 60 flat fragments scatter → assemble into a 4×4×4 cube shell via GSAP staggered tweens
- **Cursor Reactivity**: On hover, fragments drift apart organically with per-fragment noise, cursor proximity push, and smooth lerp recovery
- **Typography**: Three-line metallic gradient headline with perspective roll-up reveals
- **Vignette System**: Radial + linear gradient overlays ensure text readability over the 3D scene

### 2. Interactive Insight Flow (3 Stages)
A **quad-state scroll machine** (`closed → phase2 → phase3 → phase4`) built as a fixed-position portal overlay:

| Stage | Tracker | Visual |
|-------|---------|--------|
| **Ingest Data** | `01 // DATA INGESTION` | Kinetic streaming pipeline with Framer Motion light beam |
| **Analyze with AI** | `02 // SYNTHESIS` | 4×4 CSS matrix grid with staggered node scale-in |
| **Generate Insight** | `03 // INSIGHT GENERATION` | Insight report card with 94.7% confidence, sparkline, metadata |

Each stage morphs seamlessly over the same canvas — Layer N exits upward while Layer N+1 warps in from below. Zero page scrolling during transitions.

### 3. Intelligence Dashboard Preview
A **mock product UI** (not marketing cards):
- **Sidebar**: 5-item navigation with active state indicator
- **Overview Tab**: 4 metric cards, SVG area chart with animated path drawing, data table with 5 insight rows
- **Insights Tab**: 4 AI-generated intelligence report cards with priority badges and confidence scores
- **Interactions**: Tab switching via AnimatePresence, card hover lift, staggered row entrances
- **Window Chrome**: Fake title bar with traffic-light dots and `xai://workspace/dashboard` URL

### 4. Signature Interaction (WOW Moment)
**"The Convergence"** — 180 Three.js particles morph through three formations driven by GSAP ScrollTrigger:
1. **Scattered chaos** (raw data) → parametric **helix vortex** (processing) → **single convergence point** (insight)
2. Purple → white HSL gradient with additive blending
3. Text overlay "From noise to clarity." rolls up during convergence phase

---

## Animation & Interaction Decisions

| Decision | Rationale |
|----------|-----------|
| **Portal overlay vs. scroll sections** | InsightFlow uses a fixed overlay with clip-path morph to avoid jarring page jumps — feels like a window opening |
| **Per-fragment hover physics** | Each cube fragment has unique drift direction, speed, and phase — avoids the "uniform explosion" cliché |
| **Quad-state machine** | Clean state management for 4 discrete scroll positions, each with forward/backward timeline control |
| **SVG chart over charting library** | Zero dependency bloat; animated `pathLength` gives the "drawing" feel that matches the product's data-processing narrative |
| **ScrollTrigger scrub for vortex** | Continuous scroll binding (not triggered) gives the user direct control over the convergence — demonstrates "understanding of math and intent" |
| **CSS variables for all colors** | Single source of truth; trivial to re-theme; no scattered hex codes |

---

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16.2 |
| UI | React | 19.2 |
| 3D | Three.js + React Three Fiber | 0.185 / 9.6 |
| Animation | GSAP + ScrollTrigger | 3.15 |
| Choreography | Framer Motion | 12.42 |
| Styling | Tailwind CSS v4 | 4.x |
| Fonts | Geist Sans (via `next/font`) | — |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/xai-intelligence-workspace.git
cd xai-intelligence-workspace

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the experience is designed for desktop viewports (1280px+).

### Production Build

```bash
npm run build
npm run start
```

---

## Deployment

Deployed on **Vercel** for zero-config Next.js hosting:

```bash
npx vercel --prod
```

---

## Key Files

| File | Purpose |
|------|---------|
| `src/components/canvas/HeroCube.tsx` | R3F 60-fragment 3D cube with assembly + hover physics |
| `src/components/canvas/DataVortex.tsx` | R3F 180-particle scroll-driven convergence |
| `src/components/sections/InsightFlow.tsx` | Quad-state GSAP morph engine |
| `src/components/sections/Dashboard.tsx` | Mock product UI with tab switching |
| `src/components/ui/` | Reusable UI primitives (SidebarNav, MetricCard, MiniChart, DataTable) |
| `src/hooks/useInView.ts` | IntersectionObserver hook for entrance animations |

---

© 2026 Xai Intelligence Workspace
