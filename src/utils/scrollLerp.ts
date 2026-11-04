/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ScrollPhaseInfo {
  phaseId: 'draft' | 'structural' | 'turnkey';
  phaseNumber: string;
  title: string;
  scaleLabel: string;
  description: string;
  keyFeature: string;
}

/**
 * Calculates normalized scroll progress [0.0 - 1.0] for a pinned scrollytelling container.
 * 
 * @param containerTop Current getBoundingClientRect().top in pixels
 * @param containerHeight Total height of scroll container in pixels (e.g. 300vh)
 * @param viewportHeight window.innerHeight in pixels
 */
export function calculateScrollProgress(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number
): number {
  const scrollDistance = containerHeight - viewportHeight;
  if (scrollDistance <= 0) return 0;

  // When containerTop = 0, scroll has just reached the top of viewport -> progress 0
  // When containerTop = -scrollDistance, container has finished scrolling -> progress 1
  const rawProgress = -containerTop / scrollDistance;
  return Math.max(0, Math.min(1, rawProgress));
}

/**
 * Standard linear interpolation with damping factor.
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Maps progress [0.0 - 1.0] to narrative architectural checkpoints.
 */
export function getScrollPhase(progress: number): ScrollPhaseInfo {
  const p = Math.max(0, Math.min(1, progress));

  if (p < 0.30) {
    return {
      phaseId: 'draft',
      phaseNumber: '01',
      title: 'The Draft (1:100 Model)',
      scaleLabel: '1:100 Atelier Card',
      description: "Stepped hillside contour layers & precision white museum board on an architect's cutting mat under studio drafting light.",
      keyFeature: 'Architectural Blueprint & Hill Contours',
    };
  }

  if (p < 0.70) {
    return {
      phaseId: 'structural',
      phaseNumber: '02',
      title: 'Structural Core & Amber Wave',
      scaleLabel: '1:50 Transition',
      description: 'Amber scan radius sweeps across the hillside slope, camera dives down, and card transforms into board-marked concrete & structural steel.',
      keyFeature: 'Foundation, Slab & Structural Pour',
    };
  }

  return {
    phaseId: 'turnkey',
    phaseNumber: '03',
    title: 'Turnkey Handover (1:1 Scale)',
    scaleLabel: '1:1 Built Reality',
    description: 'Golden afternoon sunlight floods the terrace. Living room patio sliding doors glide open, welcoming the homeowner inside.',
    keyFeature: 'Natural Honey Oak, Glass & Turnkey Handover',
  };
}
