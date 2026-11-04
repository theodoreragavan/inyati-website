import { describe, it } from 'node:test';
import assert from 'node:assert';
import { getScrollPhase } from '../src/utils/scrollLerp.ts';

describe('Hero Phase Story Mapping', () => {
  it('maps 0-30% to The Draft 1:100 Model', () => {
    const phase = getScrollPhase(0.15);
    assert.strictEqual(phase.phaseNumber, '01');
    assert.ok(phase.title.includes('Draft'));
    assert.strictEqual(phase.scaleLabel, '1:100 Atelier Card');
  });

  it('maps 30-70% to Structural Core & Amber Wave', () => {
    const phase = getScrollPhase(0.5);
    assert.strictEqual(phase.phaseNumber, '02');
    assert.ok(phase.title.includes('Structural'));
    assert.ok(phase.keyFeature.includes('Foundation'));
  });

  it('maps 70-100% to Turnkey Handover & Sliding Doors', () => {
    const phase = getScrollPhase(0.9);
    assert.strictEqual(phase.phaseNumber, '03');
    assert.ok(phase.title.includes('Turnkey'));
    assert.strictEqual(phase.scaleLabel, '1:1 Built Reality');
  });
});
