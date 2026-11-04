# Approach 1: Scroll-Activated Hillside Hero & Authentic Trust Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the homepage hero into an organic 300vh scroll-activated Three.js hillside house experience (based on 06:10–07:00 in `https://youtu.be/UTCPqJZFg04`) and replace generic AI-SaaS clichés with warm, authentic South African craftsmanship that drives direct WhatsApp conversions.

**Architecture:** A 300vh sticky container wraps the full-bleed Three.js WebGL viewport. Native window scroll is mapped via lerp damping (`lerp(current, target, 0.08)`) to drive camera trajectory, amber scan wave, and living room sliding door animation. As the user scrolls, floating architectural story cards explain the progression (01 Draft -> 02 Structural -> 03 Turnkey). The entire site theme transitions from dark tech-SaaS to warm architectural limestone, iron slate, and African sunrise amber, centering Yathin Maharaj's 16+ years of honest trade history and fixed-price guarantees.

**Tech Stack:** React 19, Vite 8, Three.js 0.180, Tailwind CSS v4, TypeScript 5.8, Vitest for TDD.

**Spec:** `docs/superpowers/specs/2026-10-29-approach-one-scroll-hero-and-trust-redesign.md`

## Global Constraints
- Company legal name: `Inyati Turnkey Construction and Maintenance (Pty) Ltd`
- Founder: Yathin Maharaj
- Phone: `0760887418` (`+27 76 088 7418`)
- WhatsApp format: `https://wa.me/27760887418?text=...`
- Physical address: Burgundy Luxury Apartments, Viridian Street, Burgundy Estate, Western Cape
- Core colors: Limestone `#FBF9F5`, Warm Slate `#181E24`, Inyati Sunrise Amber `#D97706` / `#F59E0B`, Trust Green `#16A34A`
- Zero external 3D asset downloads (all Three.js geometries and procedural textures generated in code for instant 60fps load).
- All TDD test suites must pass before and after each task.

## Review Focus
1. Window scroll calculation when resized or scrolled rapidly (must clamp between 0.00 and 1.00 smoothly).
2. Mobile touch scrolling smoothness (passive scroll listener with requestAnimationFrame, no scroll-jacking).
3. Low-end device / software WebGL detection (fallback to simplified lighting and shadows).
4. Direct WhatsApp link integrity across all conversion trigger buttons.
5. Reduced motion accessibility (prefers-reduced-motion renders fully completed 1:1 turnkey home).

---

### Task 1: Scrollytelling Damping & Scroll Calculation Engine

**Files:**
- Create: `src/utils/scrollLerp.ts`
- Test: `tests/scrollLerp.test.ts`

**Interfaces:**
- Consumes: Raw scroll offsets and bounding rectangle heights.
- Produces: `calculateScrollProgress(containerTop: number, containerHeight: number, viewportHeight: number): number`, `lerp(start: number, end: number, factor: number): number`, `getScrollPhase(progress: number): ScrollPhaseInfo`.

- [ ] **Step 1: Write the failing tests**

```typescript
// tests/scrollLerp.test.ts
import { describe, it, expect } from 'vitest';
import { calculateScrollProgress, lerp, getScrollPhase } from '../src/utils/scrollLerp.ts';

describe('Scroll Lerp Engine', () => {
  it('calculates 0 progress when container top is at viewport top', () => {
    expect(calculateScrollProgress(0, 3000, 1000)).toBeCloseTo(0, 2);
  });

  it('calculates 1.0 progress when container has scrolled past its scrollable track', () => {
    expect(calculateScrollProgress(-2000, 3000, 1000)).toBeCloseTo(1.0, 2);
  });

  it('clamps progress strictly between 0 and 1', () => {
    expect(calculateScrollProgress(500, 3000, 1000)).toBe(0);
    expect(calculateScrollProgress(-3500, 3000, 1000)).toBe(1);
  });

  it('smoothly interpolates using lerp factor', () => {
    expect(lerp(0, 100, 0.1)).toBeCloseTo(10, 5);
    expect(lerp(10, 100, 0.5)).toBeCloseTo(55, 5);
  });

  it('identifies correct narrative phases across scroll range', () => {
    expect(getScrollPhase(0.1).phaseId).toBe('draft');
    expect(getScrollPhase(0.45).phaseId).toBe('structural');
    expect(getScrollPhase(0.85).phaseId).toBe('turnkey');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/scrollLerp.test.ts`
Expected: FAIL (cannot find module `src/utils/scrollLerp.ts`)

- [ ] **Step 3: Implement `src/utils/scrollLerp.ts`**

Implement `calculateScrollProgress`, `lerp`, and `getScrollPhase` with type safety and narrative phase labels ("The Draft", "Structural Core", "Turnkey Handover").

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/scrollLerp.test.ts`
Expected: PASS

- [ ] **Step 5: Verify build state**

Run: `npx tsc --noEmit`

---

### Task 2: 300vh Scroll-Activated Hero Stage Component

**Files:**
- Create: `src/components/HeroScrollStage.tsx`
- Modify: `src/components/Hero.tsx`
- Test: `tests/heroScrollStage.test.ts`

**Interfaces:**
- Consumes: `calculateScrollProgress`, `lerp`, `getScrollPhase`, `FlatTo3DCanvas`.
- Produces: `HeroScrollStage` React component with sticky full-height viewport, story overlay cards, and floating WhatsApp/Quote fast actions.

- [ ] **Step 1: Write the failing test for HeroScrollStage phase mapping**

```typescript
// tests/heroScrollStage.test.ts
import { describe, it, expect } from 'vitest';
import { getScrollPhase } from '../src/utils/scrollLerp.ts';

describe('Hero Phase Story Mapping', () => {
  it('maps 0-30% to The Draft 1:100 Model', () => {
    const phase = getScrollPhase(0.15);
    expect(phase.phaseNumber).toBe('01');
    expect(phase.title).toContain('Draft');
  });

  it('maps 30-70% to Structural Core & Amber Scan', () => {
    const phase = getScrollPhase(0.5);
    expect(phase.phaseNumber).toBe('02');
    expect(phase.title).toContain('Structural');
  });

  it('maps 70-100% to Turnkey Handover & Sliding Doors', () => {
    const phase = getScrollPhase(0.9);
    expect(phase.phaseNumber).toBe('03');
    expect(phase.title).toContain('Turnkey');
  });
});
```

- [ ] **Step 2: Run test to verify it fails/passes**

Run: `npm test tests/heroScrollStage.test.ts`

- [ ] **Step 3: Implement `src/components/HeroScrollStage.tsx`**

Implement `HeroScrollStage`:
- 300vh container with `sticky top-0 h-screen w-full`.
- Window scroll listener with `requestAnimationFrame` and `lerp` smoothing.
- Story milestone narrative cards in top-left overlay.
- Real-time scroll indicator on right side.
- Unobtrusive floating conversion pill with Yathin's direct WhatsApp (`+27 76 088 7418`) and Consultation Booking button.
- Clean transition at the bottom of 300vh into the main homepage content.

- [ ] **Step 4: Update `src/components/Hero.tsx`**

Integrate `HeroScrollStage` as the primary hero experience, preserving the secondary ambient video modal if desired.

- [ ] **Step 5: Verify build state**

Run: `npx tsc --noEmit && npm test`

---

### Task 3: FlatTo3DCanvas Scroll Prop & Visual Polish

**Files:**
- Modify: `src/components/FlatTo3DCanvas.tsx`
- Test: `tests/flatTo3dCalc.test.ts`

**Interfaces:**
- Consumes: `scrollProgress?: number`, `isScrollControlled?: boolean`.
- Produces: Updated `FlatTo3DCanvas` that smoothly listens to scroll updates, moves camera dynamically, animates sliding doors, and supports both scroll-driven and manual scrub.

- [ ] **Step 1: Write regression test in `tests/flatTo3dCalc.test.ts`**

Verify camera trajectory values and door slide offsets at key scroll checkpoints (0.0, 0.5, 0.75, 1.0).

- [ ] **Step 2: Run tests**

Run: `npm test tests/flatTo3dCalc.test.ts`

- [ ] **Step 3: Update `src/components/FlatTo3DCanvas.tsx`**

Update `FlatTo3DCanvas` to:
- Accept `scrollProgress?: number` prop.
- When `scrollProgress` changes, update internal progress state smoothly without stutter.
- Make the bottom manual dock collapsable or hidden by default when controlled via page scroll, giving full visual focus to the architecture.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`

---

### Task 4: Authentic South African Trust & Warm Architectural Styling

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/components/AboutSection.tsx`
- Modify: `src/components/ServicesSection.tsx`
- Modify: `src/components/TurnkeyProcess.tsx`
- Create: `src/components/TrustBanner.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `inyatiCompanyInfo` from `src/data/inyatiContent.ts`.
- Produces: Warm limestone, iron slate, and sunrise amber design with honest builder credentials (PIRB registration, OUTsurance R5M public liability, fixed price guarantee, Yathin's 16-year personal story).

- [ ] **Step 1: Write test for trust credentials in `tests/trustBanner.test.ts`**

```typescript
// tests/trustBanner.test.ts
import { describe, it, expect } from 'vitest';
import { inyatiCompanyInfo } from '../src/data/inyatiContent.ts';

describe('Trust Credentials Verification', () => {
  it('includes PIRB registration and OUTsurance public liability', () => {
    expect(inyatiCompanyInfo.licensing.pirbRegistered).toBe(true);
    expect(inyatiCompanyInfo.licensing.outsuranceCover).toBe(true);
  });

  it('contains the genuine Durban and Johannesburg founder heritage', () => {
    expect(inyatiCompanyInfo.founderStory.experienceYears).toBeGreaterThanOrEqual(16);
    expect(inyatiCompanyInfo.founderStory.roots).toContain('Durban');
    expect(inyatiCompanyInfo.founderStory.roots).toContain('Johannesburg');
  });
});
```

- [ ] **Step 2: Run test to verify it passes**

Run: `npm test tests/trustBanner.test.ts`

- [ ] **Step 3: Create `src/components/TrustBanner.tsx`**

Create `TrustBanner` displaying the 4 core trust pillars:
1. **Fixed-Price Guarantee** — Itemized transparent BOQ without hidden surprises.
2. **PIRB Plumbing & NHBRC Compliance** — Fully certified compliance and builder's warranty.
3. **R5,000,000 OUTsurance Public Liability** — Comprehensive site and structural insurance.
4. **Direct Line to Master Builder** — No sales reps; direct daily communication with Yathin Maharaj.

- [ ] **Step 4: Restyle `Header.tsx`, `AboutSection.tsx`, `ServicesSection.tsx`, and `TurnkeyProcess.tsx`**

Eliminate generic dark SaaS AI cards and replace with warm, tactile architectural styling, authentic quotes, and honest photography.

- [ ] **Step 5: Run tests and lint**

Run: `npm test && npx tsc --noEmit`

---

### Task 5: Full SPA Assembly, Verification & Build

**Files:**
- Modify: `src/App.tsx`
- Modify: `index.html`

- [ ] **Step 1: Assemble all sections in `src/App.tsx`**

Wire the 300vh `HeroScrollStage`, `TrustBanner`, `BeforeAfterSlider`, `ServicesSection`, `TurnkeyProcess`, `RegionalCoverage`, `PortfolioGallery`, `AboutSection`, `ConsultationModal`, and `Footer`.

- [ ] **Step 2: Run complete test suite**

Run: `npm test`
Expected: All test suites PASS (18+ tests passing).

- [ ] **Step 3: Run applet compiler**

Run: `compile_applet`
Expected: Build succeeds with 0 errors.
