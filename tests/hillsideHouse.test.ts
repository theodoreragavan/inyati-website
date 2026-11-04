import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  getHillsideHouseParts,
  getContourSteps,
  getScaleFigures,
  getArchitecturalTrees,
  ARCHITECTURAL_DATUMS,
} from '../src/utils/hillsideHouseGeometry.ts';

describe('Hillside House (06:10 - 07:05 Model Design) Geometry Verification', () => {
  test('generates authentic multi-level architectural datums', () => {
    assert.equal(ARCHITECTURAL_DATUMS.gardenLevel, -3.2);
    assert.equal(ARCHITECTURAL_DATUMS.livingDatum, 0.0);
    assert.equal(ARCHITECTURAL_DATUMS.studyMezzanine, 3.2);
    assert.equal(ARCHITECTURAL_DATUMS.cantileverRoof, 6.4);
    assert.equal(ARCHITECTURAL_DATUMS.clerestoryPeak, 8.0);
  });

  test('generates comprehensive architectural parts (> 50 elements)', () => {
    const parts = getHillsideHouseParts();
    assert.ok(parts.length >= 50, `Expected >= 50 parts, received ${parts.length}`);

    // Verify presence of all key categories
    const categories = new Set(parts.map((p) => p.category));
    assert.ok(categories.has('footing'), 'Must contain concrete footings');
    assert.ok(categories.has('slab'), 'Must contain floor and mezzanine slabs');
    assert.ok(categories.has('wall'), 'Must contain structural walls');
    assert.ok(categories.has('stair'), 'Must contain scissor stairs');
    assert.ok(categories.has('roof'), 'Must contain cantilevered roof & clerestory');
    assert.ok(categories.has('glass'), 'Must contain South glass curtain');
    assert.ok(categories.has('frame'), 'Must contain steel mullion frames');
    assert.ok(categories.has('furn'), 'Must contain interior furniture');
    assert.ok(categories.has('terrace'), 'Must contain outdoor terrace plinth');
  });

  test('contains sliding glass door with sliding animation metadata', () => {
    const parts = getHillsideHouseParts();
    const slidingDoors = parts.filter((p) => p.doorSliding);
    assert.ok(slidingDoors.length > 0, 'Must have at least one sliding patio door');
    assert.equal(slidingDoors[0].materialKey, 'glass');
  });

  test('contains 18-step scissor staircase spanning garden level to mezzanine study', () => {
    const parts = getHillsideHouseParts();
    const stairs = parts.filter((p) => p.category === 'stair');
    assert.ok(stairs.length >= 18, `Expected at least 18 stair steps, got ${stairs.length}`);

    const minY = Math.min(...stairs.map((s) => s.y0));
    const maxY = Math.max(...stairs.map((s) => s.y1));
    assert.ok(minY <= -3.0, `Lowest stair should start near garden level (-3.2m), got ${minY}`);
    assert.ok(maxY >= 3.0, `Highest stair should reach mezzanine level (+3.2m), got ${maxY}`);
  });

  test('generates stepped hillside contour terraces', () => {
    const contours = getContourSteps();
    assert.ok(contours.length >= 6, 'Must generate stepped hillside contours');
    assert.ok(contours.some((c) => c.elevation <= -4.0), 'Must reach deep garden base');
    assert.ok(contours.some((c) => c.elevation === 0.0), 'Must step up to entrance level');
  });

  test('includes human scale figures and architectural trees', () => {
    const figures = getScaleFigures();
    assert.ok(figures.length >= 3, 'Must include scale figures');
    assert.ok(figures.some((f) => Math.abs(f.y - 0.0) < 0.1), 'Scale figure should stand on terrace level');

    const trees = getArchitecturalTrees();
    assert.ok(trees.length >= 4, 'Must include architectural cypress/olive trees on slope');
  });
});
