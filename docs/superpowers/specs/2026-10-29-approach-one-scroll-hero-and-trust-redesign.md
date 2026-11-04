# Design Document: Approach 1 — Scroll-Activated Hillside Hero & Authentic Trust Redesign

**Project:** Inyati Turnkey Construction & Maintenance (Pty) Ltd  
**Document Path:** `docs/superpowers/specs/2026-10-29-approach-one-scroll-hero-and-trust-redesign.md`  
**Date:** 2026-10-29  
**Status:** Pending Human Approval (Brainstorming Phase)

---

## 1. Intent & The Why

### Why We Are Making This Change
The existing website fell into the "AI-generated SaaS" pattern: dark `#0B0F19` canvas, identical rounded cards with glowing borders, tracked-out uppercase eyebrow badges, and robotic labels ("Dual-Engine Interactive Experience", "Card Model v6 Engine"). 

Furthermore, the 3D model required users to scrub a slider control manually in a bottom dock rather than responding to natural page scrolling—which lost the organic wonder of the viral YouTube demo (06:10–07:00 in `https://youtu.be/UTCPqJZFg04`) and `https://sam1983aing.github.io/flat-to-3d/`.

### What Success Looks Like
When a prospective client in Cape Town, Johannesburg, or Limpopo lands on the site:
1. **Immediate Hook:** Scrolling down immediately begins transforming a 1:100 white card hillside model on an architect's cutting mat into a finished 1:1 luxury turnkey home with board-marked concrete, natural honey oak, and sliding glass doors that open as the camera reaches eye-level.
2. **Honesty & Trust:** The site breathes real South African craftsmanship—warm architectural earth tones (`#FDFBF7`, warm stone, timber, sunrise amber), personal trade heritage (from Durban waterproofing roots with Yathin's father to 20 years leading his JHB team and expanding to Burgundy Estate CPT), clear PIRB licensing, OUTsurance public liability, and a direct line to Yathin Maharaj (`0760887418`).

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Scroll-Driven Hero:** Wrap the Three.js hillside house in a `300vh` sticky scroll track. Window scroll directly drives the 0.00 -> 1.00 transformation progress with silky linear interpolation (`lerp`).
- **Story Overlays in Hero:** As the user scrolls, provide elegant, minimal floating narrative checkpoints:
  - *0% – 25%:* **01 / The Draft** — 1:100 White card study model & hillside contours on drafting desk.
  - *25% – 60%:* **02 / Structural Integrity** — Foundation trenching & amber scan converting card into reinforced concrete.
  - *60% – 100%:* **03 / Turnkey Handover** — Board-marked concrete, natural oak, solar glass, and patio doors sliding open.
- **Warm, Authentic Aesthetic:** Shift the entire design from generic dark-mode crypto/SaaS to an architectural tactile palette:
  - Canvas: Warm bone / natural limestone `#FBF9F5` and warm parchment `#F4EFE6`.
  - Contrast & Structure: Deep iron slate `#181E24` and charcoal timber `#242D35`.
  - Brand Amber: Inyati Sunrise Gold `#D97706` / `#B45309` (from the flyer's African sunrise).
  - Trust Green: WhatsApp emerald `#16A34A` for high-visibility direct contact.
- **Eliminate AI Cliches:**
  - No tracked all-caps badges over every card.
  - No arbitrary gradient text on single words.
  - No generic tech badges or "engine" jargon.
  - Replace with genuine credentials: PIRB Plumbing Registration, OUTsurance Public Liability Guarantee, 16+ Years Experience, Fixed-Price Quotes, 20-Year In-House Artisan Crew.

### Non-Goals
- Changing the legal entity name or contact details (`Inyati Turnkey Construction and Maintenance (Pty) Ltd`, `0760887418`, Burgundy Estate, Western Cape).
- Adding heavy external 3D asset downloads (GLTF/OBJ) that degrade mobile loading speeds; keep Three.js procedural geometries with fast zero-download startup.

### Anti-Goals
- Jerky scroll-jacking that locks the user's browser.
- Complex desktop-only controls that obstruct mobile visitors.
- AI-slop corporate copywriting.

---

## 3. Approaches Considered & Selected

1. **Approach 1: Full Scrollytelling Pinned Stage (Selected)**
   - 300vh sticky track, direct wheel/touch scroll driving the camera dive and hillside transformation, seamless continuation into the core content.
   - *Trade-off:* Requires 300vh scroll height in hero, but delivers the exact viral wow-factor of the demo video.
2. **Approach 2: Split-Screen Scroll Scrub**
   - Left column text scrolling while right column stays fixed.
   - *Trade-off:* Feels clinical like developer documentation rather than a grand architectural reveal.
3. **Approach 3: Modal Interactive 3D Viewer**
   - *Trade-off:* Hides the best feature behind a button click.

---

## 4. Technical Architecture for Approach 1

### A. Scrollytelling Scroll Hook
- Component `HeroScrollStage.tsx`:
  - Outer container: `h-[300vh] relative`.
  - Sticky viewport: `sticky top-0 h-screen w-full overflow-hidden`.
  - IntersectionObserver + `window.addEventListener('scroll')` with `requestAnimationFrame` and dampening (`lerp(current, target, 0.08)`).
  - Dynamic scroll progress `0.0 -> 1.0` passed directly to `FlatTo3DCanvas`.
  - Progress indicator and phase markers positioned unobtrusively on the left or bottom.
  - Floating direct WhatsApp & Site Consultation buttons accessible at all scroll depths.

### B. FlatTo3DCanvas Update
- Accepts `scrollProgress?: number` as a primary control prop.
- Smoothly rotates camera from `(14, 18, 22)` down to eye-level `(4.5, 0.8, 6.2)`.
- Updates amber scan radius from `0` to `26` units.
- Glides the living room sliding glass doors open from `0.75` to `1.00` progress.
- Cleanly updates ambient desk lamp down to 0 while daylight sun increases to full intensity.

### C. Site-Wide Trust & Human Personality Overhaul
- **Typography:** Architectural serif display (`Newsreader` or clean editorial serif) paired with crisp geometric sans for specs.
- **Copy:** Yathin Maharaj's authentic voice throughout:
  - "My father taught me roofing and waterproofing in Durban; for 20 years I ran our construction crews across Johannesburg before expanding to Cape Town. We don't cut corners, and we don't pass off subcontractors as our own."
- **Interactive Before & After Widget:** Kept intact with refreshed natural architectural palette and real project details.
- **Regional Footprint:** Clear interactive map showing Western Cape (Burgundy Estate HQ, Atlantic Seaboard, Southern Suburbs) and Gauteng (Sandton, Midrand, Centurion, Pretoria, Limpopo).

---

## 5. Builder Check (Self-Audit)
- **Scroll Pacing:** 300vh chosen so the transformation feels responsive without tiring the thumb on mobile devices.
- **Reduced Motion:** If `prefers-reduced-motion` is active, the model renders at the completed state (`1.0`) with standard page scroll.
- **Mobile Performance:** Three.js pixel ratio clamped to `min(window.devicePixelRatio, 1.5)` on mobile to ensure 60fps rendering without heat or battery drain.

---

## 6. Next Steps
Upon human approval of this design document, immediately invoke `.skills/writing-plans/SKILL.md` to create the atomic task plan with tests and verification steps before implementing.
