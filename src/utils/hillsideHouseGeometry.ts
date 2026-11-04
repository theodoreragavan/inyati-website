/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Precise architectural specifications and procedural component definitions
 * for the Hillside House featured in Samnang Aing's flat-to-3d (06:10 - 07:05).
 * 
 * Coordinate System:
 * - x: runs along the hillside cross-section.
 *      Hill retention on west (x < 4.0), entrance at x ~ 4.0, study (x: 4 to 11),
 *      double-height living room (x: 4 to 18.2), South glass facade at x = 18.24,
 *      garden terrace plinth (x: 18.3 to 24.5).
 * - y: vertical elevation.
 *      Footings: -4.3m to -3.6m. Garden bedroom level: -3.2m.
 *      Ground living room datum: 0.00m. Mezzanine study: +3.20m.
 *      Cantilevered roof: +6.40m. Clerestory monitor peak: +8.00m.
 * - z: spans across the residence (z = -8.0 to +4.0, total width 12.0m).
 */

export const ARCHITECTURAL_DATUMS = {
  foundationBase: -4.3,
  gardenLevel: -3.2,
  livingDatum: 0.0,
  studyMezzanine: 3.2,
  cantileverRoof: 6.4,
  clerestoryPeak: 8.0,
};

export type HouseMaterialKey =
  | 'concrete'
  | 'oak'
  | 'steel'
  | 'glass'
  | 'plaster'
  | 'pave'
  | 'linen'
  | 'walnut'
  | 'fabric';

export type HouseCategory =
  | 'footing'
  | 'slab'
  | 'wall'
  | 'stair'
  | 'roof'
  | 'glass'
  | 'frame'
  | 'furn'
  | 'terrace';

export interface HousePartDef {
  id: string;
  x0: number;
  y0: number;
  z0: number;
  x1: number;
  y1: number;
  z1: number;
  materialKey: HouseMaterialKey;
  category: HouseCategory;
  phase: number;
  doorSliding?: boolean;
}

export interface ContourStepDef {
  elevation: number;
  width: number;
  length: number;
  xOffset: number;
  zOffset: number;
}

export interface ScaleFigureDef {
  id: string;
  x: number;
  y: number;
  z: number;
  rotation: number;
  height: number;
  role: string;
}

export interface TreeDef {
  type: 'cypress' | 'olive' | 'round';
  x: number;
  y: number;
  z: number;
  scale: number;
}

/**
 * Returns all structural and interior architectural components of the Hillside House.
 */
export function getHillsideHouseParts(): HousePartDef[] {
  const parts: HousePartDef[] = [];
  let idCounter = 1;

  const addBox = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    materialKey: HouseMaterialKey,
    category: HouseCategory,
    phase: number,
    doorSliding = false
  ) => {
    parts.push({
      id: `part-${idCounter++}`,
      x0: Math.min(x0, x1),
      y0: Math.min(y0, y1),
      z0: Math.min(z0, z1),
      x1: Math.max(x0, x1),
      y1: Math.max(y0, y1),
      z1: Math.max(z0, z1),
      materialKey,
      category,
      phase,
      doorSliding,
    });
  };

  // 1. FOOTINGS & FOUNDATIONS (Phase 1)
  addBox(3.1, -4.3, -8.4, 4.6, -3.6, 4.4, 'concrete', 'footing', 1);
  addBox(17.7, -4.3, -8.4, 18.9, -3.6, 4.4, 'concrete', 'footing', 1);
  addBox(4.6, -4.3, -8.4, 17.7, -3.6, -7.4, 'concrete', 'footing', 1);
  addBox(4.6, -4.3, 3.4, 17.7, -3.6, 4.4, 'concrete', 'footing', 1);

  // 2. SLABS & TERRACES (Phase 2 & 3)
  // Lower ground bedroom level slab (-3.20m)
  addBox(4.0, -3.6, -7.7, 18.3, -3.2, 3.7, 'concrete', 'slab', 2);

  // Ground level living room slab (0.00m)
  addBox(4.0, -0.35, -6.4, 18.3, 0.0, 3.7, 'oak', 'slab', 3);
  addBox(4.0, -0.35, -7.7, 5.5, 0.0, -6.4, 'oak', 'slab', 3);
  addBox(10.3, -0.35, -7.7, 18.3, 0.0, -6.4, 'oak', 'slab', 3);

  // Outdoor living terrace stone paving
  addBox(18.3, -0.35, -8.0, 24.5, 0.0, 2.5, 'pave', 'terrace', 3);
  // Lower garden terrace deck (-3.20m)
  addBox(18.3, -3.25, -7.7, 25.5, -3.17, 3.7, 'pave', 'terrace', 2);
  // North entrance forecourt paving
  addBox(-7.0, -0.05, -6.5, 3.7, 0.02, 3.5, 'pave', 'terrace', 3);

  // Mezzanine study slab (+3.20m) overlooking double-height living space
  addBox(4.0, 2.85, -6.4, 11.0, 3.2, 3.7, 'oak', 'slab', 5);
  addBox(4.0, 2.85, -7.7, 5.5, 3.2, -6.4, 'oak', 'slab', 5);
  addBox(10.3, 2.85, -7.7, 11.0, 3.2, -6.4, 'oak', 'slab', 5);

  // 3. STRUCTURAL WALLS (Phase 2 & 4)
  // North retaining wall nestled into hillside contour
  addBox(3.7, -3.6, -8.0, 4.0, 0.0, 4.0, 'concrete', 'wall', 2);
  addBox(3.7, 0.0, -8.0, 4.0, 6.8, -1.2, 'concrete', 'wall', 4);
  addBox(3.7, 0.0, 1.2, 4.0, 6.8, 4.0, 'concrete', 'wall', 4);
  addBox(3.7, 2.4, -1.2, 4.0, 6.8, 1.2, 'concrete', 'wall', 4); // Lintel over entrance

  // Back wall (West) with punched openings
  addBox(4.0, -3.6, -8.0, 18.3, -0.35, -7.7, 'concrete', 'wall', 2);
  addBox(4.0, -0.35, -8.0, 18.3, 6.4, -7.7, 'concrete', 'wall', 4);

  // Front wall (East)
  addBox(4.0, -3.6, 3.7, 18.3, -0.35, 4.0, 'concrete', 'wall', 2);
  addBox(4.0, -0.35, 3.7, 18.3, 6.4, 4.0, 'concrete', 'wall', 4);

  // Lower bedroom partition wall
  addBox(11.0, -3.2, -7.7, 11.2, -0.35, 3.7, 'plaster', 'wall', 2);

  // 4. CANTILEVERED ROOF & CLERESTORY (Phase 6)
  // Main flat roof plane with 1.2m cantilever eaves (+6.40m)
  addBox(3.6, 6.4, -8.2, 8.5, 6.75, 4.2, 'steel', 'roof', 6);
  addBox(12.0, 6.4, -8.2, 19.8, 6.75, 4.2, 'steel', 'roof', 6);

  // Raised clerestory monitor roof (+8.00m) bringing indirect daylight into study
  addBox(8.3, 7.6, -8.2, 12.5, 8.0, 4.2, 'steel', 'roof', 6);
  addBox(8.3, 6.75, -8.2, 8.5, 7.6, 4.2, 'concrete', 'roof', 6);
  addBox(12.3, 6.75, -8.2, 12.5, 7.6, 4.2, 'concrete', 'roof', 6);

  // 5. SCISSOR STAIRCASE (18 Steps, connecting -3.2m -> 0.0m -> +3.2m)
  const numSteps = 9;
  const run1 = 4.8 / numSteps;
  const rise1 = 3.2 / numSteps;

  // Flight 1: Lower Ground (-3.2m) up to Living Level (0.00m)
  for (let i = 0; i < numSteps; i++) {
    const yTop = -3.2 + (i + 1) * rise1;
    const yBot = -3.2 + i * rise1;
    const xStart = 5.5 + i * run1;
    const xEnd = 5.5 + (i + 1) * run1;
    addBox(xStart, yBot, -7.7, xEnd, yTop, -6.5, 'oak', 'stair', 5);
  }

  // Flight 2: Living Level (0.00m) up to Mezzanine Study (+3.20m)
  for (let i = 0; i < numSteps; i++) {
    const yTop = (i + 1) * rise1;
    const yBot = i * rise1;
    const xStart = 10.3 - (i + 1) * run1;
    const xEnd = 10.3 - i * run1;
    addBox(xStart, yBot, -7.7, xEnd, yTop, -6.5, 'oak', 'stair', 5);
  }

  // 6. SOUTH DOUBLE-HEIGHT GLASS CURTAIN FACADE & STEEL FRAMES (Phase 7)
  // Continuous full-height glass pane along South elevation (x = 18.24)
  addBox(18.22, -3.2, -7.7, 18.26, 6.4, 3.7, 'glass', 'glass', 7);

  // Steel structural frames and vertical mullions spaced every 1.9m
  const mullionPositions = [-7.7, -5.8, -3.9, -2.0, -0.1, 1.8, 3.7];
  for (const mz of mullionPositions) {
    addBox(18.18, -3.2, mz - 0.06, 18.3, 6.4, mz + 0.06, 'steel', 'frame', 7);
  }
  // Horizontal transoms
  addBox(18.18, -0.06, -7.7, 18.3, 0.06, 3.7, 'steel', 'frame', 7);
  addBox(18.18, 3.14, -7.7, 18.3, 3.26, 3.7, 'steel', 'frame', 7);

  // Ground level sliding patio door that opens seamlessly upon scroll
  addBox(18.28, 0.05, -3.85, 18.34, 3.15, -0.05, 'glass', 'glass', 7, true);
  addBox(18.26, 0.0, -3.9, 18.36, 0.06, -0.0, 'steel', 'frame', 7, true);
  addBox(18.26, 3.14, -3.9, 18.36, 3.2, -0.0, 'steel', 'frame', 7, true);

  // Clerestory glazing under monitor roof
  addBox(11.98, 6.75, -7.7, 12.02, 7.6, 3.7, 'glass', 'glass', 7);

  // Glass balustrades on terrace and mezzanine
  addBox(22.42, 0.0, -8.0, 22.46, 1.05, 1.5, 'glass', 'glass', 7);
  addBox(22.38, 1.05, -8.0, 22.5, 1.12, 1.5, 'steel', 'frame', 7);
  addBox(10.96, 3.2, -6.4, 11.0, 4.25, 3.7, 'glass', 'glass', 7);
  addBox(10.92, 4.25, -6.4, 11.04, 4.32, 3.7, 'steel', 'frame', 7);

  // 7. ARCHITECTURAL INTERIOR FURNITURE (Phase 8)
  // Living Room Area Rug
  addBox(12.6, 0.0, -7.2, 17.2, 0.02, -3.4, 'fabric', 'furn', 8);

  // Living Room Sectional Sofa
  addBox(13.0, 0.0, -7.3, 16.6, 0.45, -6.35, 'fabric', 'furn', 8);
  addBox(13.0, 0.45, -7.3, 16.6, 0.88, -7.05, 'fabric', 'furn', 8);
  addBox(13.0, 0.45, -7.3, 13.25, 0.65, -6.35, 'fabric', 'furn', 8);
  addBox(16.35, 0.45, -7.3, 16.6, 0.65, -6.35, 'fabric', 'furn', 8);

  // Sofa Linen Cushions
  addBox(13.3, 0.45, -6.95, 14.8, 0.58, -6.4, 'linen', 'furn', 8);
  addBox(14.9, 0.45, -6.95, 16.3, 0.58, -6.4, 'linen', 'furn', 8);

  // Walnut Coffee Table
  addBox(13.9, 0.0, -5.6, 15.7, 0.38, -4.7, 'walnut', 'furn', 8);

  // Leather Lounge Armchair
  addBox(16.6, 0.0, -4.6, 17.5, 0.42, -3.7, 'walnut', 'furn', 8);
  addBox(17.2, 0.42, -4.6, 17.5, 0.9, -3.7, 'walnut', 'furn', 8);

  // Dining Table & Chairs
  addBox(6.4, 0.72, -2.2, 9.2, 0.77, -1.1, 'oak', 'furn', 8);
  // Dining Table Legs
  for (const [lx, lz] of [
    [6.5, -2.1],
    [9.1, -2.1],
    [6.5, -1.2],
    [9.1, -1.2],
  ]) {
    addBox(lx - 0.04, 0.0, lz - 0.04, lx + 0.04, 0.72, lz + 0.04, 'steel', 'furn', 8);
  }

  // Mezzanine Study Desk (+3.20m)
  addBox(5.4, 3.92, -1.9, 7.6, 3.97, -1.1, 'oak', 'furn', 8);
  addBox(5.45, 3.2, -1.85, 5.55, 3.92, -1.15, 'steel', 'furn', 8);
  addBox(7.45, 3.2, -1.85, 7.55, 3.92, -1.15, 'steel', 'furn', 8);

  // Mezzanine Walnut Bookcase with Books
  addBox(4.0, 3.2, -1.95, 4.38, 5.8, -0.2, 'walnut', 'furn', 8);
  for (let s = 0; s < 5; s++) {
    const yShelf = 3.25 + s * 0.48;
    addBox(4.0, yShelf, -1.95, 4.38, yShelf + 0.03, -0.2, 'walnut', 'furn', 8);
    // Colored books
    addBox(4.05, yShelf + 0.03, -1.85, 4.35, yShelf + 0.35, -1.35, 'linen', 'furn', 8);
    addBox(4.05, yShelf + 0.03, -1.25, 4.35, yShelf + 0.38, -0.65, 'oak', 'furn', 8);
  }

  // Lower Bedroom Platform Bed (-3.20m)
  addBox(13.2, -3.2, -7.7, 15.8, -2.1, -7.6, 'walnut', 'furn', 8);
  addBox(13.4, -3.2, -7.6, 15.6, -2.8, -5.5, 'walnut', 'furn', 8);
  addBox(13.45, -2.8, -7.3, 15.55, -2.66, -5.45, 'linen', 'furn', 8);

  // Outdoor Terrace Teak Sun Loungers
  addBox(19.2, 0.0, -6.8, 21.2, 0.32, -6.0, 'oak', 'furn', 8);
  addBox(19.2, 0.32, -6.8, 19.6, 0.72, -6.0, 'oak', 'furn', 8);
  addBox(19.2, 0.0, -5.2, 21.2, 0.32, -4.4, 'oak', 'furn', 8);
  addBox(19.2, 0.32, -5.2, 19.6, 0.72, -4.4, 'oak', 'furn', 8);

  return parts;
}

/**
 * Returns the stepped hillside contour layers mimicking laser-cut museum board at 1:100.
 */
export function getContourSteps(): ContourStepDef[] {
  return [
    { elevation: 0.0, width: 34, length: 26, xOffset: 2.0, zOffset: -1.0 },
    { elevation: -0.8, width: 36, length: 28, xOffset: 3.5, zOffset: -1.0 },
    { elevation: -1.6, width: 38, length: 30, xOffset: 5.0, zOffset: -1.0 },
    { elevation: -2.4, width: 40, length: 32, xOffset: 6.5, zOffset: -1.0 },
    { elevation: -3.2, width: 42, length: 34, xOffset: 8.0, zOffset: -1.0 },
    { elevation: -4.0, width: 44, length: 36, xOffset: 9.5, zOffset: -1.0 },
    { elevation: -4.8, width: 46, length: 38, xOffset: 11.0, zOffset: -1.0 },
    { elevation: -5.6, width: 48, length: 40, xOffset: 12.5, zOffset: -1.0 },
  ];
}

/**
 * Returns architectural scale figures for human reference.
 */
export function getScaleFigures(): ScaleFigureDef[] {
  return [
    { id: 'terrace-hero', x: 19.8, y: 0.0, z: -2.5, rotation: 0.6, height: 1.78, role: 'Client admiring the view' },
    { id: 'mezzanine-study', x: 6.5, y: 3.2, z: -1.5, rotation: 1.9, height: 1.75, role: 'Architect at study desk' },
    { id: 'entrance-guest', x: 2.2, y: 0.0, z: -0.8, rotation: -0.4, height: 1.82, role: 'Visitor at upper entrance court' },
    { id: 'lower-garden', x: 21.6, y: -3.2, z: -1.2, rotation: -0.8, height: 1.72, role: 'Guest on lower garden terrace' },
  ];
}

/**
 * Returns architectural landscape trees nestled on the hillside slope.
 */
export function getArchitecturalTrees(): TreeDef[] {
  return [
    { type: 'cypress', x: 28.5, y: -4.2, z: -11.0, scale: 1.3 },
    { type: 'cypress', x: 31.0, y: -4.8, z: -13.5, scale: 1.5 },
    { type: 'olive', x: 26.5, y: -3.8, z: 6.5, scale: 1.1 },
    { type: 'round', x: -3.5, y: 0.0, z: -5.5, scale: 1.0 },
    { type: 'round', x: -8.0, y: 0.0, z: 1.5, scale: 1.2 },
    { type: 'cypress', x: -6.5, y: 0.0, z: -10.0, scale: 1.4 },
  ];
}
