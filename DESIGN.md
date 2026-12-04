# DESIGN.md — `nareshkhatri.dev` Design System & Architecture Specification

> **Purpose:** Complete visual, structural, and motion design reference extracted from `nareshkhatri.dev` (`Naresh-Khatri/3d-portfolio`). Designed to be read directly by frontend engineers and AI coding agents (e.g., Antigravity) to reproduce or remix the aesthetic with high fidelity.

---

## 1. Visual Theme & Aesthetic Atmosphere

* **Design Archetype:** Cosmic Minimalist Developer Portfolio — high-craft dark editorial typography paired with playful, tactile micro-interactions.
* **Atmosphere:** Deep dark "space canvas" background with subtle floating ambient particles, high-contrast crisp white/zinc typography, and restrained monochrome-first UI surfaces that let interactive elements and project visuals carry color.
* **Core Philosophy:**
  * **Zero clutter:** Generous negative space around oversized section titles and focused content columns.
  * **Playful engineering:** Subtle personality through micro-copy, interactive tooltips, magnetic/elastic cursor feedback, and smooth scroll physics.
  * **Dual-theme readiness:** Built dark-mode-first (`#09090b` / `#0a0a0a`), with a full Light Mode toggle (`next-themes`) accompanied by playful toast feedback.

---

## 2. Color System & Semantic Tokens

The palette relies on a neutral **Zinc / Slate** monochrome foundation (Shadcn UI token structure) so project thumbnails, tech stack badges, and hover states pop naturally.

### Dark Mode (Primary / Default)
| Token | Value (Hex / HSL) | Usage |
| :--- | :--- | :--- |
| `--background` | `#09090b` (`240 10% 3.9%`) | Main page canvas, cosmic particle backdrop |
| `--surface` / `--card` | `#111114` / `rgba(24, 24, 27, 0.6)` | Project cards, experience containers, contact form card |
| `--surface-elevated` | `#18181b` (`240 3.7% 15.9%`) | Modals, tooltips, dropdowns, floating overlays |
| `--border` | `#27272a` (`240 3.7% 15.9%`) | Subtle 1px structural dividers, card outlines, input borders |
| `--border-hover` | `#3f3f46` / `rgba(255,255,255,0.22)` | Active/hover card and button borders |
| `--foreground` | `#fafafa` (`0 0% 98%`) | Primary headings, hero display name, active nav links |
| `--muted-foreground` | `#a1a1aa` (`240 5% 64.9%`) | Body paragraphs, subtitles, dates, secondary metadata |
| `--subtle-foreground` | `#71717a` (`240 3.8% 46.1%`) | Micro-labels, hints (e.g., `(hint: press a key)`), footer copy |
| `--primary` | `#fafafa` (text `#09090b`) | High-contrast primary CTA buttons |
| `--accent-glow` | `rgba(255, 255, 255, 0.08)` | Ambient hover highlights and glassmorphic sheen |

### Light Mode (Secondary)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--background` | `#ffffff` / `#fafafa` | Clean light canvas |
| `--surface` | `#f4f4f5` | Cards and interactive containers |
| `--border` | `#e4e4e7` | Crisp subtle dividers |
| `--foreground` | `#09090b` | Primary text and display headings |
| `--muted-foreground` | `#52525b` | Secondary descriptions and metadata |

---

## 3. Typography & Hierarchy

Built around a clean geometric sans-serif paired with a bold display face for massive section headers and a monospace font for technical details.

### Font Stack
* **Display / Section Headings:** `Archivo Black` / `Inter` (ExtraBold–Black, tight tracking)
* **Primary UI & Body:** `Inter` or `Geist Sans`
* **Technical / Code / Meta:** `JetBrains Mono` or `Geist Mono`

### Type Scale
| Role | Size (Desktop → Mobile) | Weight | Tracking / Leading |
| :--- | :--- | :--- | :--- |
| **Hero Display Name** | `clamp(3.25rem, 8vw, 6rem)` | `800–900` | `-0.04em` / `1.02` |
| **Section Giant Title** (`Projects`, `Experience`, `LET'S WORK TOGETHER`) | `clamp(2.5rem, 6vw, 4.75rem)` | `800` | `-0.03em` / `1.05` |
| **Card / Role Title** | `1.25rem – 1.5rem` (`20–24px`) | `600–700` | `-0.02em` / `1.25` |
| **Body Copy** | `0.95rem – 1.05rem` (`15–17px`) | `400` | `0em` / `1.65` |
| **Tech Badges & Hints** | `0.75rem – 0.8125rem` (`12–13px`) | `500` | `+0.02em` / `1.2` |

---

## 4. Layout Structure & Page Architecture

Single-page vertical narrative with full-viewport breathing room, anchored by a fixed top header and smooth-scrolling sections (`Lenis`).

### Global Grid & Spacing
* **Max Content Container:** `1152px` (`max-w-6xl`) to `1280px` (`max-w-7xl`), centered with responsive horizontal padding (`px-6 md:px-12`).
* **Section Vertical Rhythm:** `py-24 md:py-36` (`96px–144px`) between major sections to preserve editorial pacing.
* **Z-Index Layers:**
  * `z-0`: Ambient particle background canvas
  * `z-10`: Main scrollable content sections
  * `z-40`: Fixed top header bar
  * `z-50`: Full-screen Hamburger Menu overlay & Project Detail Modal
  * `z-9999`: Custom Elastic Cursor (pointer-events disabled)

### Section-by-Section Blueprint

1. **Fixed Top Header**
   * **Left:** Brand wordmark (`Naresh Khatri` / custom alias) in clean medium weight.
   * **Right:** Minimal utility cluster — Theme Toggle button, optional live counter/status pill, and **Menu / Close** trigger button.
   * **Surface:** Transparent at top, transitioning to subtle blurred glass (`backdrop-blur-md bg-background/70`) on scroll.

2. **Full-Screen Hamburger Menu Overlay**
   * **Trigger:** Expanding curved/clipped drawer or full-viewport backdrop (`bg-background/95 backdrop-blur-2xl`).
   * **Layout:** Asymmetric 2-column split:
     * **Left Column:** Oversized staggered navigation links (`Home`, `About / Skills`, `Experience`, `Projects`, `Contact`, `Blog`) with hover shift/highlight and active state indicator.
     * **Right Column:** Live contextual preview image/thumbnail that dynamically swaps when hovering over each navigation link (hidden on mobile).
   * **Footer Strip inside Menu:** Direct email, social links, and keyboard `Esc` close support.

3. **Hero Section (`100svh`)**
   * **Layout:** Two-column desktop split (`grid-cols-1 lg:grid-cols-2`, vertically centered).
   * **Left Column:**
     * Intro eyebrow: `Hi, I am`
     * Massive stacked name (`First` / `Last`)
     * Role subtitle: `A Full Stack Web Developer`
     * Action bar: Primary CTA (`Resume` with icon), Secondary CTA (`Hire Me`), plus compact social icon buttons (GitHub, LinkedIn).
   * **Right Column:** Interactive visual centerpiece (originally a 3D interactive keyboard; can be cleanly substituted with a lightweight Bento/Terminal/Shader visual while keeping identical grid proportions).
   * **Bottom Anchor:** Subtle animated scroll-down indicator.

4. **Tech Stack / Skills Section**
   * **Header:** Giant `Tech Stack` title + subtle muted hint (`(hint: press a key)` or interactive hover hint).
   * **Visual:** Interactive skill grid / pill cluster where hovering or triggering a skill highlights its icon, name, and short description.

5. **Experience Section**
   * **Header:** `Experience` + subtitle (`My professional journey.`).
   * **Structure:** Clean vertical timeline / stacked role cards:
     * Role Title + Company & Location (`Company · City/Remote`)
     * Right-aligned or sub-aligned date badge (`Dec 2024 - Oct 2026`)
     * Concise, impact-driven bullet points (metrics-first: latency, uptime, cost saved)
     * Compact tech stack pills at the bottom of each role card.

6. **Projects Section (Signature Showcase)**
   * **Header:** Giant `Projects` title.
   * **Grid:** Responsive 2-column or 3-column grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`).
   * **Project Card Anatomy:**
     * Clean `16:10` or `4:3` preview thumbnail with subtle zoom on hover (`scale-105 duration-500`)
     * Bottom gradient scrim or clean footer bar displaying **Project Title** + **Short Category Tag** (e.g., *Commerce platform*, *AI social SaaS*)
     * Hover triggers custom cursor state (`View` / expanded reticle) and subtle border illumination.
   * **Interactive Project Modal (on Card Click):**
     * Opens a centered, scrollable animated modal (`Aceternity / Shadcn Dialog` style) without leaving the page.
     * Contains: Project Title, Live Demo & GitHub Repo links, **Frontend / Backend Tech Stack** icon badges, detailed overview/highlights, and an interactive screenshot gallery/slider.

7. **Contact Section (`LET'S WORK TOGETHER`)**
   * **Header:** Oversized stacked uppercase display typography (`LET'S WORK TOGETHER`).
   * **Content:** Centered or split card containing:
     * Direct email callout with copy/mailto convenience
     * Minimal dark form (`Full name`, `Email Address`, `Your Message`) with crisp focus rings
     * Friendly micro-copy (`I'll never share your data with anyone else. Pinky promise!`)
     * Full-width or prominent `Send Message` button with hover shimmer/arrow animation.

8. **Footer**
   * Compact single-row bar separated by a subtle top border (`border-t border-border`).
   * Copyright on the left, utility/social links (`Blog`, `Newsletter`, GitHub, LinkedIn) on the right.

---

## 5. Signature Interaction & Motion System

The site's "premium feel" comes from combining **Lenis** (smooth inertia scrolling), **GSAP** (scroll-linked choreography), and **Framer Motion / Motion** (stateful UI transitions).

### 1. Elastic / Magnetic Custom Cursor
* **Behavior:**
  * Tracks pointer smoothly using `requestAnimationFrame` / GSAP `quickSetter` with velocity-based stretch/skew (*jelly/elastic effect*) during fast movement.
  * **Element Detection (`data-cursor` / interactive selectors):** When hovering over buttons, links, or interactive controls, the cursor morphs/snaps to frame or highlight the hovered element cleanly.
  * **Touch Guard:** Automatically disabled on touch devices (`@media (pointer: coarse)` / mobile viewports).

### 2. Scroll Choreography
* **Smooth Scroll:** Lenis enabled globally for buttery inertia.
* **Section Reveals:** Masked text slide-up (`y: 40 -> 0, opacity: 0 -> 1`) and staggered card entrances triggered once on viewport entry (`ScrollTrigger` or `whileInView`).
* **Scroll Progress:** Optional thin top or side progress indicator synced to scroll depth.

### 3. Micro-Interactions & Easing Curves
* **Primary UI Ease:** `cubic-bezier(0.22, 1, 0.36, 1)` (fast snap-out, silky settle) for menus, modals, and text reveals.
* **Spring Physics:** `stiffness: 350, damping: 28` for magnetic buttons, hover cards, and modal pop-ins.
* **Reduced Motion:** Respect `prefers-reduced-motion: reduce` by disabling parallax, elastic cursor deformation, and continuous ambient loops.

---

## 6. Component Styling Rules (Tailwind Tokens)

* **Border Radius:**
  * Cards & Modals: `rounded-2xl` (`16px`) to `rounded-3xl` (`24px`)
  * Buttons & Inputs: `rounded-lg` (`8px`) to `rounded-xl` (`12px`)
  * Tech Pills & Status Badges: `rounded-full`
* **Glassmorphism (Overlays & Header):**
  * `bg-zinc-950/75 backdrop-blur-xl border border-zinc-800/80`
* **Elevation & Glow:**
  * Avoid heavy drop shadows on dark backgrounds; rely on `1px` crisp borders (`border-zinc-800`), subtle top inner highlights (`shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]`), and low-opacity radial hover glows.

---

## 7. Design Guardrails (Do's & Don'ts for Implementation)

### Do
* Keep the dark canvas clean and high-contrast; let typography scale and spacing create hierarchy.
* Ensure every interactive element (`button`, `a`, project cards, menu triggers) has clear hover, focus-visible, and cursor feedback.
* Make the Project Modal keyboard-accessible (`Esc` to close, focus trap, smooth scroll lock on `body`).
* Optimize animations to composite-only properties (`transform`, `opacity`, `clip-path`) for consistent 60fps.

### Don't
* Don't clutter cards with long paragraphs—keep card summaries to 1–2 lines and put full case studies inside the Project Modal.
* Don't mix more than 1–2 accent colors on top of the monochrome Zinc base.
* Don't render custom cursors on mobile/touch viewports or block native text selection inside form inputs.