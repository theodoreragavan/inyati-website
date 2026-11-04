---
name: threejs-skills
description: "Master router and Google AI Studio adaptation for Three.js r186 skills (fundamentals, geometry, materials, lighting, textures, animation, loaders, shaders, postprocessing, interaction, performance, react-three-fiber, asset-pipeline). Use when building, animating, optimizing, or debugging 3D scenes in Gemini in Google AI Studio."
---

# Three.js Skills Suite for Gemini in Google AI Studio

Adapted from `CloudAI-X/threejs-skills` (`three@0.186.1`, `@react-three/fiber@9.8`, `@react-three/drei@10.7`, `@gltf-transform/cli@4.5`) specifically for **Gemini in Google AI Studio Build** (React 19 + Vite + TypeScript SPA on Port 3000).

## Skill Routing Table

Load the matching specialized skill in `/.skills/<skill-name>/SKILL.md` before writing or modifying Three.js code:

### Core Three.js Engine & Fundamentals
| Skill | Path | When to Use |
| :--- | :--- | :--- |
| **threejs-fundamentals** | `/.skills/threejs-fundamentals/SKILL.md` | Scene, cameras, `WebGLRenderer`/`WebGPURenderer`, `THREE.Timer`, hierarchy, transforms, cleanup |
| **threejs-geometry** | `/.skills/threejs-geometry/SKILL.md` | Built-in shapes, `BufferGeometry`, `BufferGeometryUtils.mergeGeometries`, `InstancedMesh`, `BatchedMesh` |
| **threejs-materials** | `/.skills/threejs-materials/SKILL.md` | `MeshStandardMaterial`, `MeshPhysicalMaterial`, PBR properties, transmission, node materials |
| **threejs-lighting** | `/.skills/threejs-lighting/SKILL.md` | Physical light units (candela/lux/nits), `DirectionalLight`, `PointLight`, `SpotLight`, `RoomEnvironment`, shadows |
| **threejs-textures** | `/.skills/threejs-textures/SKILL.md` | Procedural `CanvasTexture`/`DataTexture`, `SRGBColorSpace` vs `NoColorSpace`, UV channels, anisotropy |
| **threejs-animation** | `/.skills/threejs-animation/SKILL.md` | `THREE.Timer`, `AnimationMixer`, `AnimationClip`, `THREE.MathUtils.damp`, scroll-driven & spring motion |
| **threejs-loaders** | `/.skills/threejs-loaders/SKILL.md` | `GLTFLoader`, `HDRLoader` (replaces `RGBELoader` in r186), Draco/meshopt/KTX2, async loading & disposal |
| **threejs-shaders** | `/.skills/threejs-shaders/SKILL.md` | GLSL `ShaderMaterial`, `onBeforeCompile`, WebGPU TSL (`Fn`, `positionLocal`, `oscSine`, `time`) |
| **threejs-postprocessing** | `/.skills/threejs-postprocessing/SKILL.md` | `EffectComposer` (WebGL) and `THREE.RenderPipeline` (WebGPU r186 replacement for `PostProcessing`) |
| **threejs-interaction** | `/.skills/threejs-interaction/SKILL.md` | `Raycaster`, pointer/touch scrubbing, `OrbitControls`, `MapControls`, responsive viewport picking |
| **threejs-performance** | `/.skills/threejs-performance/SKILL.md` | `renderer.info`, draw call reduction, GPU memory disposal, `compileAsync`, software-WebGL guards |
| **threejs-react-three-fiber** | `/.skills/threejs-react-three-fiber/SKILL.md` | React 19 + `@react-three/fiber` 9.8 + `@react-three/drei` 10.7 declarative scenes, `useFrame`, `Instances` |
| **threejs-asset-pipeline** | `/.skills/threejs-asset-pipeline/SKILL.md` | Compressing glTF assets with Draco, meshopt, KTX2, WebP, and `gltfjsx` |

### Architectural & Environmental Simulation (Advanced WebGPU/TSL)
| Skill | Path | When to Use |
| :--- | :--- | :--- |
| **threejs-sky-atmosphere-and-haze** | `/.skills/threejs-sky-atmosphere-and-haze/SKILL.md` | Atmospheric scattering, sun angles, aerial perspective, depth-aware haze, physical sky gradients |
| **threejs-ambient-contact-shading** | `/.skills/threejs-ambient-contact-shading/SKILL.md` | Ground indirect lighting, dynamic GTAO, contact shadows between building foundation and terrain |
| **threejs-scalable-real-time-shadows** | `/.skills/threejs-scalable-real-time-shadows/SKILL.md` | Directional cast shadows, cascaded shadow maps (CSM), architectural shadow stabilization under eaves |
| **threejs-procedural-vegetation** | `/.skills/threejs-procedural-vegetation/SKILL.md` | Hillside grass, shrubs, procedural tree growth, wind animation, terrain-aware eco placement |
| **threejs-procedural-buildings-and-cities** | `/.skills/threejs-procedural-buildings-and-cities/SKILL.md` | Architectural massing grammar, parametric facades, modular structural assemblies, site layout |

---

## Mandatory Google AI Studio & Gemini Environment Adaptations

When applying any `threejs-*` skill inside **Google AI Studio Build**, enforce these platform-specific adaptations over raw standalone HTML snippets:

1. **React 19 `useRef` Container Mounting (Never `document.body.appendChild`)**:
   - Always mount `renderer.domElement` into a dedicated `<div ref={mountRef} className="relative w-full h-full" />` inside a `useEffect` hook.
   - Size the renderer and camera aspect ratio from `container.clientWidth` and `container.clientHeight` (with a `ResizeObserver` or `window.addEventListener('resize', ...)`), never assuming full-window `window.innerWidth` unless the container is full-bleed.
   - Clean up in the `useEffect` return function: cancel animation loops (`renderer.setAnimationLoop(null)` or `cancelAnimationFrame(id)`), remove event listeners, and call `renderer.dispose()`.

2. **Three.js r186 API Upgrades**:
   - `THREE.Clock` is deprecated in r183+; prefer `const timer = new THREE.Timer(); timer.connect(document);` and call `timer.update()` once at the start of each frame before reading `timer.getDelta()` and `timer.getElapsed()`.
   - `RGBELoader` was renamed to `HDRLoader` (`three/addons/loaders/HDRLoader.js`).
   - `PCFSoftShadowMap` in r182+ logs a deprecation notice in favor of `PCFShadowMap` (`shadows="percentage"` in R3F).
   - Always import addons from `three/addons/...` (never `three/examples/jsm/...`).

3. **Software WebGL Guard & Hermetic Zero-404 Assets**:
   - Detect headless/software WebGL (`SwiftShader`, `llvmpipe`, `softpipe`) via `WEBGL_debug_renderer_info` and cap `pixelRatio` to `1`, disable expensive multi-pass `transmission` or shadow maps when `isSoftwareGl` is true, while keeping identical scene geometry and lighting intensities.
   - Use `RoomEnvironment` (`three/addons/environments/RoomEnvironment.js`) with `PMREMGenerator` for zero-404 studio PBR reflections instead of unhosted `.hdr` files.
   - Generate textures procedurally (`CanvasTexture`, `DataTexture`) with `texture.colorSpace = THREE.SRGBColorSpace` for color maps.

4. **Gemini API (`@google/genai`) Integration with 3D Scenes**:
   - When a user requests AI-driven 3D scene generation, material styling, or spatial narration, use the official `@google/genai` SDK (`new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })`) with structured JSON outputs (`responseSchema`) to drive procedural Three.js parameters, camera choreography, or shader uniforms safely.
