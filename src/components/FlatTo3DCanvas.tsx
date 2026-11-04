import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  calculateCardModelTransform,
  calculateResponsiveCamera,
  calculatePartEntranceTransition,
  calculatePartMaterialBlend,
  CardModelTransformState,
} from '../utils/flatTo3dCalc.ts';
import {
  getHillsideHouseParts,
  getContourSteps,
  getScaleFigures,
  getArchitecturalTrees,
  HousePartDef,
} from '../utils/hillsideHouseGeometry.ts';
import {
  Play,
  Pause,
  RotateCcw,
  Sliders,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Info,
  X,
  MoveHorizontal,
} from 'lucide-react';

interface FlatTo3DCanvasProps {
  onOpenConsultation?: () => void;
  onWhatsAppInquiry?: () => void;
  scrollProgress?: number;
  hideDock?: boolean;
  className?: string;
}

interface AnimatedPartRecord {
  cardMesh: THREE.Object3D;
  realMesh: THREE.Object3D;
  posX: number;
  basePosY: number;
  posZ: number;
  phase: number;
  doorSliding?: boolean;
}

export default function FlatTo3DCanvas({
  onOpenConsultation,
  scrollProgress,
  hideDock = false,
  className,
}: FlatTo3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(scrollProgress !== undefined ? scrollProgress : 0.0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDockCollapsed, setIsDockCollapsed] = useState(hideDock);
  const [showMobileDetails, setShowMobileDetails] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [modelState, setModelState] = useState<CardModelTransformState>(
    calculateCardModelTransform(scrollProgress !== undefined ? scrollProgress : 0.0)
  );

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const entranceProgressRef = useRef(0.0);

  // Synchronize external scroll progress
  useEffect(() => {
    if (scrollProgress !== undefined) {
      setProgress(scrollProgress);
      progressRef.current = scrollProgress;
      setModelState(calculateCardModelTransform(scrollProgress));
    }
  }, [scrollProgress]);

  // Three.js scene refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const deskLampRef = useRef<THREE.PointLight | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const livingLightRef = useRef<THREE.PointLight | null>(null);
  const mezzanineLightRef = useRef<THREE.PointLight | null>(null);
  const scanRingRef = useRef<THREE.Group | null>(null);

  const setStage = (p: number) => {
    setProgress(p);
    progressRef.current = p;
    setModelState(calculateCardModelTransform(p));
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      entranceProgressRef.current = 1.0;
    }

    // Detect software WebGL safely
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // 1. Scene & Camera setup with viewport-aware mobile & tablet FOV
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color('#080d16');
    scene.fog = new THREE.FogExp2('#080d16', 0.0065);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 660;

    const initialCam = calculateResponsiveCamera(progressRef.current, width, height, 'cardModel');
    const camera = new THREE.PerspectiveCamera(initialCam.fov, width / height, 0.2, 500);
    cameraRef.current = camera;
    camera.position.set(initialCam.x, initialCam.y, initialCam.z);
    camera.lookAt(initialCam.targetX, initialCam.targetY, initialCam.targetZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true,
    });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96; // Calibrated to preserve crisp shadow gradients on museum board
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap; // r186 standard shadow map without deprecation warning

    // Studio Environment Reflections
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.65;
      pmrem.dispose();
    } catch {
      // Graceful fallback
    }

    container.replaceChildren(renderer.domElement);

    // 2. Multi-Zone Lighting Rig: Warm Architect Desk Lamp + Low Sun + Interior Turnkey Glow
    const hemiLight = new THREE.HemisphereLight('#cbd5e1', '#0f172a', 0.45);
    scene.add(hemiLight);

    // Desk Lamp (Warm tungsten glow over cutting mat)
    const deskLamp = new THREE.PointLight('#fde68a', 2.4, 65, 1.1);
    deskLamp.position.set(24, 26, 18);
    if (!isSoftwareGl) {
      deskLamp.castShadow = true;
      deskLamp.shadow.bias = -0.0004;
      deskLamp.shadow.mapSize.width = 1024;
      deskLamp.shadow.mapSize.height = 1024;
    }
    scene.add(deskLamp);
    deskLampRef.current = deskLamp;

    // Real World Sun (Golden late-afternoon directional sun)
    const sunLight = new THREE.DirectionalLight('#ffedd5', 2.0);
    sunLight.position.set(34, 18, 22);
    if (!isSoftwareGl) {
      sunLight.castShadow = true;
      sunLight.shadow.bias = -0.0004;
      sunLight.shadow.normalBias = 0.02;
      const d = 24;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
    }
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    // Warm Interior Architectural Lights for Phase 2 (Amber Turn) & Phase 3 (1:1 Walk-In)
    const livingLight = new THREE.PointLight('#fbbf24', 0.0, 22, 1.4);
    livingLight.position.set(13.5, 2.8, -3.2);
    scene.add(livingLight);
    livingLightRef.current = livingLight;

    const mezzanineLight = new THREE.PointLight('#fed7aa', 0.0, 18, 1.4);
    mezzanineLight.position.set(7.2, 5.2, -2.0);
    scene.add(mezzanineLight);
    mezzanineLightRef.current = mezzanineLight;

    // 3. Drafting Table & A0 Metric Cutting Mat (Scale 1:100 context)
    const deskGeo = new THREE.BoxGeometry(68, 1.2, 54);
    const deskMat = new THREE.MeshStandardMaterial({
      color: '#1a1816',
      roughness: 0.88,
    });
    const deskMesh = new THREE.Mesh(deskGeo, deskMat);
    deskMesh.position.set(12, -7.0, -2);
    deskMesh.receiveShadow = true;
    scene.add(deskMesh);

    const matCanvas = document.createElement('canvas');
    matCanvas.width = 1024;
    matCanvas.height = 1024;
    const matCtx = matCanvas.getContext('2d')!;
    matCtx.fillStyle = '#0f172a';
    matCtx.fillRect(0, 0, 1024, 1024);

    matCtx.strokeStyle = '#1e293b';
    matCtx.lineWidth = 1;
    for (let i = 0; i < 1024; i += 32) {
      matCtx.beginPath();
      matCtx.moveTo(i, 0);
      matCtx.lineTo(i, 1024);
      matCtx.stroke();
      matCtx.beginPath();
      matCtx.moveTo(0, i);
      matCtx.lineTo(1024, i);
      matCtx.stroke();
    }
    matCtx.strokeStyle = '#38bdf8';
    matCtx.lineWidth = 2;
    for (let i = 0; i < 1024; i += 128) {
      matCtx.beginPath();
      matCtx.moveTo(i, 0);
      matCtx.lineTo(i, 1024);
      matCtx.stroke();
      matCtx.beginPath();
      matCtx.moveTo(0, i);
      matCtx.lineTo(1024, i);
      matCtx.stroke();
    }
    matCtx.fillStyle = '#f59e0b';
    matCtx.font = 'bold 22px monospace';
    matCtx.fillText('ATELIER 1:100 // INYATI TURNKEY ARCHITECTURAL MODEL', 180, 220);
    matCtx.fillStyle = '#94a3b8';
    matCtx.font = '16px monospace';
    matCtx.fillText('1 CM ON DESK = 1 M IN REAL HOUSE // DATUM 0.00M', 180, 260);

    const matTex = new THREE.CanvasTexture(matCanvas);
    matTex.colorSpace = THREE.SRGBColorSpace;
    matTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const cuttingMat = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 42),
      new THREE.MeshStandardMaterial({
        map: matTex,
        roughness: 0.78,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    cuttingMat.rotation.x = -Math.PI / 2;
    cuttingMat.position.set(12, -6.38, -2);
    cuttingMat.receiveShadow = true;
    scene.add(cuttingMat);

    // Stainless Steel Precision Ruler on Cutting Mat
    const rulerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(32, 0.12, 2.2),
      new THREE.MeshStandardMaterial({
        color: '#d4d8dd',
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    rulerMesh.position.set(12, -6.32, 17.5);
    rulerMesh.rotation.y = -0.05;
    rulerMesh.castShadow = true;
    scene.add(rulerMesh);

    const animatedRecords: AnimatedPartRecord[] = [];

    // 4. Stepped Hillside Contour Terraces
    const contourSteps = getContourSteps();
    const museumBoardMat = new THREE.MeshStandardMaterial({
      color: '#dfd9cc', // Warm architectural museum board with clear tonal separation
      roughness: 0.92,
      metalness: 0.02,
    });
    const contourEdgeMat = new THREE.LineBasicMaterial({
      color: '#78716c',
      transparent: true,
      opacity: 0.55,
    });
    const naturalHillsideMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.85,
      metalness: 0.05,
    });
    const gardenTurfMat = new THREE.MeshStandardMaterial({
      color: '#3f6212',
      roughness: 0.88,
      metalness: 0.02,
    });

    contourSteps.forEach((step, idx) => {
      const stepGeo = new THREE.BoxGeometry(step.width, 0.78, step.length);
      const basePosY = step.elevation - 0.39;

      const cardStep = new THREE.Mesh(stepGeo, museumBoardMat);
      cardStep.position.set(step.xOffset, basePosY, step.zOffset);
      cardStep.receiveShadow = true;
      cardStep.castShadow = true;
      const stepEdges = new THREE.EdgesGeometry(stepGeo);
      cardStep.add(new THREE.LineSegments(stepEdges, contourEdgeMat));
      scene.add(cardStep);

      const realMat = idx < 3 ? gardenTurfMat : naturalHillsideMat;
      const realStep = new THREE.Mesh(stepGeo, realMat);
      realStep.position.set(step.xOffset, basePosY, step.zOffset);
      realStep.receiveShadow = true;
      realStep.castShadow = true;
      realStep.visible = false;
      scene.add(realStep);

      animatedRecords.push({
        cardMesh: cardStep,
        realMesh: realStep,
        posX: step.xOffset,
        basePosY,
        posZ: step.zOffset,
        phase: 1,
      });
    });

    // 5. THE HILLSIDE HOUSE (Accurate Architectural Model with Per-Part Transitions)
    const cardWhiteMat = new THREE.MeshStandardMaterial({
      color: '#ece5d5', // Calibrated warm museum board (prevents blown-out white glare)
      roughness: 0.86,
      metalness: 0.04,
    });
    const cardRoofMat = new THREE.MeshStandardMaterial({
      color: '#e2d9c5', // Distinct tonal value for roof and clerestory planes
      roughness: 0.82,
      metalness: 0.06,
    });
    const cardEdgeMat = new THREE.LineBasicMaterial({
      color: '#57534e', // Crisp laser-cut architectural edge definition
      transparent: true,
      opacity: 0.82,
    });
    const cardAcetateMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.2,
      metalness: 0.18,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const cardFrameMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      roughness: 0.72,
      metalness: 0.15,
    });
    const cardOakMat = new THREE.MeshStandardMaterial({
      color: '#d6c7ae', // Warm basswood/balsa architectural timber
      roughness: 0.8,
      metalness: 0.04,
    });
    const cardFoliageMat = new THREE.MeshStandardMaterial({
      color: '#d5cbb8',
      roughness: 0.92,
    });

    // Materials: Real World Master Build
    const concreteRealMat = new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      roughness: 0.74,
      metalness: 0.1,
    });
    const oakRealMat = new THREE.MeshStandardMaterial({
      color: '#d97706',
      roughness: 0.42,
      metalness: 0.08,
    });
    const steelRealMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.26,
      metalness: 0.86,
    });
    const glassRealMat = new THREE.MeshPhysicalMaterial({
      color: '#bae6fd',
      transmission: isSoftwareGl ? 0 : 0.78,
      opacity: isSoftwareGl ? 0.36 : 0.65,
      transparent: true,
      roughness: 0.06,
      metalness: 0.1,
      ior: 1.52,
      thickness: 0.35,
      depthWrite: false,
    });
    const plasterRealMat = new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      roughness: 0.85,
    });
    const paveRealMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      roughness: 0.78,
      metalness: 0.06,
    });
    const fabricRealMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.92,
    });
    const walnutRealMat = new THREE.MeshStandardMaterial({
      color: '#78350f',
      roughness: 0.48,
      metalness: 0.05,
    });
    const linenRealMat = new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      roughness: 0.9,
    });

    const getRealMaterial = (key: string): THREE.Material => {
      switch (key) {
        case 'concrete':
          return concreteRealMat;
        case 'oak':
          return oakRealMat;
        case 'steel':
          return steelRealMat;
        case 'glass':
          return glassRealMat;
        case 'plaster':
          return plasterRealMat;
        case 'pave':
          return paveRealMat;
        case 'fabric':
          return fabricRealMat;
        case 'walnut':
          return walnutRealMat;
        case 'linen':
          return linenRealMat;
        default:
          return concreteRealMat;
      }
    };

    const getCardMaterial = (part: HousePartDef): THREE.Material => {
      if (part.category === 'glass') return cardAcetateMat;
      if (part.category === 'frame') return cardFrameMat;
      if (part.category === 'stair' || part.materialKey === 'oak') return cardOakMat;
      if (part.category === 'roof') return cardRoofMat;
      return cardWhiteMat;
    };

    const parts = getHillsideHouseParts();

    parts.forEach((part) => {
      const w = Math.max(0.02, part.x1 - part.x0);
      const h = Math.max(0.02, part.y1 - part.y0);
      const d = Math.max(0.02, part.z1 - part.z0);
      const geo = new THREE.BoxGeometry(w, h, d);

      const posX = (part.x0 + part.x1) / 2;
      const posY = (part.y0 + part.y1) / 2;
      const posZ = (part.z0 + part.z1) / 2;

      const cardMesh = new THREE.Mesh(geo, getCardMaterial(part));
      cardMesh.position.set(posX, posY, posZ);
      cardMesh.castShadow = part.category !== 'glass';
      cardMesh.receiveShadow = true;
      if (part.category === 'glass') {
        cardMesh.renderOrder = 2;
      } else {
        const edges = new THREE.EdgesGeometry(geo);
        const line = new THREE.LineSegments(edges, cardEdgeMat);
        cardMesh.add(line);
      }
      scene.add(cardMesh);

      const realMesh = new THREE.Mesh(geo, getRealMaterial(part.materialKey));
      realMesh.position.set(posX, posY, posZ);
      realMesh.castShadow = part.category !== 'glass';
      realMesh.receiveShadow = true;
      realMesh.visible = false;
      if (part.category === 'glass') {
        realMesh.renderOrder = 2;
      } else {
        // Subtle architectural seam lines on real concrete, steel, and timber panels
        const realEdges = new THREE.EdgesGeometry(geo);
        const realLine = new THREE.LineSegments(
          realEdges,
          new THREE.LineBasicMaterial({
            color: part.materialKey === 'steel' ? '#0f172a' : '#475569',
            transparent: true,
            opacity: 0.28,
          })
        );
        realMesh.add(realLine);
      }
      scene.add(realMesh);

      animatedRecords.push({
        cardMesh,
        realMesh,
        posX,
        basePosY: posY,
        posZ,
        phase: part.phase,
        doorSliding: part.doorSliding,
      });
    });

    // 6. Composite Scale Figures & Sculpted Architectural Trees (No sharp white cone artifacts)
    const figures = getScaleFigures();
    figures.forEach((fig) => {
      const cardFigGroup = new THREE.Group();
      const realFigGroup = new THREE.Group();

      const torsoGeo = new THREE.CapsuleGeometry(0.13, 1.05, 6, 12);
      const headGeo = new THREE.SphereGeometry(0.14, 12, 12);

      const cardTorso = new THREE.Mesh(torsoGeo, cardOakMat);
      cardTorso.position.y = 0.72;
      cardTorso.castShadow = true;
      const cardHead = new THREE.Mesh(headGeo, cardOakMat);
      cardHead.position.y = 1.52;
      cardFigGroup.add(cardTorso, cardHead);
      cardFigGroup.position.set(fig.x, fig.y, fig.z);
      cardFigGroup.rotation.y = fig.rotation;
      scene.add(cardFigGroup);

      const realTorso = new THREE.Mesh(torsoGeo, steelRealMat);
      realTorso.position.y = 0.72;
      realTorso.castShadow = true;
      const realHead = new THREE.Mesh(headGeo, oakRealMat);
      realHead.position.y = 1.52;
      realFigGroup.add(realTorso, realHead);
      realFigGroup.position.set(fig.x, fig.y, fig.z);
      realFigGroup.rotation.y = fig.rotation;
      realFigGroup.visible = false;
      scene.add(realFigGroup);

      animatedRecords.push({
        cardMesh: cardFigGroup,
        realMesh: realFigGroup,
        posX: fig.x,
        basePosY: fig.y,
        posZ: fig.z,
        phase: 7,
      });
    });

    const cypressFoliageMat = new THREE.MeshStandardMaterial({
      color: '#166534',
      roughness: 0.84,
      metalness: 0.02,
    });
    const oliveFoliageMat = new THREE.MeshStandardMaterial({
      color: '#3f6212',
      roughness: 0.86,
      metalness: 0.02,
    });

    const trees = getArchitecturalTrees();
    trees.forEach((tree) => {
      const treeGroupCard = new THREE.Group();
      const treeGroupReal = new THREE.Group();

      if (tree.type === 'cypress') {
        const trunkHeight = 3.2 * tree.scale;
        const trunkGeo = new THREE.CylinderGeometry(0.06 * tree.scale, 0.1 * tree.scale, trunkHeight, 8);
        const cardTrunk = new THREE.Mesh(trunkGeo, cardOakMat);
        cardTrunk.position.y = trunkHeight / 2;
        treeGroupCard.add(cardTrunk);

        const realTrunk = new THREE.Mesh(trunkGeo, walnutRealMat);
        realTrunk.position.y = trunkHeight / 2;
        treeGroupReal.add(realTrunk);

        // Graduated laser-cut card discs for 1:100 model + organic ellipsoid tiers for 1:1 reality
        const discRadii = [0.95, 0.78, 0.58, 0.38];
        const discElevations = [0.9, 1.55, 2.2, 2.8];
        discRadii.forEach((r, idx) => {
          const discGeo = new THREE.CylinderGeometry(r * tree.scale, r * tree.scale, 0.09 * tree.scale, 16);
          const discMesh = new THREE.Mesh(discGeo, cardFoliageMat);
          discMesh.position.y = discElevations[idx] * tree.scale;
          discMesh.castShadow = true;
          treeGroupCard.add(discMesh);

          const tierGeo = new THREE.SphereGeometry(r * 0.92 * tree.scale, 12, 10);
          tierGeo.scale(1, 1.25, 1);
          const tierMesh = new THREE.Mesh(tierGeo, cypressFoliageMat);
          tierMesh.position.y = discElevations[idx] * tree.scale;
          tierMesh.castShadow = true;
          treeGroupReal.add(tierMesh);
        });
      } else {
        const trunkGeo = new THREE.CylinderGeometry(0.08 * tree.scale, 0.12 * tree.scale, 1.4 * tree.scale, 8);
        const cardTrunk = new THREE.Mesh(trunkGeo, cardOakMat);
        cardTrunk.position.y = 0.7 * tree.scale;
        treeGroupCard.add(cardTrunk);

        const cardSphereGeo = new THREE.SphereGeometry(1.05 * tree.scale, 12, 10);
        cardSphereGeo.scale(1.1, 0.82, 1.1);
        const cardCrown = new THREE.Mesh(cardSphereGeo, cardFoliageMat);
        cardCrown.position.y = 1.75 * tree.scale;
        cardCrown.castShadow = true;
        treeGroupCard.add(cardCrown);

        const realTrunk = new THREE.Mesh(trunkGeo, walnutRealMat);
        realTrunk.position.y = 0.7 * tree.scale;
        realTrunk.castShadow = true;
        const realCrown = new THREE.Mesh(cardSphereGeo, oliveFoliageMat);
        realCrown.position.y = 1.75 * tree.scale;
        realCrown.castShadow = true;
        treeGroupReal.add(realCrown, realTrunk);
      }

      treeGroupCard.position.set(tree.x, tree.y, tree.z);
      scene.add(treeGroupCard);

      treeGroupReal.position.set(tree.x, tree.y, tree.z);
      treeGroupReal.visible = false;
      scene.add(treeGroupReal);

      animatedRecords.push({
        cardMesh: treeGroupCard,
        realMesh: treeGroupReal,
        posX: tree.x,
        basePosY: tree.y,
        posZ: tree.z,
        phase: 6,
      });
    });

    // 7. Dual-Ring Harmonic Amber Scan Sweep Assembly
    const scanRingGroup = new THREE.Group();
    const outerRingGeo = new THREE.RingGeometry(0.88, 1.0, 64);
    outerRingGeo.rotateX(-Math.PI / 2);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#f59e0b',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const innerRingGeo = new THREE.RingGeometry(0.72, 0.85, 64);
    innerRingGeo.rotateX(-Math.PI / 2);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: '#fde68a',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    scanRingGroup.add(new THREE.Mesh(outerRingGeo, outerRingMat), new THREE.Mesh(innerRingGeo, innerRingMat));
    scanRingGroup.position.set(11, 0.12, -2);
    scanRingGroup.visible = false;
    scene.add(scanRingGroup);
    scanRingRef.current = scanRingGroup;

    // 8. Smooth Animation Loop using Three.js r186 THREE.Timer & MathUtils.damp
    let animId = 0;
    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      timer.update();
      const delta = Math.min(0.1, timer.getDelta());

      // Advance initial scroll-triggered / mount-triggered entrance choreography smoothly
      entranceProgressRef.current = THREE.MathUtils.damp(
        entranceProgressRef.current,
        1.0,
        prefersReducedMotion ? 20 : 2.2,
        delta
      );

      if (isPlaying) {
        setProgress((prev) => {
          let next = prev + delta * 0.12;
          if (next > 1.0) next = 0.0;
          progressRef.current = next;
          setModelState(calculateCardModelTransform(next));
          return next;
        });
      }

      const p = progressRef.current;
      const state = calculateCardModelTransform(p);
      const entProg = entranceProgressRef.current;

      // Update each architectural part with scroll-triggered entrance & radial Amber Wave material turn
      const slideOffset = state.doorOpenRatio * 3.6;

      for (let i = 0; i < animatedRecords.length; i++) {
        const rec = animatedRecords[i];
        const entrance = calculatePartEntranceTransition(rec.phase, entProg, p, prefersReducedMotion);
        const blend = calculatePartMaterialBlend(rec.posX, rec.posZ, rec.phase, p, prefersReducedMotion);

        rec.cardMesh.visible = blend.showCard && entrance.opacity > 0.02;
        rec.realMesh.visible = blend.showReal && entrance.opacity > 0.02;

        const targetY = rec.basePosY + entrance.yOffset + blend.waveLift;
        rec.cardMesh.position.y = targetY;
        rec.realMesh.position.y = targetY;

        rec.cardMesh.scale.setScalar(entrance.scale);
        rec.realMesh.scale.setScalar(entrance.scale);

        if (rec.doorSliding) {
          rec.cardMesh.position.z = rec.posZ + slideOffset;
          rec.realMesh.position.z = rec.posZ + slideOffset;
        }
      }

      // Expand amber scan wave ring during Phase 2
      if (scanRingRef.current) {
        const radius = Math.max(0.01, state.scanRadius);
        scanRingRef.current.scale.set(radius, 1, radius);
        scanRingRef.current.visible = state.scanRadius > 0.4 && state.scanRadius < 31.5;
      }

      // Lighting transitions across Phase 1 (Desk) -> Phase 2 (Amber Turn) -> Phase 3 (Turnkey 1:1)
      if (deskLampRef.current) {
        deskLampRef.current.intensity = state.lampIntensity;
      }
      if (sunLightRef.current) {
        sunLightRef.current.intensity = state.sunIntensity;
      }
      if (livingLightRef.current) {
        livingLightRef.current.intensity = state.interiorGlowIntensity;
      }
      if (mezzanineLightRef.current) {
        mezzanineLightRef.current.intensity = state.interiorGlowIntensity * 0.85;
      }

      // Frame-rate-independent camera damping with viewport-aware responsive coordinates & FOV
      if (cameraRef.current) {
        const curW = container.clientWidth || window.innerWidth;
        const curH = container.clientHeight || 660;
        const targetCam = calculateResponsiveCamera(p, curW, curH, 'cardModel');

        if (Math.abs(cameraRef.current.fov - targetCam.fov) > 0.1) {
          cameraRef.current.fov = targetCam.fov;
          cameraRef.current.updateProjectionMatrix();
        }

        const camLambda = prefersReducedMotion ? 18 : 6.5;
        cameraRef.current.position.x = THREE.MathUtils.damp(
          cameraRef.current.position.x,
          targetCam.x,
          camLambda,
          delta
        );
        cameraRef.current.position.y = THREE.MathUtils.damp(
          cameraRef.current.position.y,
          targetCam.y,
          camLambda,
          delta
        );
        cameraRef.current.position.z = THREE.MathUtils.damp(
          cameraRef.current.position.z,
          targetCam.z,
          camLambda,
          delta
        );
        cameraRef.current.lookAt(targetCam.targetX, targetCam.targetY, targetCam.targetZ);
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 660;
      const targetCam = calculateResponsiveCamera(progressRef.current, w, h, 'cardModel');
      cameraRef.current.aspect = w / h;
      cameraRef.current.fov = targetCam.fov;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
      rendererRef.current.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // 9. Interactive Touch & Drag Navigation on Mobile & Tablet
    let isDragging = false;
    let startX = 0;
    let startP = 0;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('button, a, input')) return;
      isDragging = true;
      startX = e.clientX;
      startP = progressRef.current;
      setHasInteracted(true);
      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const w = container.clientWidth || 360;
      const scrubRange = w * 0.85;
      const newP = Math.max(0, Math.min(1, startP + deltaX / scrubRange));
      setProgress(newP);
      progressRef.current = newP;
      setModelState(calculateCardModelTransform(newP));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        try {
          container.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    return () => {
      cancelAnimationFrame(animId);
      timer.dispose();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      renderer.dispose();
    };
  }, [isPlaying]);

  return (
    <div
      className={
        className ||
        'relative w-full h-[540px] xs:h-[600px] sm:h-[680px] md:h-[740px] bg-slate-950 overflow-hidden select-none border-b border-slate-800 touch-pan-y'
      }
    >
      {/* 3D WebGL Canvas */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
      />

      {/* Interactive Drag / Swipe Guidance Hint */}
      {!hasInteracted && (
        <div className="absolute top-16 sm:top-5 right-4 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 z-20 pointer-events-none flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/90 border border-amber-500/40 text-[10px] sm:text-[11px] text-amber-300 font-mono shadow-xl">
          <MoveHorizontal className="w-3.5 h-3.5 text-amber-400" />
          <span>Drag sideways to scrub 3D build</span>
        </div>
      )}

      {/* Top Left CAD Telemetry: Compact on Mobile (<640px) to Keep Hillside Unobstructed */}
      <div className="absolute top-3 left-3 sm:top-5 sm:left-5 z-20">
        {/* Mobile Mini Chip (<640px) */}
        <div className="sm:hidden flex items-center gap-1.5 bg-slate-950/92 border border-slate-800 rounded-full pl-3 pr-1 py-1 shadow-xl text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="font-mono text-amber-400 font-bold text-[10px] uppercase tabular-nums">
            {modelState.phaseIndex === 0
              ? '1:100 DESK'
              : modelState.phaseIndex === 1
              ? 'THE DIVE'
              : modelState.phaseIndex === 2
              ? 'MATERIAL TURN'
              : '1:1 REALITY'}
          </span>
          <button
            onClick={() => setShowMobileDetails(!showMobileDetails)}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 ml-1"
            title="Architectural Specs & Scale"
          >
            {showMobileDetails ? <X className="w-3 h-3" /> : <Info className="w-3 h-3" />}
          </button>
        </div>

        {/* Mobile Full Spec Drawer Modal (when toggled on small screens) */}
        {showMobileDetails && (
          <div className="sm:hidden fixed inset-x-4 top-16 z-50 p-4 rounded-2xl bg-slate-950/96 border border-slate-700 shadow-2xl text-xs space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-mono text-amber-400 font-bold text-[11px]">
                  ATELIER 1:100 · 06:10 SPEC
                </span>
              </div>
              <button
                onClick={() => setShowMobileDetails(false)}
                className="p-1 rounded-full text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-white font-black text-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{modelState.phaseName}</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {modelState.description}
            </p>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400 tabular-nums">
              <span>{modelState.scaleLabel}</span>
              <span className="text-amber-400 font-semibold">
                {modelState.heightAboveGardenM > 2
                  ? `${modelState.heightAboveGardenM.toFixed(1)}m in house`
                  : '1.8m eye level'}
              </span>
            </div>
          </div>
        )}

        {/* Tablet & Desktop Detailed Spec Card (>=640px) */}
        <div className="hidden sm:flex flex-col gap-1 px-4 py-2.5 rounded-2xl bg-slate-950/92 border border-slate-800 text-xs shadow-2xl pointer-events-none max-w-sm">
          <div className="flex items-center gap-2 text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider">
            <span>ATELIER 1:100</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400">HILLSIDE HOUSE</span>
          </div>

          <div className="text-white font-black text-sm tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{modelState.phaseName}</span>
          </div>

          <div className="text-slate-300 text-[11px] max-w-sm leading-snug">
            {modelState.description}
          </div>

          <div className="mt-1 pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400 tabular-nums">
            <span>{modelState.scaleLabel}</span>
            <span className="text-amber-400 font-semibold">
              {modelState.heightAboveGardenM > 2
                ? `${modelState.heightAboveGardenM.toFixed(1)}m in house`
                : '1.8m eye level'}
            </span>
          </div>
        </div>
      </div>

      {/* Top Right Quick Quote CTA (Tablet & Desktop) */}
      <div className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 flex items-center gap-2">
        {onOpenConsultation && (
          <button
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg transition-transform duration-150 hover:scale-105 whitespace-nowrap shrink-0"
          >
            <span>Quote This Build</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Bottom Center Ergonomic Collapsible Control Dock */}
      <div className="absolute bottom-2 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1rem)] max-w-3xl px-1 sm:px-4">
        <div className="relative bg-slate-950/95 border border-slate-700/90 rounded-2xl shadow-2xl p-3 sm:p-4 transition-all">
          {/* Collapse Toggle with 44px accessible touch target */}
          <button
            onClick={() => setIsDockCollapsed(!isDockCollapsed)}
            className="absolute -top-7 right-3 sm:right-4 px-3.5 py-1 rounded-t-lg bg-slate-950 border-t border-x border-slate-700 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 shadow-md whitespace-nowrap shrink-0"
          >
            {isDockCollapsed ? (
              <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            <span>{isDockCollapsed ? 'Show Controls' : 'Hide Controls'}</span>
          </button>

          {!isDockCollapsed && (
            <div className="space-y-2.5 sm:space-y-3">
              {/* Scrub Slider with Live Status */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`min-w-[44px] min-h-[44px] p-2.5 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                    isPlaying
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                      : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                  }`}
                  title={isPlaying ? 'Pause Auto-Transform' : 'Play Auto-Transform'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>

                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-mono text-slate-400 tabular-nums">
                    <span className="text-amber-400 font-bold flex items-center gap-1 truncate">
                      <Sliders className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">Progress: {Math.round(progress * 100)}%</span>
                    </span>
                    <span className="text-slate-300 font-semibold truncate ml-1">
                      {modelState.scaleLabel}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={progress}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setStage(val);
                    }}
                    className="w-full h-3 sm:h-2.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <button
                  onClick={() => setStage(0)}
                  className="min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center justify-center flex-shrink-0"
                  title="Reset to Desk Scale 1:100"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Stage Preset Buttons: Desk (1:100) -> Dive -> Amber Turn -> Turnkey (1:1) */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs">
                <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 sm:gap-1.5 w-full sm:w-auto">
                  <button
                    onClick={() => setStage(0.0)}
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg text-center font-mono border transition-colors text-[10px] sm:text-[11px] flex items-center justify-center whitespace-nowrap shrink-0 ${
                      progress < 0.2
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">1: Desk</span>
                    <span className="hidden sm:inline">1. The Desk (1:100)</span>
                  </button>

                  <button
                    onClick={() => setStage(0.28)}
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg text-center font-mono border transition-colors text-[10px] sm:text-[11px] flex items-center justify-center whitespace-nowrap shrink-0 ${
                      progress >= 0.2 && progress < 0.35
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">2: Dive</span>
                    <span className="hidden sm:inline">2. The Dive</span>
                  </button>

                  <button
                    onClick={() => setStage(0.55)}
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg text-center font-mono border transition-colors text-[10px] sm:text-[11px] flex items-center justify-center whitespace-nowrap shrink-0 ${
                      progress >= 0.35 && progress < 0.8
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">3: Turn</span>
                    <span className="hidden sm:inline">3. Material Turn</span>
                  </button>

                  <button
                    onClick={() => setStage(1.0)}
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg text-center font-mono border transition-colors text-[10px] sm:text-[11px] flex items-center justify-center whitespace-nowrap shrink-0 ${
                      progress >= 0.8
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-sm'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">4: 1:1</span>
                    <span className="hidden sm:inline">4. Walk-In (1:1)</span>
                  </button>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto pt-1 sm:pt-0">
                  <span className="text-[10px] text-slate-400 font-mono truncate">
                    {progress >= 0.8 ? 'Doors Opened' : 'Scrub to Enter'}
                  </span>
                  <a
                    href="https://wa.me/27760887418?text=Hi%20Yathin,%20I%20tested%20the%203D%20Hillside%20House%20hero%20and%20would%20like%20to%20discuss%20a%20similar%20turnkey%20build."
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[36px] inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-colors shadow-sm whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>WhatsApp Yathin</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
