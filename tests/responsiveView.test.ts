import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  getDeviceCategory,
  calculateResponsiveFov,
  calculateResponsiveCamera,
} from '../src/utils/flatTo3dCalc.ts';

describe('Responsive Camera & Viewport Calculations for Mobile & Tablet', () => {
  test('correctly classifies viewport into device categories', () => {
    // iPhone 14 / modern phone portrait (390 x 844)
    assert.equal(getDeviceCategory(390, 844), 'mobile-portrait');

    // Samsung Galaxy / narrow Android portrait (360 x 800)
    assert.equal(getDeviceCategory(360, 800), 'mobile-portrait');

    // Phone in landscape (844 x 390)
    assert.equal(getDeviceCategory(844, 390), 'mobile-landscape');

    // iPad Mini / Air / Pro portrait (768 x 1024, 820 x 1180)
    assert.equal(getDeviceCategory(768, 1024), 'tablet');

    // iPad landscape (1024 x 768)
    assert.equal(getDeviceCategory(1024, 768), 'tablet');

    // Desktop widescreen (1440 x 900, 1920 x 1080)
    assert.equal(getDeviceCategory(1440, 900), 'desktop');
    assert.equal(getDeviceCategory(1920, 1080), 'desktop');
  });

  test('calculates wider FOV on mobile portrait to prevent lateral model clipping', () => {
    // Desktop widescreen (16:9, aspect ~ 1.77) uses standard architect desk FOV 34°
    const desktopFov = calculateResponsiveFov(1920, 1080);
    assert.equal(desktopFov, 34);

    // Tablet portrait (768 x 1024, aspect 0.75) broadens FOV to 42° - 44°
    const tabletPortraitFov = calculateResponsiveFov(768, 1024);
    assert.ok(tabletPortraitFov >= 40 && tabletPortraitFov <= 44, `Expected tablet FOV between 40-44, got ${tabletPortraitFov}`);

    // Tablet landscape (1024 x 768, aspect 1.33) broadens FOV to ~38°
    const tabletLandscapeFov = calculateResponsiveFov(1024, 768);
    assert.ok(tabletLandscapeFov >= 36 && tabletLandscapeFov <= 40, `Expected tablet landscape FOV between 36-40, got ${tabletLandscapeFov}`);

    // Phone portrait (390 x 844, aspect ~ 0.46) uses 50° - 56° FOV
    const phoneFov = calculateResponsiveFov(390, 844);
    assert.ok(phoneFov >= 50 && phoneFov <= 56, `Expected phone portrait FOV between 50-56, got ${phoneFov}`);
  });

  test('adjusts camera distance and FOV for mobile portrait to frame hillside model and terrace', () => {
    const desktopCam = calculateResponsiveCamera(0.0, 1440, 900, 'cardModel');
    const mobileCam = calculateResponsiveCamera(0.0, 390, 844, 'cardModel');

    // Mobile should have higher FOV
    assert.ok(mobileCam.fov > desktopCam.fov, 'Mobile FOV should be wider than desktop');

    // Mobile camera at desk stage (progress 0) should provide substantial z clearance for narrow portrait viewports
    assert.ok(mobileCam.z >= desktopCam.z + 10, 'Mobile camera z should provide substantial clearance to prevent cropping');
    assert.ok(mobileCam.y > desktopCam.y, 'Mobile camera y should provide elevation angle');

    // Both look at valid focal target
    assert.equal(typeof mobileCam.targetX, 'number');
    assert.equal(typeof mobileCam.targetY, 'number');
    assert.equal(typeof mobileCam.targetZ, 'number');
  });

  test('seamlessly blends walk-in stage on mobile into eye-level interior view', () => {
    const mobileWalkIn = calculateResponsiveCamera(1.0, 390, 844, 'cardModel');

    // At progress 1.0 (walk-in), camera should be inside living room near eye-level
    assert.ok(mobileWalkIn.y >= 1.5 && mobileWalkIn.y <= 2.2, `Walk-in eye level should be near 1.8m, got ${mobileWalkIn.y}`);
    assert.ok(mobileWalkIn.z < 0, `Camera should be inside the residence (z < 0), got ${mobileWalkIn.z}`);
  });
});
