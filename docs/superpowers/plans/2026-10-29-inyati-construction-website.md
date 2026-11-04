# Inyati Turnkey Construction & Maintenance Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade, high-converting website for Inyati Turnkey Construction & Maintenance (Pty) Ltd featuring a full-screen ambient video hero with blueprint overlay, an interactive Before & After transformation widget, and a direct WhatsApp lead conversion funnel.

**Architecture:** Component-driven React 19 SPA with TypeScript and Tailwind CSS v4. Data layers and business logic (WhatsApp deep-link generation, plan review routing, project filters, before/after transformations) are strictly separated into testable pure modules in `src/data/` and `src/utils/`, while interactive UI components reside in `src/components/`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, Lucide React, Motion, Node test runner (`node:test` + `node:assert`).

**Spec:** `/.aistudio/artifacts/brain/da586076-972b-4577-9705-ad5f9e8a448a/implementation_plan.md`

## Global Constraints
- Company legal name: `Inyati Turnkey Construction and Maintenance (Pty) Ltd`
- Founder: Yathin Maharaj
- Direct Phone: `0760887418` (international format `+27760887418`)
- Email: `inyatiprojects06@gmail.com`
- Physical Address: Burgundy Luxury Apartments, Viridian Street, Burgundy Estate, Western Cape
- Licenses: PIRB registered, NHBRC enrollment in progress, OUTsurance public liability
- Color System: Sunrise Amber (`#F59E0B`/`#D97706`), Deep Onyx (`#0B0F19`), Blueprint Slate (`#1E293B`), Sandstone Neutral (`#F8FAFC`), Safety Orange (`#EA580C`), WhatsApp Green (`#22C55E`).

## Review Focus
1. WhatsApp pre-formatted URL encoding handles special characters, build types, and locations seamlessly without breaking query params.
2. Before & After slider touch/drag events constrain boundaries strictly between 0% and 100% on mobile and desktop without viewport jank.
3. Consultation booking validation requires valid South African phone number format (`07...` or `+27...`) or email.
4. Ambient hero video handles autoplay restrictions gracefully with seamless fallback visuals and blueprint canvas overlay.
5. Project filter accurately categorizes projects across Residential, Commercial, Roofing/Waterproofing, and Finishes.

---

### Task 1: Domain Types and Content Model

**Files:**
- Create: `src/types/construction.ts`
- Create: `src/data/inyatiContent.ts`
- Test: `tests/inyatiContent.test.ts`

**Interfaces:**
- Produces: `ServiceItem`, `TransformationProject`, `ProjectShowcase`, `CompanyInfo`, `inyatiCompanyInfo`, `inyatiServices`, `inyatiTransformations`, `inyatiProjects`.

- [ ] **Step 1: Write the failing test**

```typescript
// tests/inyatiContent.test.ts
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { inyatiCompanyInfo, inyatiServices, inyatiTransformations } from '../src/data/inyatiContent.ts';

describe('Inyati Company Data Integrity', () => {
  test('contains correct legal entity and contact info', () => {
    assert.equal(inyatiCompanyInfo.legalName, 'Inyati Turnkey Construction and Maintenance (Pty) Ltd');
    assert.equal(inyatiCompanyInfo.founder, 'Yathin Maharaj');
    assert.equal(inyatiCompanyInfo.phone, '0760887418');
    assert.equal(inyatiCompanyInfo.whatsappNumber, '27760887418');
    assert.equal(inyatiCompanyInfo.establishedYear, 2008);
  });

  test('has core services with turnkey foundation-to-roof scope', () => {
    assert.ok(inyatiServices.length >= 5);
    const hasTurnkey = inyatiServices.some(s => s.id === 'turnkey-residential');
    const hasRoofing = inyatiServices.some(s => s.id === 'roofing-waterproofing');
    assert.ok(hasTurnkey, 'must have turnkey residential service');
    assert.ok(hasRoofing, 'must have heritage roofing/waterproofing service');
  });

  test('has before-and-after transformation projects with valid spec data', () => {
    assert.ok(inyatiTransformations.length >= 3);
    for (const t of inyatiTransformations) {
      assert.ok(t.title && t.beforeImage && t.afterImage);
      assert.ok(t.location && t.timeline);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
Run: `npx tsx --test tests/inyatiContent.test.ts`
Expected: FAIL with module not found or missing exports.

- [ ] **Step 3: Implement `src/types/construction.ts` and `src/data/inyatiContent.ts`**
Implement complete TypeScript definitions and comprehensive Inyati company data, services, credentials, before/after transformations, and projects.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx tsx --test tests/inyatiContent.test.ts`
Expected: PASS with 3 tests passing.

---

### Task 2: WhatsApp Deep-Link and Lead Routing Utilities

**Files:**
- Create: `src/utils/whatsapp.ts`
- Test: `tests/whatsapp.test.ts`

**Interfaces:**
- Produces: `generateWhatsAppUrl(options: WhatsAppUrlOptions): string`
- Produces: `formatPhoneNumber(phone: string): string`

- [ ] **Step 1: Write the failing test**

```typescript
// tests/whatsapp.test.ts
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { generateWhatsAppUrl, formatPhoneNumber } from '../src/utils/whatsapp.ts';

describe('WhatsApp Link Utilities', () => {
  test('formats phone number into international E.164 clean format', () => {
    assert.equal(formatPhoneNumber('0760887418'), '27760887418');
    assert.equal(formatPhoneNumber('+27 76 088 7418'), '27760887418');
  });

  test('generates valid WhatsApp chat URL with customized pre-filled message', () => {
    const url = generateWhatsAppUrl({
      phone: '27760887418',
      clientName: 'Sarah Jenkins',
      service: 'Residential Home Build',
      location: 'Burgundy Estate',
      hasPlans: true,
    });

    assert.ok(url.startsWith('https://wa.me/27760887418?text='));
    assert.ok(url.includes(encodeURIComponent('Sarah Jenkins')));
    assert.ok(url.includes(encodeURIComponent('Residential Home Build')));
    assert.ok(url.includes(encodeURIComponent('Burgundy Estate')));
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
Run: `npx tsx --test tests/whatsapp.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `src/utils/whatsapp.ts`**
Implement clean URI encoding, greeting personalization, and phone formatting.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx tsx --test tests/whatsapp.test.ts`
Expected: PASS with 2 tests passing.

---

### Task 3: Interactive Before & After Transformation Widget

**Files:**
- Create: `src/components/BeforeAfterSlider.tsx`
- Test: `tests/beforeAfterSlider.test.ts`

**Interfaces:**
- Consumes: `inyatiTransformations` from `src/data/inyatiContent.ts`, `generateWhatsAppUrl` from `src/utils/whatsapp.ts`.
- Produces: `<BeforeAfterSlider />` React component with slider drag controls, touch handling, project selector, and spec badges.

- [ ] **Step 1: Write the failing test**

```typescript
// tests/beforeAfterSlider.test.ts
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { clampSliderPosition } from '../src/components/BeforeAfterSlider.tsx';

describe('Before & After Position Calculations', () => {
  test('clamps slider percentage strictly between 0 and 100', () => {
    assert.equal(clampSliderPosition(-10), 0);
    assert.equal(clampSliderPosition(120), 100);
    assert.equal(clampSliderPosition(45.6), 45.6);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
Run: `npx tsx --test tests/beforeAfterSlider.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `src/components/BeforeAfterSlider.tsx`**
Build interactive split slider with smooth drag control, touch listeners, mobile optimization, project tab switcher, and before/after tags.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx tsx --test tests/beforeAfterSlider.test.ts`
Expected: PASS.

---

### Task 4: Cinematic Video Hero & Navigation Header

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: `inyatiCompanyInfo` from `src/data/inyatiContent.ts`, `generateWhatsAppUrl` from `src/utils/whatsapp.ts`.
- Produces: `<Header />` with brand logo, direct call, WhatsApp quick action; `<Hero />` with ambient construction video, blueprint overlay grid, and CTAs.

- [ ] **Step 1: Implement `src/components/Header.tsx`**
Persistent sticky header with Inyati logo, quick phone dial (`076 088 7418`), direct WhatsApp button, and smooth anchor navigation links.

- [ ] **Step 2: Implement `src/components/Hero.tsx`**
Full-screen responsive hero with high-quality looping construction background, architectural blueprint grid canvas overlay, trust badges (PIRB, OUTsurance, 16+ Years), and instant conversion buttons.

---

### Task 5: Services Matrix, 5-Step Turnkey Process, and Regional Hubs

**Files:**
- Create: `src/components/ServicesSection.tsx`
- Create: `src/components/TurnkeyProcess.tsx`
- Create: `src/components/RegionalCoverage.tsx`

**Interfaces:**
- Consumes: `inyatiServices`, `inyatiProcessSteps`, `inyatiRegions` from `src/data/inyatiContent.ts`.
- Produces: Modular presentation sections showcasing Inyati's foundation-to-roof capabilities and Cape Town / Gauteng presence.

- [ ] **Step 1: Implement `ServicesSection.tsx`**
Interactive service cards with expandable specifications, turnkey indicators, and direct WhatsApp quote inquiries.

- [ ] **Step 2: Implement `TurnkeyProcess.tsx`**
Visual timeline detailing the 5 stages from Plan Review & Architectural Support to Final Handover & Warranty.

- [ ] **Step 3: Implement `RegionalCoverage.tsx`**
Interactive dual-hub display demonstrating operational coverage in Western Cape and Gauteng/Limpopo.

---

### Task 6: Portfolio Showcase, Yathin Story, Consultation Modal, and Footer

**Files:**
- Create: `src/components/PortfolioGallery.tsx`
- Create: `src/components/AboutSection.tsx`
- Create: `src/components/ConsultationModal.tsx`
- Create: `src/components/Footer.tsx`

**Interfaces:**
- Consumes: `inyatiProjects`, `inyatiCompanyInfo`, `generateWhatsAppUrl`.
- Produces: Complete project portfolio with filter chips, founder backstory, interactive consultation form with WhatsApp submission, and compliant legal footer.

- [ ] **Step 1: Implement `PortfolioGallery.tsx`**
Filterable project gallery (Residential, Commercial, Roofing, Finishes) with specs and WhatsApp inquiry buttons.

- [ ] **Step 2: Implement `AboutSection.tsx`**
Founder biography highlighting Yathin Maharaj's 16-year track record from Durban waterproofing to Johannesburg contracting and Cape Town expansion.

- [ ] **Step 3: Implement `ConsultationModal.tsx`**
Modal allowing clients to select build type, enter project location, indicate if they have plans or need an architect, and generate pre-filled WhatsApp link or form request.

- [ ] **Step 4: Implement `Footer.tsx`**
Legal disclosures, PIRB registration, OUTsurance details, physical address at Burgundy Estate, hours, and copyright.

---

### Task 7: App Integration, Styling Polish, and Verification

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/index.css`
- Run: `npm run lint` & `compile_applet`

- [ ] **Step 1: Integrate all components in `src/App.tsx`**
Assemble all sections, attach floating WhatsApp button, handle modal state, and ensure smooth scrolling.

- [ ] **Step 2: Run all unit tests**
Run: `npx tsx --test tests/**/*.test.ts`
Expected: ALL PASS.

- [ ] **Step 3: Run TypeScript compiler and compile applet**
Run: `npm run lint` and `compile_applet`
Expected: SUCCESS with zero errors.
