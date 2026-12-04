# Elastic Custom Cursor & Magnetic Hover-Snap Technical Blueprint

This document is an exhaustive, self-contained technical specification and 1:1 porting guide for the custom elastic cursor and magnetic element hover-snap system from the reference portfolio codebase (`3d-portfolio`).

It covers every file, hook, physics formula, event lifecycle, DOM attribute, and styling rule needed to replicate this system with 100% fidelity in any **React + Vite + TypeScript + Tailwind CSS** project.

---

## 1. Architecture & File Inventory

The cursor system consists of an animated two-part cursor (an outer jelly blob that dynamically deforms and hugs targets, plus an inner precise dot) coordinated with a magnetic pull effect on interactive DOM elements.

### File Manifest

| File Path in Reference Repo | Role & Architectural Purpose |
| :--- | :--- |
| `src/components/ui/ElasticCursor.tsx` | **Core Component**. Contains the entire GSAP ticker loop, pointer physics, velocity calculations, squash/stretch deformation, magnetic element pull, bounding-box tracking, scroll compensation, and DOM elements. |
| `src/components/app-overlays.tsx` | **Layout Mounting Point**. Conditionally mounts `<ElasticCursor />` alongside other overlays (`RemoteCursors`, `Particles`, `EasterEggs`) only if not on the `/resume` route and if `disableDecorative` is false. |
| `src/components/site-frame.tsx` | **App Shell Frame**. Wraps headers, children, footers, and mounts `<AppOverlays />` for all standard routes. |
| `src/app/layout.tsx` | **Root Layout**. Wraps the application with providers and renders `<SiteFrame>`. |
| `src/hooks/use-media-query.tsx` | **Touch / Viewport Guard**. Listens to `(max-width: 768px)` via `window.matchMedia` to unmount the cursor on mobile devices. |
| `src/hooks/use-perf-profile.tsx` | **Accessibility & Reduced Motion**. Checks `(prefers-reduced-motion: reduce)` and user preferences to set `disableDecorative: true`, disabling the cursor. |
| `src/components/preloader/index.tsx` | **Preloader Integration**. Exposes `isLoading` and `loadingPercent`. When loading, the cursor ticker is paused, and the jelly blob is repurposed as a progress bar at the bottom/center. |
| `src/components/ui/button.tsx` | **Hover Target Provider**. The core design-system button automatically appends `cursor-can-hover` to every button instance and recursively applies `pointer-events-none` to all its children. |
| `src/components/ui/shadcn-io/github-stars-button/index.tsx` | **Complex Target Example**. Demonstrates how composite interactive components apply `cursor-can-hover`. |
| `src/components/sections/hero.tsx` | **Anchor Target Example**. Applies `cursor-can-hover` directly to social links (`SiGithub`, `SiLinkedin`). |
| `src/components/sections/contact.tsx` | **Inline Text Target Example**. Applies `cursor-can-hover rounded-lg` to the email `mailto:` anchor. |
| `src/components/header/nav/body/body.tsx` | **Navigation Target Example**. Applies `cursor-can-hover rounded-lg` to full-screen navigation items. |
| `src/components/game/game-overlay.tsx`<br>`src/components/game/game-trigger.tsx`<br>`src/components/realtime/online-users.tsx` | **Opt-Out Zones**. Elements bearing `data-no-custom-cursor="true"` that instruct the cursor to hide itself and restore native OS pointers. |
| `src/hooks/use-mouse.tsx`<br>`src/utils/mouse.ts`<br>`src/contexts/cursor-positions.tsx`<br>`src/components/realtime/remote-cursors.tsx` | **Multiplayer Realtime Cursors**. Note: These files belong to the multi-user WebSocket cursor broadcast system (`RemoteCursors`), separate from the local physics-driven `ElasticCursor`. |

---

## 2. Dependencies & Global Styling

### Dependencies

```json
{
  "dependencies": {
    "gsap": "^3.12.5",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.4.0"
  }
}
```

### Visual Styling & DOM Layout

The cursor is rendered as two independent sibling elements mounted at the root of the page:

```html
<!-- Outer Elastic Jelly Blob -->
<div
  id="jelly-id"
  class="jelly-blob fixed left-0 top-0 border-2 border-black dark:border-white pointer-events-none will-change-transform"
  style="
    width: 50px;
    height: 50px;
    border-radius: 25px;
    box-sizing: border-box;
    z-index: 100;
    backdrop-filter: invert(100%);
  "
></div>

<!-- Inner Precise Dot -->
<div
  class="w-3 h-3 rounded-full fixed left-0 top-0 pointer-events-none will-change-transform"
  style="
    opacity: 0;
    backdrop-filter: invert(100%);
    z-index: 101;
  "
></div>
```

### Key Styling Directives

1. **Inversion Blend Mode**:
   Both the blob and the dot use `backdropFilter: "invert(100%)"`. This guarantees high contrast over both dark and light surfaces automatically without needing manual color switching. The blob has an outer border (`border-2 border-black dark:border-white`) to preserve definition against neutral mid-tones.
2. **Transform Pivot Centering**:
   In `useLayoutEffect`, GSAP sets both elements' anchors:
   ```ts
   gsap.set(jellyEl, { xPercent: -50, yPercent: -50 });
   gsap.set(dotEl, { xPercent: -50, yPercent: -50 });
   ```
   This ensures `(x, y)` coordinate updates place the exact geometric center of the blob/dot at the cursor position without interfering with per-frame translate matrix calculations.
3. **Event Transparency**:
   `pointer-events-none` is mandatory on both cursor elements so they never capture or intercept pointer events intended for interactive elements beneath them.
4. **Hardware Acceleration**:
   `will-change-transform` ensures the browser promotes cursor elements to their own composite layers, avoiding repaint cycles during 120Hz/60Hz movement.
5. **Native OS Cursor Visibility**:
   The native OS arrow is not universally hidden with `* { cursor: none }` in CSS. Instead, it is dynamically managed via JavaScript:
   - When hovering standard elements, `document.body.style.cursor = ""` (browser default).
   - When entering elements with `data-no-custom-cursor="true"`, `document.body.style.cursor = "auto"`, and the custom cursor opacity is set to `0`.
   *(For full custom cursor dominance where the OS arrow is hidden except in opt-out zones, see the Porting Guide).*
6. **Touch / Mobile Suppression**:
   On viewports `<= 768px`, the component returns `null`, preventing phantom touches, gesture conflicts, and unnecessary CPU utilization on mobile devices.

---

## 3. Physics, Elasticity & Movement Math

The movement system combines three mathematical stages:
1. An asynchronous GSAP **Elastic Tween** tracking pointer coordinates.
2. Velocity-driven **Squash, Stretch & Rotation Deformation** during free movement.
3. A continuous **Ticker Loop** running via `gsap.ticker` using `gsap.quickSetter` for optimal 60/120fps performance.

### Configuration Constants

```ts
const CURSOR_DIAMETER = 50;  // Base diameter in free-roaming mode (px)
const WRAP_PADDING = 8;      // Extra breathing room padding added to wrapped elements (px)
const WRAP_RADIUS = 12;      // Target border-radius when hugging an element (px)
const WRAP_EASE = 0.2;        // Interpolation factor (lerp t) for hugging transitions
const TARGET_PULL = 0.35;    // Fraction of displacement from element center applied to the element
const TARGET_EASE = 0.25;    // Interpolation factor for element magnetic follow
const TARGET_MAX_PULL = 12;  // Maximum distance an element can shift magnetically (px)
const CURSOR_PARALLAX = 0.12;// Parallax lead of the cursor beyond element center toward the pointer
const CURSOR_MAX_LEAD = 10;  // Maximum parallax lead (px)
```

### Core Mathematical Utilities

```ts
// Clamps value between minimum and maximum bounds
const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

// Linear interpolation between a and b by ratio t
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Squeeze deformation ratio derived from instantaneous velocity
function getScale(diffX: number, diffY: number) {
  const distance = Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
  return Math.min(distance / 735, 0.35); // Max squeeze capped at 35%
}

// Direction angle (in degrees) of current movement vector
function getAngle(diffX: number, diffY: number) {
  return (Math.atan2(diffY, diffX) * 180) / Math.PI;
}
```

### 1. Pointer Tracking & Elastic Spring Tween

On `mousemove`, raw coordinates update instantly, while the `pos` ref is animated via GSAP's elastic easing:

```ts
const onMove = (e: MouseEvent) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;

  gsap.to(pos, {
    x: e.clientX,
    y: e.clientY,
    duration: 1.5,
    ease: "elastic.out(1, 0.5)",
    onUpdate: () => {
      // Instantaneous displacement between pointer and trailing spring position
      vel.x = (e.clientX - pos.x) * 1.2;
      vel.y = (e.clientY - pos.y) * 1.2;
    },
  });
};
```

- `pos.x` and `pos.y` trail behind `e.clientX` / `e.clientY` with natural spring wobble (`elastic.out(1, 0.5)`).
- The velocity vector `(vel.x, vel.y)` is computed on each tween update step, amplified by `1.2`.

### 2. Free-Roam Blob Deformation Math

When no target is hovered (`wrapping === false`), the jelly blob deforms based on `vel`:

```ts
const rotation = getAngle(vel.x, vel.y);
const scale = getScale(vel.x, vel.y);

jelly.x = pos.x;
jelly.y = pos.y;
// Blob elongates in the travel direction:
jelly.w = lerp(jelly.w, CURSOR_DIAMETER + scale * 300, 0.4);
jelly.h = lerp(jelly.h, CURSOR_DIAMETER, 0.4);
jelly.r = lerp(jelly.r, CURSOR_DIAMETER / 2, 0.4);

// Scale deformation preserves perceived volume:
jelly.sx = 1 + scale;       // Elongate along primary axis
jelly.sy = 1 - scale * 2;   // Compress along perpendicular axis
```

### 3. Rendering via `gsap.quickSetter`

Rather than triggering React re-renders or mutating `element.style` with string concatenations, high-performance C++-backed `quickSetter` pipelines write directly to the DOM:

```ts
set.x(pos.x);
set.y(pos.y);
set.width(jelly.w);
set.height(jelly.h);
set.radius(jelly.r);
set.r(rotation);
set.sx(jelly.sx);
set.sy(jelly.sy);
set.opacity(hidden ? 0 : 1);
set.dotOpacity(hidden ? 0 : 1);

// Inner precise dot always tracks raw pointer with 0 latency
set.dotX(pointer.x);
set.dotY(pointer.y);
```

---

## 4. Element Selection / Hover-Snap Mechanics

### Trigger & Target Selectors

- **Target Identifier**: Any element with the class `.cursor-can-hover`.
- **Opt-Out Identifier**: Any element or container with `[data-no-custom-cursor="true"]`.

### Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> FreeRoam: Pointer moves
    FreeRoam --> Snapped: pointerover on .cursor-can-hover
    Snapped --> FreeRoam: pointer leaves / blur / release
    FreeRoam --> Hidden: cursor over [data-no-custom-cursor]
    Snapped --> Hidden: cursor over [data-no-custom-cursor]
    Hidden --> FreeRoam: pointer leaves opt-out zone
```

### Target Acquisition (`acquire`)

When the pointer enters a `.cursor-can-hover` element (detected via document-level event delegation):

```ts
const acquire = (el: HTMLElement) => {
  // 1. Terminate any return spring animation already running on this element
  gsap.killTweensOf(el);
  
  // 2. Register active target and measure initial geometry
  active.el = el;
  active.base = measure(el);
  active.offX = 0;
  active.offY = 0;
  
  // 3. Smooth morph starts from wherever the cursor currently rests
  jelly.x = pos.x;
  jelly.y = pos.y;
  
  // 4. Optimize GPU compositing for the element
  if (movesTarget) el.style.willChange = "transform";
};
```

### Base Measurement (`measure`)

Captures the element's client coordinates and center point:

```ts
function measure(el: HTMLElement): Base {
  const r = el.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
  };
}
```

### 1. Magnetic Element Pull (Moving Target Toward Cursor)

While an element is hovered and `movesTarget = true`:

```ts
const b = active.base;
// Displacement of pointer from target center:
const pullX = clamp(
  (pointer.x - b.cx) * TARGET_PULL,
  -TARGET_MAX_PULL,
  TARGET_MAX_PULL
);
const pullY = clamp(
  (pointer.y - b.cy) * TARGET_PULL,
  -TARGET_MAX_PULL,
  TARGET_MAX_PULL
);

// Smoothly interpolate current offset towards calculated pull:
active.offX = lerp(active.offX, pullX, TARGET_EASE);
active.offY = lerp(active.offY, pullY, TARGET_EASE);

// Set translation via GSAP to keep GSAP transform cache synchronized:
gsap.set(el, { x: active.offX, y: active.offY });
```

### 2. Cursor Snapping & Parallax Lead (Hugging the Target)

While `wrapsTarget = true`:

```ts
const b = active.base;

// Parallax lead: cursor drifts slightly ahead towards pointer inside the button:
const leadX = clamp(
  (pointer.x - b.cx) * CURSOR_PARALLAX,
  -CURSOR_MAX_LEAD,
  CURSOR_MAX_LEAD
);
const leadY = clamp(
  (pointer.y - b.cy) * CURSOR_PARALLAX,
  -CURSOR_MAX_LEAD,
  CURSOR_MAX_LEAD
);

// Target center accounting for element shift + parallax:
const tx = b.cx + active.offX + leadX;
const ty = b.cy + active.offY + leadY;

// Lerp position and bounding dimensions to hug the button with padding:
jelly.x = lerp(jelly.x, tx, WRAP_EASE);
jelly.y = lerp(jelly.y, ty, WRAP_EASE);
jelly.w = lerp(jelly.w, b.width + WRAP_PADDING * 2, WRAP_EASE);
jelly.h = lerp(jelly.h, b.height + WRAP_PADDING * 2, WRAP_EASE);
jelly.r = lerp(jelly.r, WRAP_RADIUS, WRAP_EASE);

// Neutralize stretch scales and rotation:
jelly.sx = lerp(jelly.sx, 1, 0.3);
jelly.sy = lerp(jelly.sy, 1, 0.3);

set.x(jelly.x);
set.y(jelly.y);
set.width(jelly.w);
set.height(jelly.h);
set.radius(jelly.r);
set.sx(jelly.sx);
set.sy(jelly.sy);
set.r(0);
set.opacity(hidden ? 0 : 1);
set.dotOpacity(0); // Fold away the center dot when wrapped
```

### 3. Target Release (`release`)

When leaving an element, the element snaps back to its original position with an elastic bounce:

```ts
const release = () => {
  const el = active.el;
  if (el && movesTarget) {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.35)",
      clearProps: "transform",
      onComplete: () => {
        el.style.willChange = "";
      },
    });
  }
  active.el = null;
  active.base = null;
  active.offX = 0;
  active.offY = 0;
};
```

### 4. Dynamic Scroll Compensation

When the user scrolls while hovering an element, `getBoundingClientRect()` changes. To prevent target displacement feedback loops, the current magnetic offset is subtracted from the fresh rect:

```ts
const onScroll = () => {
  if (!active.el || !active.base) return;
  const r = active.el.getBoundingClientRect();
  active.base.left = r.left - active.offX;
  active.base.top = r.top - active.offY;
  active.base.width = r.width;
  active.base.height = r.height;
  active.base.cx = active.base.left + r.width / 2;
  active.base.cy = active.base.top + r.height / 2;
};
```

### 5. Critical Child Pointer Isolation

In `src/components/ui/button.tsx`, button children (icons, spans, text) are recursively assigned `pointer-events-none`. This prevents child DOM elements from interrupting `pointerover` / `mouseleave` bubbling and prevents jerky target re-acquisition cycles.

---

## 5. Verbatim Reference Source Code

### 1. `src/components/ui/ElasticCursor.tsx`

```tsx
/**
 * Disclaimer: This component is not entirely my own
 */

"use client";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { usePreloader } from "../preloader";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePathname } from "next/navigation";

function useTicker(callback: any, paused: boolean) {
  useEffect(() => {
    if (!paused && callback) {
      gsap.ticker.add(callback);
    }
    return () => {
      gsap.ticker.remove(callback);
    };
  }, [callback, paused]);
}

// A persistent, render-independent value (kept in a ref, created lazily once).
function useInstance<T>(create: () => T): T {
  const ref = useRef<T | null>(null);
  if (ref.current === null) ref.current = create();
  return ref.current;
}

// Velocity-driven squeeze amount for the free-roaming blob.
function getScale(diffX: number, diffY: number) {
  const distance = Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
  return Math.min(distance / 735, 0.35);
}

// Velocity-driven rotation (degrees) for the free-roaming blob.
function getAngle(diffX: number, diffY: number) {
  return (Math.atan2(diffY, diffX) * 180) / Math.PI;
}

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const CURSOR_DIAMETER = 50;
const WRAP_PADDING = 8; // breathing room when hugging a target
const WRAP_RADIUS = 12; // corner radius while wrapped
const WRAP_EASE = 0.2; // how fast the cursor snaps to/from a target
const TARGET_PULL = 0.35; // fraction of pointer offset the target travels
const TARGET_EASE = 0.25; // how fast the target follows the pointer
const TARGET_MAX_PULL = 12; // px cap so wide targets nudge instead of sliding far
const CURSOR_PARALLAX = 0.12; // extra lead of the cursor toward the pointer
const CURSOR_MAX_LEAD = 10; // px cap on that lead, independent of target size

// Magnetic feel: the cursor morphs to hug the hovered element, and the element
// is pulled toward the pointer. Flip either flag for a cursor-only/target-only
// variant.
const wrapsTarget = true;
const movesTarget = true;

type Base = {
  left: number;
  top: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
};
type ActiveTarget = {
  el: HTMLElement | null;
  base: Base | null;
  offX: number;
  offY: number;
};
type Setters = Record<string, Function>;

function measure(el: HTMLElement): Base {
  const r = el.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
  };
}

function ElasticCursor() {
  const pathname = usePathname();
  const isBlogPost = pathname.startsWith("/blogs/") && pathname !== "/blogs";

  const { loadingPercent, isLoading } = usePreloader();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const jellyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const [cursorMoved, setCursorMoved] = useState(false);
  const cursorMovedRef = useRef(false);
  const isHiddenRef = useRef(false);

  // Spring used for the free-roam blob, plus the derived velocity.
  const pos = useInstance(() => ({ x: 0, y: 0 }));
  const vel = useInstance(() => ({ x: 0, y: 0 }));
  // Raw pointer (no smoothing) for the precise dot.
  const pointer = useInstance(() => ({ x: 0, y: 0 }));
  // Current rendered blob geometry, lerped toward its target every frame.
  const jelly = useInstance(() => ({
    x: 0,
    y: 0,
    w: CURSOR_DIAMETER,
    h: CURSOR_DIAMETER,
    r: CURSOR_DIAMETER / 2,
    sx: 1,
    sy: 1,
  }));
  const active = useInstance<ActiveTarget>(() => ({
    el: null,
    base: null,
    offX: 0,
    offY: 0,
  }));
  const set = useInstance<Setters>(() => ({}));

  // Bind GSAP quick setters to the live nodes. Re-runs on remount
  // (isMobile/isBlogPost toggle `return null`, swapping in fresh DOM nodes);
  // without rebinding they'd write to detached elements and freeze.
  useLayoutEffect(() => {
    const jellyEl = jellyRef.current;
    const dotEl = dotRef.current;
    if (!jellyEl || !dotEl) return;
    // Center both on their coordinate via gsap transforms so the per-frame
    // x/y setters don't clobber a CSS translate.
    gsap.set(jellyEl, { xPercent: -50, yPercent: -50 });
    gsap.set(dotEl, { xPercent: -50, yPercent: -50 });
    set.x = gsap.quickSetter(jellyEl, "x", "px");
    set.y = gsap.quickSetter(jellyEl, "y", "px");
    set.r = gsap.quickSetter(jellyEl, "rotate", "deg");
    set.sx = gsap.quickSetter(jellyEl, "scaleX");
    set.sy = gsap.quickSetter(jellyEl, "scaleY");
    set.width = gsap.quickSetter(jellyEl, "width", "px");
    set.height = gsap.quickSetter(jellyEl, "height", "px");
    set.radius = gsap.quickSetter(jellyEl, "borderRadius", "px");
    set.opacity = gsap.quickSetter(jellyEl, "opacity");
    set.dotX = gsap.quickSetter(dotEl, "x", "px");
    set.dotY = gsap.quickSetter(dotEl, "y", "px");
    set.dotOpacity = gsap.quickSetter(dotEl, "opacity");
  }, [isMobile, isBlogPost]);

  // Single render loop. Reads everything from refs so it stays stable and the
  // ticker isn't re-added on every hover.
  const render = useCallback(() => {
    if (!set.x) return;

    // Precise dot always tracks the raw pointer.
    set.dotX(pointer.x);
    set.dotY(pointer.y);

    const el = active.el;
    const wrapping = !!el && wrapsTarget;
    const moveTarget = !!el && movesTarget;
    const hidden = isHiddenRef.current;

    // Pull the hovered element toward the pointer (magnetic button), capped to an
    // absolute distance. Driven via gsap so its transform cache stays in sync with
    // the release spring-back — a raw style.transform write makes the spring instant.
    if (moveTarget && el && active.base) {
      const b = active.base;
      const pullX = clamp(
        (pointer.x - b.cx) * TARGET_PULL,
        -TARGET_MAX_PULL,
        TARGET_MAX_PULL
      );
      const pullY = clamp(
        (pointer.y - b.cy) * TARGET_PULL,
        -TARGET_MAX_PULL,
        TARGET_MAX_PULL
      );
      active.offX = lerp(active.offX, pullX, TARGET_EASE);
      active.offY = lerp(active.offY, pullY, TARGET_EASE);
      gsap.set(el, { x: active.offX, y: active.offY });
    }

    if (wrapping && active.base) {
      // Cursor snaps to hug the target (and follows it if it's also moving).
      const b = active.base;
      const leadX = clamp(
        (pointer.x - b.cx) * CURSOR_PARALLAX,
        -CURSOR_MAX_LEAD,
        CURSOR_MAX_LEAD
      );
      const leadY = clamp(
        (pointer.y - b.cy) * CURSOR_PARALLAX,
        -CURSOR_MAX_LEAD,
        CURSOR_MAX_LEAD
      );
      const tx = b.cx + active.offX + leadX;
      const ty = b.cy + active.offY + leadY;
      jelly.x = lerp(jelly.x, tx, WRAP_EASE);
      jelly.y = lerp(jelly.y, ty, WRAP_EASE);
      jelly.w = lerp(jelly.w, b.width + WRAP_PADDING * 2, WRAP_EASE);
      jelly.h = lerp(jelly.h, b.height + WRAP_PADDING * 2, WRAP_EASE);
      jelly.r = lerp(jelly.r, WRAP_RADIUS, WRAP_EASE);
      jelly.sx = lerp(jelly.sx, 1, 0.3);
      jelly.sy = lerp(jelly.sy, 1, 0.3);
      set.x(jelly.x);
      set.y(jelly.y);
      set.width(jelly.w);
      set.height(jelly.h);
      set.radius(jelly.r);
      set.sx(jelly.sx);
      set.sy(jelly.sy);
      set.r(0);
      set.opacity(hidden ? 0 : 1);
      set.dotOpacity(0); // fold the dot away — one unified cursor
    } else {
      // Free roam: elastic spring position + velocity-driven squish.
      const rotation = getAngle(vel.x, vel.y);
      const scale = getScale(vel.x, vel.y);
      jelly.x = pos.x;
      jelly.y = pos.y;
      jelly.w = lerp(jelly.w, CURSOR_DIAMETER + scale * 300, 0.4);
      jelly.h = lerp(jelly.h, CURSOR_DIAMETER, 0.4);
      jelly.r = lerp(jelly.r, CURSOR_DIAMETER / 2, 0.4);
      jelly.sx = 1 + scale;
      jelly.sy = 1 - scale * 2;
      set.x(pos.x);
      set.y(pos.y);
      set.width(jelly.w);
      set.height(jelly.h);
      set.radius(jelly.r);
      set.r(rotation);
      set.sx(jelly.sx);
      set.sy(jelly.sy);
      set.opacity(hidden ? 0 : 1);
      set.dotOpacity(hidden ? 0 : 1);
    }
  }, []);

  // Track the raw pointer, drive the free-roam spring, and update hide flag.
  useEffect(() => {
    if (isMobile || isBlogPost) return;
    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!cursorMovedRef.current) {
        cursorMovedRef.current = true;
        setCursorMoved(true);
      }
      gsap.to(pos, {
        x: e.clientX,
        y: e.clientY,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        onUpdate: () => {
          vel.x = (e.clientX - pos.x) * 1.2;
          vel.y = (e.clientY - pos.y) * 1.2;
        },
      });

      const hide = !!(e.target as Element | null)?.closest?.(
        '[data-no-custom-cursor="true"]'
      );
      isHiddenRef.current = hide;
      document.body.style.cursor = hide ? "auto" : "";
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile, isBlogPost]);

  // Acquire/release targets via event delegation — fires once per target
  // instead of re-scanning on every mousemove.
  useEffect(() => {
    if (isMobile || isBlogPost) return;

    const acquire = (el: HTMLElement) => {
      gsap.killTweensOf(el);
      active.el = el;
      active.base = measure(el);
      active.offX = 0;
      active.offY = 0;
      jelly.x = pos.x; // morph begins from the current cursor position
      jelly.y = pos.y;
      if (movesTarget) el.style.willChange = "transform";
    };

    const release = () => {
      const el = active.el;
      if (el && movesTarget) {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.35)",
          clearProps: "transform",
          onComplete: () => {
            el.style.willChange = "";
          },
        });
      }
      active.el = null;
      active.base = null;
      active.offX = 0;
      active.offY = 0;
    };

    const onOver = (e: Event) => {
      const target = e.target as Element | null;
      // Opt-out zones (e.g. the chat widget) disable the whole effect, not
      // just the cursor visuals — release any held target and don't acquire.
      if (target?.closest?.('[data-no-custom-cursor="true"]')) {
        if (active.el) release();
        return;
      }
      const t = target?.closest?.(".cursor-can-hover") as HTMLElement | null;
      if (t === active.el) return;
      if (active.el) release();
      if (t) acquire(t);
    };
    const onLeave = () => {
      if (active.el) release();
    };
    // Keep the resting bounds correct under scroll (subtract live offset so a
    // translated target doesn't feed back into its own measurement).
    const onScroll = () => {
      if (!active.el || !active.base) return;
      const r = active.el.getBoundingClientRect();
      active.base.left = r.left - active.offX;
      active.base.top = r.top - active.offY;
      active.base.width = r.width;
      active.base.height = r.height;
      active.base.cx = active.base.left + r.width / 2;
      active.base.cy = active.base.top + r.height / 2;
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (active.el) release();
    };
  }, [isMobile, isBlogPost]);

  // Preloader uses the blob as a loading bar.
  useEffect(() => {
    if (!jellyRef.current) return;
    jellyRef.current.style.height = "2rem";
    jellyRef.current.style.borderRadius = "1rem";
    jellyRef.current.style.width = loadingPercent * 2 + "vw";
  }, [loadingPercent]);

  useTicker(render, isLoading || !cursorMoved || isMobile || isBlogPost);
  if (isMobile || isBlogPost) return null;

  return (
    <>
      <div
        ref={jellyRef}
        id={"jelly-id"}
        className={cn(
          "jelly-blob fixed left-0 top-0 border-2 border-black dark:border-white pointer-events-none will-change-transform"
        )}
        style={{
          width: CURSOR_DIAMETER,
          height: CURSOR_DIAMETER,
          borderRadius: CURSOR_DIAMETER / 2,
          boxSizing: "border-box",
          zIndex: 100,
          backdropFilter: "invert(100%)",
        }}
      ></div>
      <div
        ref={dotRef}
        className="w-3 h-3 rounded-full fixed left-0 top-0 pointer-events-none will-change-transform"
        style={{
          opacity: 0,
          backdropFilter: "invert(100%)",
          zIndex: 101,
        }}
      ></div>
    </>
  );
}

export default ElasticCursor;
```

---

### 2. `src/hooks/use-media-query.tsx`

```tsx
import * as React from "react";

export function useMediaQuery(query: string) {
  const [value, setValue] = React.useState(false);

  React.useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setValue(event.matches);
    }

    const result = matchMedia(query);
    result.addEventListener("change", onChange);
    setValue(result.matches);

    return () => result.removeEventListener("change", onChange);
  }, [query]);

  return value;
}
```

---

### 3. `src/hooks/use-mouse.tsx`

```tsx
import { useEffect, useState } from "react";

type useMouseType = {
  allowPage?: boolean;
  allowAngle?: boolean;
  allowAcc?: boolean;
};

export const useMouse = ({
  allowPage,
  allowAngle,
  allowAcc,
}: useMouseType = {}) => {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [angle, setAngle] = useState(0);
  const [acceleration, setAcceleration] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setX(allowPage ? e.pageX : e.clientX);
      setY(allowPage ? e.pageY : e.clientY);

      if (allowAcc) {
        const acc = Math.abs(e.movementX) + Math.abs(e.movementY);
        setAcceleration(acc);
      }
      if (allowAngle) {
        setAngle(Math.atan2(e.movementY, e.movementX));
      }
    };
    if (typeof window !== "undefined")
      window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  });
  return { x, y, angle, acceleration };
};
```

---

### 4. `src/utils/mouse.ts`

```ts
import { useEffect, useState } from "react";

interface MousePosition {
	x: number;
	y: number;
}

export function useMousePosition(): MousePosition {
	const [mousePosition, setMousePosition] = useState<MousePosition>({
		x: 0,
		y: 0,
	});

	useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			setMousePosition({ x: event.clientX, y: event.clientY });
		};

		window.addEventListener("mousemove", handleMouseMove);

		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
		};
	}, []);

	return mousePosition;
}
```

---

### 5. `src/components/ui/button.tsx` (Highlighting `.cursor-can-hover` & child pointer isolation)

```tsx
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  children?: ReactNode;
}

const addClassNameRecursively = (
  children: ReactNode,
  className: string
): ReactNode => {
  const foo = (child: ReactNode) => {
    if (!isValidElement(child)) return child;

    const childProps = child.props as Record<string, unknown>;
    return cloneElement(child, {
      className: `${(childProps.className as string) || ""} ${className}`.trim(),
      children: addClassNameRecursively(childProps.children as ReactNode, className),
    } as Record<string, unknown>);
  };
  return Children.map(children, foo);
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "cursor-can-hover"
        )}
        ref={ref}
        {...props}
      >
        {/* add pointer-events-none to every child recursively */}
        {addClassNameRecursively(children, "pointer-events-none")}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

---

## 6. 1:1 Porting Guide for React (Vite + TypeScript + Tailwind)

Follow these exact steps to drop this cursor into any modern Vite + React + Tailwind CSS project without Next.js dependencies.

### Step 1: Install Dependencies

```bash
pnpm add gsap clsx tailwind-merge
# or: npm install gsap clsx tailwind-merge
```

### Step 2: Create Utility (`src/lib/utils.ts`)

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Step 3: Create Media Query Hook (`src/hooks/use-media-query.ts`)

```ts
import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener("change", listener);
    setMatches(media.matches);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
```

### Step 4: Create Standalone `ElasticCursor.tsx` (`src/components/ui/ElasticCursor.tsx`)

This version strips Next.js route dependencies (`usePathname`) and preloader coupling while maintaining 100% of the visual physics, magnetic pull, and snapping logic:

```tsx
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

function useTicker(callback: () => void, paused: boolean) {
  useEffect(() => {
    if (!paused && callback) {
      gsap.ticker.add(callback);
    }
    return () => {
      gsap.ticker.remove(callback);
    };
  }, [callback, paused]);
}

function useInstance<T>(create: () => T): T {
  const ref = useRef<T | null>(null);
  if (ref.current === null) ref.current = create();
  return ref.current;
}

function getScale(diffX: number, diffY: number) {
  const distance = Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
  return Math.min(distance / 735, 0.35);
}

function getAngle(diffX: number, diffY: number) {
  return (Math.atan2(diffY, diffX) * 180) / Math.PI;
}

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const CURSOR_DIAMETER = 50;
const WRAP_PADDING = 8;
const WRAP_RADIUS = 12;
const WRAP_EASE = 0.2;
const TARGET_PULL = 0.35;
const TARGET_EASE = 0.25;
const TARGET_MAX_PULL = 12;
const CURSOR_PARALLAX = 0.12;
const CURSOR_MAX_LEAD = 10;

const wrapsTarget = true;
const movesTarget = true;

type Base = {
  left: number;
  top: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
};

type ActiveTarget = {
  el: HTMLElement | null;
  base: Base | null;
  offX: number;
  offY: number;
};

type Setters = Record<string, (val: any) => void>;

function measure(el: HTMLElement): Base {
  const r = el.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
  };
}

export interface ElasticCursorProps {
  /** Optional loading progress (0 - 100) if synchronizing with a page preloader */
  loadingPercent?: number;
  /** Pauses the cursor animation loop if page is loading */
  isLoading?: boolean;
  /** Optional route / page disable flag */
  disabled?: boolean;
}

export const ElasticCursor: React.FC<ElasticCursorProps> = ({
  loadingPercent,
  isLoading = false,
  disabled = false,
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const jellyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const [cursorMoved, setCursorMoved] = useState(false);
  const cursorMovedRef = useRef(false);
  const isHiddenRef = useRef(false);

  const pos = useInstance(() => ({ x: 0, y: 0 }));
  const vel = useInstance(() => ({ x: 0, y: 0 }));
  const pointer = useInstance(() => ({ x: 0, y: 0 }));
  const jelly = useInstance(() => ({
    x: 0,
    y: 0,
    w: CURSOR_DIAMETER,
    h: CURSOR_DIAMETER,
    r: CURSOR_DIAMETER / 2,
    sx: 1,
    sy: 1,
  }));
  const active = useInstance<ActiveTarget>(() => ({
    el: null,
    base: null,
    offX: 0,
    offY: 0,
  }));
  const set = useInstance<Setters>(() => ({}));

  useLayoutEffect(() => {
    const jellyEl = jellyRef.current;
    const dotEl = dotRef.current;
    if (!jellyEl || !dotEl) return;

    gsap.set(jellyEl, { xPercent: -50, yPercent: -50 });
    gsap.set(dotEl, { xPercent: -50, yPercent: -50 });

    set.x = gsap.quickSetter(jellyEl, "x", "px");
    set.y = gsap.quickSetter(jellyEl, "y", "px");
    set.r = gsap.quickSetter(jellyEl, "rotate", "deg");
    set.sx = gsap.quickSetter(jellyEl, "scaleX");
    set.sy = gsap.quickSetter(jellyEl, "scaleY");
    set.width = gsap.quickSetter(jellyEl, "width", "px");
    set.height = gsap.quickSetter(jellyEl, "height", "px");
    set.radius = gsap.quickSetter(jellyEl, "borderRadius", "px");
    set.opacity = gsap.quickSetter(jellyEl, "opacity");
    set.dotX = gsap.quickSetter(dotEl, "x", "px");
    set.dotY = gsap.quickSetter(dotEl, "y", "px");
    set.dotOpacity = gsap.quickSetter(dotEl, "opacity");
  }, [isMobile, disabled, reducedMotion]);

  const render = useCallback(() => {
    if (!set.x) return;

    set.dotX(pointer.x);
    set.dotY(pointer.y);

    const el = active.el;
    const wrapping = !!el && wrapsTarget;
    const moveTarget = !!el && movesTarget;
    const hidden = isHiddenRef.current;

    if (moveTarget && el && active.base) {
      const b = active.base;
      const pullX = clamp(
        (pointer.x - b.cx) * TARGET_PULL,
        -TARGET_MAX_PULL,
        TARGET_MAX_PULL
      );
      const pullY = clamp(
        (pointer.y - b.cy) * TARGET_PULL,
        -TARGET_MAX_PULL,
        TARGET_MAX_PULL
      );
      active.offX = lerp(active.offX, pullX, TARGET_EASE);
      active.offY = lerp(active.offY, pullY, TARGET_EASE);
      gsap.set(el, { x: active.offX, y: active.offY });
    }

    if (wrapping && active.base) {
      const b = active.base;
      const leadX = clamp(
        (pointer.x - b.cx) * CURSOR_PARALLAX,
        -CURSOR_MAX_LEAD,
        CURSOR_MAX_LEAD
      );
      const leadY = clamp(
        (pointer.y - b.cy) * CURSOR_PARALLAX,
        -CURSOR_MAX_LEAD,
        CURSOR_MAX_LEAD
      );
      const tx = b.cx + active.offX + leadX;
      const ty = b.cy + active.offY + leadY;
      jelly.x = lerp(jelly.x, tx, WRAP_EASE);
      jelly.y = lerp(jelly.y, ty, WRAP_EASE);
      jelly.w = lerp(jelly.w, b.width + WRAP_PADDING * 2, WRAP_EASE);
      jelly.h = lerp(jelly.h, b.height + WRAP_PADDING * 2, WRAP_EASE);
      jelly.r = lerp(jelly.r, WRAP_RADIUS, WRAP_EASE);
      jelly.sx = lerp(jelly.sx, 1, 0.3);
      jelly.sy = lerp(jelly.sy, 1, 0.3);
      set.x(jelly.x);
      set.y(jelly.y);
      set.width(jelly.w);
      set.height(jelly.h);
      set.radius(jelly.r);
      set.sx(jelly.sx);
      set.sy(jelly.sy);
      set.r(0);
      set.opacity(hidden ? 0 : 1);
      set.dotOpacity(0);
    } else {
      const rotation = getAngle(vel.x, vel.y);
      const scale = getScale(vel.x, vel.y);
      jelly.x = pos.x;
      jelly.y = pos.y;
      jelly.w = lerp(jelly.w, CURSOR_DIAMETER + scale * 300, 0.4);
      jelly.h = lerp(jelly.h, CURSOR_DIAMETER, 0.4);
      jelly.r = lerp(jelly.r, CURSOR_DIAMETER / 2, 0.4);
      jelly.sx = 1 + scale;
      jelly.sy = 1 - scale * 2;
      set.x(pos.x);
      set.y(pos.y);
      set.width(jelly.w);
      set.height(jelly.h);
      set.radius(jelly.r);
      set.r(rotation);
      set.sx(jelly.sx);
      set.sy(jelly.sy);
      set.opacity(hidden ? 0 : 1);
      set.dotOpacity(hidden ? 0 : 1);
    }
  }, []);

  useEffect(() => {
    if (isMobile || disabled || reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!cursorMovedRef.current) {
        cursorMovedRef.current = true;
        setCursorMoved(true);
      }
      gsap.to(pos, {
        x: e.clientX,
        y: e.clientY,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        onUpdate: () => {
          vel.x = (e.clientX - pos.x) * 1.2;
          vel.y = (e.clientY - pos.y) * 1.2;
        },
      });

      const hide = !!(e.target as Element | null)?.closest?.(
        '[data-no-custom-cursor="true"]'
      );
      isHiddenRef.current = hide;
      document.body.style.cursor = hide ? "auto" : "";
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile, disabled, reducedMotion]);

  useEffect(() => {
    if (isMobile || disabled || reducedMotion) return;

    const acquire = (el: HTMLElement) => {
      gsap.killTweensOf(el);
      active.el = el;
      active.base = measure(el);
      active.offX = 0;
      active.offY = 0;
      jelly.x = pos.x;
      jelly.y = pos.y;
      if (movesTarget) el.style.willChange = "transform";
    };

    const release = () => {
      const el = active.el;
      if (el && movesTarget) {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.35)",
          clearProps: "transform",
          onComplete: () => {
            el.style.willChange = "";
          },
        });
      }
      active.el = null;
      active.base = null;
      active.offX = 0;
      active.offY = 0;
    };

    const onOver = (e: Event) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-no-custom-cursor="true"]')) {
        if (active.el) release();
        return;
      }
      const t = target?.closest?.(".cursor-can-hover") as HTMLElement | null;
      if (t === active.el) return;
      if (active.el) release();
      if (t) acquire(t);
    };

    const onLeave = () => {
      if (active.el) release();
    };

    const onScroll = () => {
      if (!active.el || !active.base) return;
      const r = active.el.getBoundingClientRect();
      active.base.left = r.left - active.offX;
      active.base.top = r.top - active.offY;
      active.base.width = r.width;
      active.base.height = r.height;
      active.base.cx = active.base.left + r.width / 2;
      active.base.cy = active.base.top + r.height / 2;
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (active.el) release();
    };
  }, [isMobile, disabled, reducedMotion]);

  useEffect(() => {
    if (loadingPercent !== undefined && jellyRef.current) {
      jellyRef.current.style.height = "2rem";
      jellyRef.current.style.borderRadius = "1rem";
      jellyRef.current.style.width = `${loadingPercent * 2}vw`;
    }
  }, [loadingPercent]);

  useTicker(render, isLoading || !cursorMoved || isMobile || disabled || reducedMotion);

  if (isMobile || disabled || reducedMotion) return null;

  return (
    <>
      <div
        ref={jellyRef}
        id="jelly-id"
        className={cn(
          "jelly-blob fixed left-0 top-0 border-2 border-black dark:border-white pointer-events-none will-change-transform"
        )}
        style={{
          width: CURSOR_DIAMETER,
          height: CURSOR_DIAMETER,
          borderRadius: CURSOR_DIAMETER / 2,
          boxSizing: "border-box",
          zIndex: 100,
          backdropFilter: "invert(100%)",
        }}
      />
      <div
        ref={dotRef}
        className="w-3 h-3 rounded-full fixed left-0 top-0 pointer-events-none will-change-transform"
        style={{
          opacity: 0,
          backdropFilter: "invert(100%)",
          zIndex: 101,
        }}
      />
    </>
  );
};

export default ElasticCursor;
```

### Step 5: Mount in App Root (`src/App.tsx`)

```tsx
import { ElasticCursor } from "./components/ui/ElasticCursor";

export function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Global Elastic Cursor mounted once */}
      <ElasticCursor />
      
      {/* Main page content */}
      <main>
        {/* ... */}
      </main>
    </div>
  );
}
```

### Step 6: Checklist of Elements to Tag with `.cursor-can-hover`

To ensure full magnetic snap coverage across your portfolio, apply `.cursor-can-hover` to:

- [ ] **Standard Buttons**: Wrap in `<Button>` (which auto-includes `.cursor-can-hover`) or add the class directly.
- [ ] **Navbar Links**: All `<a>` or `<NavLink>` items in the top navigation and mobile menu.
- [ ] **Social Media Icons**: Icon buttons (GitHub, LinkedIn, Twitter/X, Discord, Email).
- [ ] **Theme Toggle Button**: Dark/Light mode switch button.
- [ ] **Project Cards / External Links**: "Live Demo", "Source Code", and project preview tags.
- [ ] **Tags & Pills**: Technology badges, category filters, and skill chips.
- [ ] **Interactive Carousels**: Slider next/prev navigation arrow buttons and pagination dots.
- [ ] **Contact Email / Tel Links**: Inline mailto links and contact trigger buttons.
- [ ] **Form Submit Buttons**: Send message / submit buttons.

### Step 7: Checklist of Elements to Tag with `data-no-custom-cursor="true"`

Add `data-no-custom-cursor="true"` to any surface where a custom cursor interferes with usability:

- [ ] **Canvas Games / 3D Canvases**: Three.js viewport, WebGL canvas, or embedded mini-games where pointer locking or crosshair cursors are needed.
- [ ] **Code Editors / Interactive Terminal**: Text input areas, Monaco editor, or code playgrounds where native `text` I-beam selection is expected.
- [ ] **Drawing / Canvas Doodles**: Whiteboards or doodle pads requiring `crosshair`.
- [ ] **Floating Chat Widgets**: Complex nested chat popovers or user lists.
