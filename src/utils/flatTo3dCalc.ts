export interface BuildPhaseResult {
  phaseIndex: number;
  phaseName: string;
  description: string;
  badge: string;
  layerProgress: number[]; // 0 to 1 for each of the 4 layers: [Slab, GroundWalls, FirstFloor, Roof]
}

export interface CardModelTransformState {
  phaseIndex: number;
  phaseName: string;
  description: string;
  scaleLabel: string;
  cardRatio: number; // 1 = white architect card, 0 = real material
  realRatio: number; // 0 = card, 1 = board-marked concrete, oak, glass
  scanRadius: number; // 0 to 35 meters
  doorOpenRatio: number; // 0 to 1
  heightAboveGardenCm: number; // on desk in cm (34.8cm to 0cm)
  heightAboveGardenM: number; // in real house in m (34.8m to 1.8m)
  lampIntensity: number;
  sunIntensity: number;
  interiorGlowIntensity: number; // warm interior architectural lighting for Phase 2 & 3
}

export interface PartEntranceState {
  opacity: number;
  yOffset: number;
  scale: number;
}

export interface PartMaterialBlendState {
  showCard: boolean;
  showReal: boolean;
  wavePulse: number; // 0 to 1 intensity when the amber scan wave front crosses the part
  waveLift: number; // subtle vertical architectural settle lift in meters
}

export function calculateBuildPhase(progress: number): BuildPhaseResult {
  const p = Math.max(0, Math.min(1, progress));

  const slab = Math.max(0, Math.min(1, (p - 0.05) / 0.25));
  const walls = Math.max(0, Math.min(1, (p - 0.25) / 0.3));
  const firstFloor = Math.max(0, Math.min(1, (p - 0.5) / 0.3));
  const roof = Math.max(0, Math.min(1, (p - 0.75) / 0.25));

  const layerProgress = [slab, walls, firstFloor, roof];

  if (p < 0.15) {
    return {
      phaseIndex: 0,
      phaseName: 'Architectural Blueprint Plan',
      description: '2D technical drawing on ground plane with calibrated metric gridlines and zoning bounds.',
      badge: 'Level 0: Ink Blueprint',
      layerProgress,
    };
  } else if (p < 0.4) {
    return {
      phaseIndex: 1,
      phaseName: 'Excavation & Concrete Foundation',
      description: '30MPa reinforced concrete ground slab poured with sub-floor damp-proofing and PIRB plumbing stubs.',
      badge: 'Level 1: Foundation Cast',
      layerProgress,
    };
  } else if (p < 0.7) {
    return {
      phaseIndex: 2,
      phaseName: 'Superstructure & Brickwork Walls',
      description: 'Double-cavity masonry, concrete lintels, aluminium window frames, and load-bearing spine.',
      badge: 'Level 2: Superstructure',
      layerProgress,
    };
  } else if (p < 0.95) {
    return {
      phaseIndex: 3,
      phaseName: 'Engineered Trusses & Waterproof Roof',
      description: 'Engineered timber rafters, waterproof underlay membrane, Chromadek sheeting, and flashings.',
      badge: 'Level 3: Roof & Enclosure',
      layerProgress,
    };
  } else {
    return {
      phaseIndex: 4,
      phaseName: 'Turnkey Handover & Keys Issued',
      description: 'Glazed facades, interior tiling, certified electrical CoC, PIRB plumbing, and occupancy handover.',
      badge: 'Level 4: Turnkey Ready',
      layerProgress: [1.0, 1.0, 1.0, 1.0],
    };
  }
}

/**
 * Calculates smooth, staggered entrance transitions for each architectural datum/phase (1..8)
 * of the 3D Hillside House model, following the `impeccable` (`animate`) and `threejs-animation` skills.
 * Uses natural cubic deceleration (`1 - (1 - t)^3`) and respects `prefers-reduced-motion`.
 */
export function calculatePartEntranceTransition(
  partPhase: number,
  entranceProgress: number,
  scrollProgress = 0,
  prefersReducedMotion = false
): PartEntranceState {
  const clampedEntrance = Math.max(0, Math.min(1, entranceProgress));
  const clampedScroll = Math.max(0, Math.min(1, scrollProgress));

  // Scrolling accelerates any remaining entrance choreography so the model never lags behind user scroll
  const effectiveProgress = Math.max(0, Math.min(1, clampedEntrance + clampedScroll * 1.6));

  const normalizedPhase = Math.max(1, Math.min(8, partPhase));
  const staggerDelay = ((normalizedPhase - 1) / 7) * 0.42;
  const durationWindow = 0.58;

  const rawLocal = (effectiveProgress - staggerDelay) / durationWindow;
  const localT = Math.max(0, Math.min(1, rawLocal));

  // Natural cubic ease-out deceleration (matches cubic-bezier(0.16, 1, 0.3, 1) feel)
  const eased = 1 - Math.pow(1 - localT, 3);

  if (prefersReducedMotion) {
    return {
      opacity: Math.max(0.2, eased),
      yOffset: 0,
      scale: 1,
    };
  }

  return {
    opacity: eased,
    yOffset: (1 - eased) * (0.45 + normalizedPhase * 0.14),
    scale: 0.92 + 0.08 * eased,
  };
}

/**
 * Computes per-part material conversion state as the radial Amber Scan Wave sweeps outward
 * from the central living/mezzanine core (x = 11, z = -2).
 * Prevents coplanar Z-fighting between card and real meshes during Phase 2 & Phase 3.
 */
export function calculatePartMaterialBlend(
  partCenterX: number,
  partCenterZ: number,
  partPhase: number,
  scrollProgress: number,
  prefersReducedMotion = false
): PartMaterialBlendState {
  const state = calculateCardModelTransform(scrollProgress);

  if (state.realRatio <= 0.001) {
    return {
      showCard: true,
      showReal: false,
      wavePulse: 0,
      waveLift: 0,
    };
  }

  if (state.realRatio >= 0.999) {
    return {
      showCard: false,
      showReal: true,
      wavePulse: 0,
      waveLift: 0,
    };
  }

  const scanOriginX = 11.0;
  const scanOriginZ = -2.0;
  const dist = Math.hypot(partCenterX - scanOriginX, partCenterZ - scanOriginZ);

  // Subtle architectural phase bias so structural footings/slabs convert slightly ahead of interior furniture
  const effectiveDist = dist + (partPhase - 1) * 0.35;
  const isConverted = effectiveDist <= state.scanRadius;

  // Wave front band (2.4m width) creates a smooth kinetic settle pulse as the amber ring crosses each element
  const distFromFront = Math.abs(effectiveDist - state.scanRadius);
  const waveBand = 2.4;
  const rawPulse = distFromFront < waveBand ? 1 - distFromFront / waveBand : 0;
  const wavePulse = rawPulse * rawPulse * (3 - 2 * rawPulse); // smoothstep

  return {
    showCard: !isConverted,
    showReal: isConverted,
    wavePulse,
    waveLift: prefersReducedMotion ? 0 : wavePulse * 0.18,
  };
}

/**
 * Calculates state for Demo 06 (Card Model / Atelier 1:100 featured in video 06:10 - 07:05):
 * Architectural card model on architect's desk transforms into 1:1 real building as camera dives in.
 */
export function calculateCardModelTransform(progress: number): CardModelTransformState {
  const p = Math.max(0, Math.min(1, progress));

  // Height metric from desk to real house
  const heightAboveGardenCm = Math.max(0, (1 - p) * 34.8);
  const heightAboveGardenM = Math.max(1.8, (1 - p) * 34.8);

  if (p < 0.20) {
    // 1. On the Desk: White card model on cutting mat with desk lamp
    return {
      phaseIndex: 0,
      phaseName: 'Architectural Study Model (Scale 1:100)',
      description: 'White card study model on architect desk. 1 cm on desk = 1 m in real house.',
      scaleLabel: 'SCALE 1:100 // THE DESK',
      cardRatio: 1.0,
      realRatio: 0.0,
      scanRadius: 0,
      doorOpenRatio: 0,
      heightAboveGardenCm,
      heightAboveGardenM,
      lampIntensity: 2.4,
      sunIntensity: 0.65,
      interiorGlowIntensity: 0.0,
    };
  } else if (p < 0.35) {
    // 2. The Dive: Camera descends toward scale figure on the terrace as amber scan initializes
    const diveT = (p - 0.20) / 0.15;
    return {
      phaseIndex: 1,
      phaseName: 'The Dive (Scale 1:100 -> 1:10)',
      description: 'Descending to terrace eye height. Camera approaches the scale figure and structural core.',
      scaleLabel: `APPROACH // ALT ${heightAboveGardenCm.toFixed(1)} CM`,
      cardRatio: 1.0 - diveT * 0.12,
      realRatio: diveT * 0.12,
      scanRadius: diveT * 5.5,
      doorOpenRatio: 0,
      heightAboveGardenCm,
      heightAboveGardenM,
      lampIntensity: 2.2 - diveT * 0.6,
      sunIntensity: 0.85 + diveT * 0.55,
      interiorGlowIntensity: diveT * 0.35,
    };
  } else if (p < 0.80) {
    // 3. The Material Turn: Amber scan wave sweeps across; card becomes concrete, oak & glass
    const turnT = (p - 0.35) / 0.45;
    const smoothTurn = turnT * turnT * (3 - 2 * turnT);
    return {
      phaseIndex: 2,
      phaseName: 'Material Turn (Card to Master Build)',
      description: 'Amber scan wave converts card surfaces into board-marked concrete, natural oak & glass.',
      scaleLabel: `TRANSFORM 1:100 -> 1:1 // SCAN R ${(5.5 + turnT * 24.5).toFixed(1)}M`,
      cardRatio: Math.max(0, 0.88 * (1 - smoothTurn)),
      realRatio: Math.min(1, 0.12 + 0.88 * smoothTurn),
      scanRadius: 5.5 + turnT * 24.5,
      doorOpenRatio: turnT > 0.55 ? (turnT - 0.55) / 0.45 : 0,
      heightAboveGardenCm,
      heightAboveGardenM,
      lampIntensity: (1 - turnT) * 1.4,
      sunIntensity: 1.4 + turnT * 0.85,
      interiorGlowIntensity: 0.35 + turnT * 1.45,
    };
  } else {
    // 4. Turnkey Living (1:1 Walk-In): Doors open, camera walks into the double-height living room & study
    const walkT = (p - 0.80) / 0.20;
    return {
      phaseIndex: 3,
      phaseName: 'Turnkey Living (Scale 1:1 Walk-In)',
      description: 'Walk through sliding glass door into the 6.4m living room & upper mezzanine study.',
      scaleLabel: 'SCALE 1:1 // MASTER TURNKEY RESIDENCE',
      cardRatio: 0.0,
      realRatio: 1.0,
      scanRadius: 35,
      doorOpenRatio: Math.min(1.0, 0.85 + walkT * 0.15),
      heightAboveGardenCm: 0,
      heightAboveGardenM: 1.8,
      lampIntensity: 0.0,
      sunIntensity: 2.35,
      interiorGlowIntensity: 1.8 + walkT * 0.4,
    };
  }
}

export function calculateCameraPosition(
  progress: number,
  viewMode: 'axo' | 'front' | 'perspective' | 'cardModel' = 'cardModel'
): { x: number; y: number; z: number; targetX: number; targetY: number; targetZ: number } {
  const p = Math.max(0, Math.min(1, progress));

  if (viewMode === 'cardModel') {
    // Three-stage camera choreography for Hillside House:
    // Stage 1 (0.0 -> 0.5): Aerial desk overview down to dramatic 3/4 terrace perspective for Amber Turn
    // Stage 2 (0.5 -> 1.0): Smooth glide across terrace through the open sliding glass doors into the 6.4m living room
    if (p < 0.5) {
      const t = p / 0.5;
      const easeT = t * t * (3 - 2 * t);
      return {
        x: 32 - easeT * 8.5, // 32 down to 23.5 (frames full South glass facade & terrace during Amber Turn)
        y: 22 - easeT * 16.5, // 22 down to 5.5m elevated terrace view at p=0.5
        z: 24 - easeT * 14.5, // 24 down to 9.5
        targetX: 10.5 + easeT * 2.0,
        targetY: 0.2 + easeT * 1.3,
        targetZ: -2.0,
      };
    } else {
      const t = (p - 0.5) / 0.5;
      const easeT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      return {
        x: 23.5 - easeT * 7.3, // 23.5 down to 16.2 (inside double-height living room)
        y: 5.5 - easeT * 3.65, // 5.5 down to 1.85m human eye height
        z: 9.5 - easeT * 11.3, // 9.5 down to -1.8 (aligned with open sliding patio door)
        targetX: 12.5 - easeT * 4.5, // looks toward mezzanine study & scissor stairs (x=8.0)
        targetY: 1.5 + easeT * 0.5, // 2.0m interior focal height
        targetZ: -2.0 - easeT * 0.5, // -2.5m
      };
    }
  }

  if (viewMode === 'front') {
    return { x: 0, y: 3.5 + (1 - p) * 2, z: 18 - p * 3, targetX: 0, targetY: 2.5, targetZ: 0 };
  }

  if (viewMode === 'perspective') {
    const eyeY = 1.8 + (1 - p) * 1.5;
    const eyeZ = 12 - p * 4;
    return { x: 5 - p * 3, y: eyeY, z: eyeZ, targetX: 0, targetY: 2.0, targetZ: 0 };
  }

  // Default 'axo' isometric transition
  const startX = 16;
  const startY = 14;
  const startZ = 18;

  const endX = 10;
  const endY = 4.2;
  const endZ = 11;

  return {
    x: startX + (endX - startX) * p,
    y: startY + (endY - startY) * p,
    z: startZ + (endZ - startZ) * p,
    targetX: 0,
    targetY: 1.5 + p * 1.0,
    targetZ: 0,
  };
}

export type DeviceCategory = 'mobile-portrait' | 'mobile-landscape' | 'tablet' | 'desktop';

/**
 * Classifies screen dimensions into ergonomic device categories for 3D camera tuning.
 */
export function getDeviceCategory(width: number, height: number): DeviceCategory {
  if (width <= 0 || height <= 0) return 'desktop';
  const aspect = width / height;

  // Phone in landscape: short height (< 500px) with wide aspect (>= 1.6)
  if (height < 500 && aspect >= 1.6) {
    return 'mobile-landscape';
  }

  // Mobile portrait: narrow width < 640 and portrait aspect
  if (width < 640 || (aspect < 0.72 && width < 768)) {
    return aspect < 1.0 ? 'mobile-portrait' : 'mobile-landscape';
  }

  // Tablet: iPad / Android tablets (portrait 768x1024 or landscape 1024x768)
  if ((width >= 640 && width <= 1180 && height >= 500) || (aspect >= 0.72 && aspect < 1.38)) {
    return 'tablet';
  }

  return 'desktop';
}

/**
 * Calculates adaptive vertical FOV (in degrees) based on viewport aspect ratio.
 */
export function calculateResponsiveFov(width: number, height: number): number {
  if (width <= 0 || height <= 0) return 34;
  const aspect = width / height;
  const device = getDeviceCategory(width, height);

  if (device === 'mobile-portrait') {
    return aspect < 0.55 ? 54 : 50;
  }

  if (device === 'tablet') {
    return aspect < 1.0 ? 42 : 38;
  }

  if (device === 'mobile-landscape') {
    return 34;
  }

  return 34;
}

/**
 * Computes camera coordinates with viewport-aware mobile and tablet offsets.
 */
export function calculateResponsiveCamera(
  progress: number,
  width: number,
  height: number,
  viewMode: 'axo' | 'front' | 'perspective' | 'cardModel' = 'cardModel'
): { fov: number; x: number; y: number; z: number; targetX: number; targetY: number; targetZ: number } {
  const baseCam = calculateCameraPosition(progress, viewMode);
  const fov = calculateResponsiveFov(width, height);
  const device = getDeviceCategory(width, height);

  if (device === 'mobile-portrait') {
    // Smooth clearance curve that gives full framing on mobile in Phase 1 & Phase 2,
    // and converges cleanly to 0 by p >= 0.92 so the walk-in view enters through the open door without hitting the glass wall.
    const rawClearance = Math.max(0, (0.92 - progress) / 0.92);
    const clearance = rawClearance * rawClearance;
    const zOffset = clearance * 20.0;
    const xOffset = clearance * 13.0;
    const yOffset = clearance * 10.5;

    return {
      fov,
      x: baseCam.x + xOffset,
      y: baseCam.y + yOffset,
      z: baseCam.z + zOffset,
      targetX: baseCam.targetX + clearance * 1.5,
      targetY: baseCam.targetY + clearance * 0.8,
      targetZ: baseCam.targetZ,
    };
  }

  if (device === 'tablet') {
    const rawClearance = Math.max(0, (0.92 - progress) / 0.92);
    const clearance = rawClearance * rawClearance;
    const zOffset = clearance * 8.0;
    const xOffset = clearance * 5.0;
    const yOffset = clearance * 4.0;

    return {
      fov,
      x: baseCam.x + xOffset,
      y: baseCam.y + yOffset,
      z: baseCam.z + zOffset,
      targetX: baseCam.targetX,
      targetY: baseCam.targetY,
      targetZ: baseCam.targetZ,
    };
  }

  return {
    fov,
    ...baseCam,
  };
}
