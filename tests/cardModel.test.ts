import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBuildPhase, calculateCameraPosition, calculateCardModelTransform } from '../src/utils/flatTo3dCalc.ts';

describe('Card Model (Atelier 1:100) Architecture Calculations', () => {
  test('returns Card Model Desk stage at progress 0', () => {
    const state = calculateCardModelTransform(0);
    assert.equal(state.phaseName, 'Architectural Study Model (Scale 1:100)');
    assert.equal(state.cardRatio, 1.0, 'Card material should be 100% active at start');
    assert.equal(state.realRatio, 0.0, 'Real material should be 0% at start');
    assert.equal(state.scaleLabel, 'SCALE 1:100 // THE DESK');
  });

  test('initiates amber sweep and material transition mid-scroll (50% - 75%)', () => {
    const state = calculateCardModelTransform(0.65);
    assert.equal(state.phaseName, 'Material Turn (Card to Master Build)');
    assert.ok(state.realRatio > 0.3, 'Real material ratio should be ramping up');
    assert.ok(state.scanRadius > 0, 'Scan wave should be active');
  });

  test('completes 1:1 Turnkey Walk-In stage at 100% progress', () => {
    const state = calculateCardModelTransform(1.0);
    assert.equal(state.phaseName, 'Turnkey Living (Scale 1:1 Walk-In)');
    assert.equal(state.cardRatio, 0.0);
    assert.equal(state.realRatio, 1.0);
    assert.equal(state.doorOpenRatio, 1.0, 'Sliding glass doors should be fully open');
  });

  test('calculates accurate camera coordinates for aerial desk and eye-level walk-in', () => {
    const deskCam = calculateCameraPosition(0, 'cardModel');
    assert.ok(deskCam.y > 15, 'Desk camera should be elevated for model overview');

    const eyeCam = calculateCameraPosition(1.0, 'cardModel');
    assert.ok(eyeCam.y <= 2.2, 'Eye-level camera must be at human eye height (1.8m - 2.2m)');
    assert.ok(eyeCam.z < 10, 'Eye camera should be close to terrace entrance');
  });
});
