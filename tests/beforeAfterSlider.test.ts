import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { clampSliderPosition } from '../src/components/BeforeAfterSlider.tsx';

describe('Before & After Position Calculations', () => {
  test('clamps slider percentage strictly between 0 and 100', () => {
    assert.equal(clampSliderPosition(-10), 0);
    assert.equal(clampSliderPosition(120), 100);
    assert.equal(clampSliderPosition(45.6), 45.6);
    assert.equal(clampSliderPosition(0), 0);
    assert.equal(clampSliderPosition(100), 100);
  });
});
