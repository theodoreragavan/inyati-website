import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBuildPhase, calculateCameraPosition } from '../src/utils/flatTo3dCalc.ts';

describe('Flat-to-3D Build Phase Calculations', () => {
  test('returns Blueprint Plan stage at progress 0', () => {
    const phase = calculateBuildPhase(0);
    assert.equal(phase.phaseIndex, 0);
    assert.equal(phase.phaseName, 'Architectural Blueprint Plan');
    assert.equal(phase.layerProgress[0], 0);
  });

  test('returns Foundation & Slab stage around 25% progress', () => {
    const phase = calculateBuildPhase(0.25);
    assert.equal(phase.phaseIndex, 1);
    assert.equal(phase.phaseName, 'Excavation & Concrete Foundation');
    assert.ok(phase.layerProgress[0] > 0.5);
  });

  test('returns Superstructure & Brickwork stage around 50% progress', () => {
    const phase = calculateBuildPhase(0.5);
    assert.equal(phase.phaseIndex, 2);
    assert.equal(phase.phaseName, 'Superstructure & Brickwork Walls');
  });

  test('returns Turnkey Handover stage at 100% progress', () => {
    const phase = calculateBuildPhase(1.0);
    assert.equal(phase.phaseIndex, 4);
    assert.equal(phase.phaseName, 'Turnkey Handover & Keys Issued');
    for (const p of phase.layerProgress) {
      assert.equal(p, 1.0);
    }
  });

  test('calculates smooth camera positions across progress', () => {
    const axoCam = calculateCameraPosition(0, 'axo');
    assert.ok(axoCam.y > 10, 'Axo camera should have elevated viewpoint');

    const perspCam = calculateCameraPosition(1.0, 'perspective');
    assert.ok(perspCam.y < 5, 'Perspective camera at 100% should be near eye level');
  });
});
