import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateCardModelTransform,
  calculatePartEntranceTransition,
  calculatePartMaterialBlend,
} from '../src/utils/flatTo3dCalc.ts';
import { getHillsideHouseParts } from '../src/utils/hillsideHouseGeometry.ts';

const EXPECTED_THREEJS_SKILLS = [
  'threejs-skills',
  'threejs-fundamentals',
  'threejs-geometry',
  'threejs-materials',
  'threejs-lighting',
  'threejs-textures',
  'threejs-animation',
  'threejs-loaders',
  'threejs-shaders',
  'threejs-postprocessing',
  'threejs-interaction',
  'threejs-performance',
  'threejs-react-three-fiber',
  'threejs-asset-pipeline',
  'threejs-sky-atmosphere-and-haze',
  'threejs-ambient-contact-shading',
  'threejs-scalable-real-time-shadows',
  'threejs-procedural-vegetation',
  'threejs-procedural-buildings-and-cities',
];

describe('Three.js Skills Installation & Adaptation for Gemini in Google AI Studio', () => {
  test('installs all 18 threejs topic skills plus master threejs-skills router in .skills/', () => {
    for (const skillName of EXPECTED_THREEJS_SKILLS) {
      const skillPath = path.resolve(process.cwd(), '.skills', skillName, 'SKILL.md');
      assert.ok(fs.existsSync(skillPath), `Missing skill file: ${skillPath}`);
      const content = fs.readFileSync(skillPath, 'utf-8');
      assert.ok(
        content.includes('Google AI Studio') && content.includes('Gemini'),
        `Skill ${skillName} must be adapted for Gemini in Google AI Studio`
      );
    }
  });
});

describe('Scroll-Triggered Entrance Transitions & Phase 2/3 3D Model Enhancements', () => {
  test('computes staggered scroll-triggered entrance transitions with ease-out deceleration', () => {
    const parts = getHillsideHouseParts();
    const footingPart = parts.find((p) => p.category === 'footing')!;
    const roofPart = parts.find((p) => p.category === 'roof')!;
    const furnPart = parts.find((p) => p.category === 'furn')!;

    // At initial entrance (scrollProgress = 0, entranceProgress = 0.25), foundation is further settled than roof/furniture
    const fState = calculatePartEntranceTransition(footingPart.phase, 0.25, 0.0, false);
    const rState = calculatePartEntranceTransition(roofPart.phase, 0.25, 0.0, false);
    const uState = calculatePartEntranceTransition(furnPart.phase, 0.25, 0.0, false);

    assert.ok(fState.opacity > rState.opacity, 'Lower architectural phase (footing) should enter before roof');
    assert.ok(rState.opacity >= uState.opacity, 'Roof should enter before interior furniture');
    assert.ok(rState.yOffset > fState.yOffset, 'Unsettled upper parts should have positive vertical entrance lift');

    // Once entrance completes (entranceProgress = 1.0), all parts are settled at yOffset = 0 and scale = 1
    const settledRoof = calculatePartEntranceTransition(roofPart.phase, 1.0, 0.0, false);
    assert.equal(settledRoof.opacity, 1);
    assert.ok(Math.abs(settledRoof.yOffset) < 0.001);
    assert.ok(Math.abs(settledRoof.scale - 1.0) < 0.001);
  });

  test('respects prefers-reduced-motion by eliminating spatial y-offset while preserving state', () => {
    const reduced = calculatePartEntranceTransition(6, 0.35, 0.2, true);
    assert.equal(reduced.yOffset, 0, 'Reduced motion must not apply vertical spatial displacement');
    assert.equal(reduced.scale, 1, 'Reduced motion must keep scale at 1');
    assert.ok(reduced.opacity > 0 && reduced.opacity <= 1);
  });

  test('activates Amber Turn in Section 2 (progress = 0.50) with radial wave material conversion', () => {
    const midSection2 = calculateCardModelTransform(0.5);
    assert.ok(midSection2.scanRadius > 8, `Expected active scanRadius > 8m at p=0.50, got ${midSection2.scanRadius}`);
    assert.ok(midSection2.realRatio > 0.25, `Expected realRatio > 0.25 at p=0.50, got ${midSection2.realRatio}`);
    assert.ok(midSection2.interiorGlowIntensity > 0, 'Interior warm lighting should begin glowing during Section 2');

    // Parts near the scan center (x=11, z=-2) convert to real material before peripheral parts
    const centerBlend = calculatePartMaterialBlend(11, -2, 6, 0.5);
    const edgeBlend = calculatePartMaterialBlend(25, 3.5, 6, 0.5);
    assert.ok(
      centerBlend.showReal && !centerBlend.showCard,
      'Part inside the amber scan radius at p=0.50 should display real material without card Z-fighting'
    );
    assert.ok(
      edgeBlend.showCard && !edgeBlend.showReal,
      'Part outside the amber scan radius at p=0.50 should still display card material'
    );
  });

  test('completes Section 3 (progress = 0.95) with full 1:1 materials, warm interior glow, and open sliding doors', () => {
    const section3 = calculateCardModelTransform(0.95);
    assert.equal(section3.realRatio, 1.0);
    assert.equal(section3.cardRatio, 0.0);
    assert.ok(section3.doorOpenRatio >= 0.9, `Expected sliding doors open in Section 3, got ${section3.doorOpenRatio}`);
    assert.ok(section3.interiorGlowIntensity >= 1.5, 'Section 3 walk-in must have warm interior illumination');
  });
});
