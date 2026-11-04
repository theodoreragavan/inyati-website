import { describe, it } from 'node:test';
import assert from 'node:assert';
import { calculateScrollProgress, lerp, getScrollPhase } from '../src/utils/scrollLerp.ts';

describe('Scroll Lerp Engine', () => {
  it('calculates 0 progress when container top is at or above viewport top', () => {
    const p = calculateScrollProgress(0, 3000, 1000);
    assert.ok(Math.abs(p - 0) < 0.01, `Expected ~0, got ${p}`);
  });

  it('calculates 1.0 progress when container has scrolled past its scrollable track', () => {
    const p = calculateScrollProgress(-2000, 3000, 1000);
    assert.ok(Math.abs(p - 1.0) < 0.01, `Expected ~1.0, got ${p}`);
  });

  it('clamps progress strictly between 0 and 1', () => {
    assert.strictEqual(calculateScrollProgress(500, 3000, 1000), 0);
    assert.strictEqual(calculateScrollProgress(-3500, 3000, 1000), 1);
  });

  it('smoothly interpolates using lerp factor', () => {
    assert.ok(Math.abs(lerp(0, 100, 0.1) - 10) < 0.001);
    assert.ok(Math.abs(lerp(10, 100, 0.5) - 55) < 0.001);
  });

  it('identifies correct narrative phases across scroll range', () => {
    assert.strictEqual(getScrollPhase(0.1).phaseId, 'draft');
    assert.strictEqual(getScrollPhase(0.45).phaseId, 'structural');
    assert.strictEqual(getScrollPhase(0.85).phaseId, 'turnkey');
  });

  it('provides complete narrative metadata in each phase', () => {
    const phase1 = getScrollPhase(0.1);
    assert.strictEqual(phase1.phaseNumber, '01');
    assert.strictEqual(phase1.title, 'The Draft (1:100 Model)');
    assert.strictEqual(phase1.scaleLabel, '1:100 Atelier Card');

    const phase2 = getScrollPhase(0.5);
    assert.strictEqual(phase2.phaseNumber, '02');
    assert.strictEqual(phase2.title, 'Structural Core & Amber Wave');

    const phase3 = getScrollPhase(0.95);
    assert.strictEqual(phase3.phaseNumber, '03');
    assert.strictEqual(phase3.title, 'Turnkey Handover (1:1 Scale)');
  });
});
