import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CulinaryCardSpec {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  ingredients: string[];
  accentHex: string;
  surfaceHex: string;
  inkHex: string;
  platePrimary: string;
  plateSecondary: string;
  basePos: [number, number, number];
  baseRot: [number, number, number];
  parallax: number;
  width: number;
  height: number;
}

const CARD_SPECS: CulinaryCardSpec[] = [
  {
    id: 'alu-posto',
    title: 'Alu Posto',
    subtitle: '22 min · Mild Comfort',
    badge: '95% Match',
    ingredients: ['Potatoes', 'Poppy Seeds', 'Mustard Oil'],
    accentHex: '#F2B749',
    surfaceHex: '#FAF8F4',
    inkHex: '#241E1C',
    platePrimary: '#E07A3F',
    plateSecondary: '#F2B749',
    basePos: [0.05, 0.08, 0.55],
    baseRot: [-0.04, -0.14, -0.02],
    parallax: 1.0,
    width: 2.35,
    height: 3.05,
  },
  {
    id: 'palak-paneer',
    title: 'Palak Paneer',
    subtitle: '28 min · North Indian',
    badge: 'Use Soon',
    ingredients: ['Spinach', 'Paneer', 'Garlic'],
    accentHex: '#2D5A4C',
    surfaceHex: '#F0F5F2',
    inkHex: '#241E1C',
    platePrimary: '#2D5A4C',
    plateSecondary: '#84B09B',
    basePos: [-1.85, 0.62, -0.45],
    baseRot: [0.05, 0.24, 0.08],
    parallax: 0.72,
    width: 1.92,
    height: 2.48,
  },
  {
    id: 'dal-tadka',
    title: 'Dal Tadka',
    subtitle: '20 min · Staple Ready',
    badge: 'Pantry Fit',
    ingredients: ['Toor Dal', 'Cumin', 'Ghee'],
    accentHex: '#E07A3F',
    surfaceHex: '#FBF4EA',
    inkHex: '#241E1C',
    platePrimary: '#D99E26',
    plateSecondary: '#E07A3F',
    basePos: [1.82, -0.68, 0.15],
    baseRot: [-0.06, -0.26, -0.08],
    parallax: 1.22,
    width: 1.88,
    height: 2.42,
  },
  {
    id: 'pantry-alert',
    title: 'Smart Pantry',
    subtitle: '3 items tracked',
    badge: 'Live Sync',
    ingredients: ['Coriander', 'Tomatoes', 'Green Chilli'],
    accentHex: '#D8B878',
    surfaceHex: '#214438',
    inkHex: '#FAF8F4',
    platePrimary: '#F2B749',
    plateSecondary: '#4E8673',
    basePos: [1.55, 1.15, -1.05],
    baseRot: [0.06, -0.2, 0.06],
    parallax: 0.48,
    width: 1.72,
    height: 2.15,
  },
];

// Reusable math helpers at module scope to prevent GC in animation loop
const _pointer = new THREE.Vector2(0, 0);
const _raycaster = new THREE.Raycaster();
const _targetScale = new THREE.Vector3();

function createRoundedCardShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createCardFrontTexture(
  spec: CulinaryCardSpec,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 664;
  const ctx = canvas.getContext('2d')!;

  const isDark = spec.surfaceHex.toLowerCase() === '#214438';

  // Background surface
  ctx.fillStyle = spec.surfaceHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle woven linen grain
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(36,30,28,0.025)';
  for (let i = 0; i < 650; i++) {
    const gx = (i * 197) % canvas.width;
    const gy = (i * 353) % canvas.height;
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Top accent ribbon
  ctx.fillStyle = spec.accentHex;
  ctx.fillRect(0, 0, canvas.width, 18);

  // Outer editorial hairline frame
  ctx.strokeStyle = isDark ? 'rgba(242,183,73,0.38)' : 'rgba(36,30,28,0.12)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 22, 34, canvas.width - 44, canvas.height - 56, 28);
  ctx.stroke();

  // Top badge (clean editorial tag)
  drawRoundedRect(ctx, 46, 58, 178, 44, 22);
  ctx.fillStyle = isDark ? 'rgba(242,183,73,0.18)' : 'rgba(45,90,76,0.11)';
  ctx.fill();
  ctx.fillStyle = isDark ? '#F2B749' : '#2D5A4C';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.badge, 70, 81);

  // Top-right gold index mark
  ctx.beginPath();
  ctx.arc(canvas.width - 68, 80, 12, 0, Math.PI * 2);
  ctx.fillStyle = spec.accentHex;
  ctx.fill();

  // Center stylized top-down ceramic plate artwork
  const cx = canvas.width / 2;
  const cy = 278;

  // Soft plate shadow
  ctx.beginPath();
  ctx.arc(cx + 8, cy + 16, 132, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? 'rgba(0,0,0,0.32)' : 'rgba(36,30,28,0.12)';
  ctx.fill();

  // Outer ceramic rim
  ctx.beginPath();
  ctx.arc(cx, cy, 130, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#FAF8F4' : '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = isDark ? '#D8B878' : 'rgba(36,30,28,0.1)';
  ctx.stroke();

  // Inner food bowl gradient
  const grad = ctx.createRadialGradient(cx - 28, cy - 28, 12, cx, cy, 102);
  grad.addColorStop(0, spec.plateSecondary);
  grad.addColorStop(1, spec.platePrimary);
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Glossy oil/broth specular crescent
  ctx.beginPath();
  ctx.arc(cx - 22, cy - 26, 62, Math.PI * 1.05, Math.PI * 1.65);
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Subtle garnish dots (cardamom/herb/sesame accents)
  const garnishPositions = [
    [-34, -12, 10, '#FAF8F4'],
    [22, -28, 8, '#174D35'],
    [36, 18, 11, '#FBF3DF'],
    [-16, 30, 9, '#174D35'],
    [4, 2, 13, 'rgba(255,255,255,0.75)'],
    [-44, 24, 6, '#F2B749'],
    [16, 40, 7, '#241E1C'],
  ] as const;
  garnishPositions.forEach(([ox, oy, r, col]) => {
    ctx.beginPath();
    ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  // Title typography
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = spec.inkHex;
  ctx.font = '700 46px Georgia, serif';
  ctx.fillText(spec.title, 48, 482);

  // Subtitle
  ctx.fillStyle = isDark ? 'rgba(250,248,244,0.78)' : '#5A524C';
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(spec.subtitle, 48, 520);

  // Divider line
  ctx.strokeStyle = isDark ? 'rgba(250,248,244,0.18)' : 'rgba(36,30,28,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, 548);
  ctx.lineTo(canvas.width - 48, 548);
  ctx.stroke();

  // Ingredients footer row (unboxed editorial text)
  ctx.fillStyle = isDark ? '#F2B749' : '#2D5A4C';
  ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(spec.ingredients.join('  ·  '), 48, 594);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createCardBackTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 664;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#204237';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle gold double-border pattern
  ctx.strokeStyle = 'rgba(242,183,73,0.45)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 28, 28, canvas.width - 56, canvas.height - 56, 24);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(242,183,73,0.2)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 44, 44, canvas.width - 88, canvas.height - 88, 18);
  ctx.stroke();

  // Center emblem
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 62, 0, Math.PI * 2);
  ctx.strokeStyle = '#F2B749';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#F2B749';
  ctx.font = '700 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RS', canvas.width / 2, canvas.height / 2);

  ctx.fillStyle = 'rgba(250,248,244,0.65)';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('RASOISUTRA', canvas.width / 2, canvas.height / 2 + 110);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(16,32,26,0.42)');
  grad.addColorStop(0.55, 'rgba(16,32,26,0.16)');
  grad.addColorStop(1, 'rgba(16,32,26,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function HeroThreeCards() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(CARD_SPECS[0].id);
  const [clickPulse, setClickPulse] = useState(0);
  const selectedCard = CARD_SPECS.find((c) => c.id === selectedId) ?? CARD_SPECS[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL strictly for rendering cost pacing
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 7.6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Procedural studio environment map for brushed brass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfef9f0, 0x1a392f, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    keyLight.position.set(4.5, 5.2, 6.2);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.0;
      keyLight.shadow.camera.bottom = -4.0;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf2b749, 0.9);
    rimLight.position.set(-4.2, 2.2, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xcfe4dc, 0.65);
    fillLight.position.set(-3.5, -2.0, 4.0);
    scene.add(fillLight);

    // Stage group tilted subtly by cursor
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Track disposable resources cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Ground contact shadow plane
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(7.2, 2.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    geometries.push(shadowGeo);
    materials.push(shadowMat);
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.position.set(0, -2.15, -0.35);
    contactShadow.rotation.x = -Math.PI / 2.2;
    scene.add(contactShadow);

    // Shared materials with varied roughness >= 0.25 between adjacent parts
    const brassTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9a741,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.75,
      clearcoat: 0.4,
    });
    materials.push(brassTrimMat);

    const backTex = createCardBackTexture(maxAnisotropy);
    textures.push(backTex);
    const cardBackMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.85,
      metalness: 0.04,
    });
    materials.push(cardBackMat);

    interface CardRuntime {
      spec: CulinaryCardSpec;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      hoverProgress: number;
      bumpImpulse: number;
      phaseOffset: number;
    }

    const cards: CardRuntime[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    CARD_SPECS.forEach((spec, idx) => {
      const group = new THREE.Group();
      group.position.set(spec.basePos[0], spec.basePos[1], spec.basePos[2]);
      group.rotation.set(spec.baseRot[0], spec.baseRot[1], spec.baseRot[2]);

      const depth = 0.095;
      const bodyShape = createRoundedCardShape(spec.width, spec.height, 0.14);
      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
        depth,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.025,
        bevelThickness: 0.025,
      });
      bodyGeo.center();
      geometries.push(bodyGeo);

      // Part 1: Thick beveled brass/ceramic edge chassis
      const chassisMat = new THREE.MeshStandardMaterial({
        color: spec.id === 'pantry-alert' ? 0x17352b : 0xf4eee4,
        roughness: 0.52,
        metalness: 0.06,
      });
      materials.push(chassisMat);

      const chassis = new THREE.Mesh(bodyGeo, chassisMat);
      chassis.castShadow = !isSoftwareGl;
      chassis.receiveShadow = !isSoftwareGl;
      group.add(chassis);

      // Part 2: Laminated front artwork face (glossy clearcoat delta vs matte chassis)
      const faceGeo = new THREE.PlaneGeometry(spec.width - 0.06, spec.height - 0.06);
      geometries.push(faceGeo);
      const frontTex = createCardFrontTexture(spec, maxAnisotropy);
      textures.push(frontTex);
      const frontMat = new THREE.MeshPhysicalMaterial({
        map: frontTex,
        roughness: 0.28,
        metalness: 0.03,
        clearcoat: 0.7,
        clearcoatRoughness: 0.16,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      materials.push(frontMat);

      const frontFace = new THREE.Mesh(faceGeo, frontMat);
      frontFace.position.z = depth / 2 + 0.0265;
      group.add(frontFace);

      // Part 3: Matte paper back face
      const backFace = new THREE.Mesh(faceGeo, cardBackMat);
      backFace.position.z = -(depth / 2 + 0.0265);
      backFace.rotation.y = Math.PI;
      group.add(backFace);

      // Part 4: Brushed brass top clasp bar
      const claspGeo = new THREE.BoxGeometry(spec.width * 0.34, 0.08, depth + 0.072);
      geometries.push(claspGeo);
      const claspMesh = new THREE.Mesh(claspGeo, brassTrimMat);
      claspMesh.position.set(0, spec.height / 2 + 0.005, 0);
      claspMesh.castShadow = !isSoftwareGl;
      group.add(claspMesh);

      // Part 5: Brushed brass corner pin rivet
      const pinGeo = new THREE.CylinderGeometry(0.042, 0.042, depth + 0.076, 18);
      geometries.push(pinGeo);
      const pinMesh = new THREE.Mesh(pinGeo, brassTrimMat);
      pinMesh.rotation.x = Math.PI / 2;
      pinMesh.position.set(spec.width / 2 - 0.2, spec.height / 2 - 0.2, 0);
      group.add(pinMesh);

      // Simplified raycast proxy mesh
      const hitGeo = new THREE.BoxGeometry(spec.width + 0.1, spec.height + 0.1, depth + 0.12);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      geometries.push(hitGeo);
      materials.push(hitMat);
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData.cardId = spec.id;
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      stageGroup.add(group);
      cards.push({
        spec,
        group,
        hitMesh,
        hoverProgress: 0,
        bumpImpulse: 0,
        phaseOffset: idx * 1.45,
      });
    });

    // Subtle 3D spice & brass accent props floating in real Z depth
    const accentGroup = new THREE.Group();
    const spiceOrbGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const spiceRingGeo = new THREE.TorusGeometry(0.24, 0.028, 12, 36);
    geometries.push(spiceOrbGeo, spiceRingGeo);

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xe07a3f,
      roughness: 0.42,
      metalness: 0.05,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf2b749,
      roughness: 0.3,
      metalness: 0.65,
    });
    materials.push(terracottaMat, goldMat);

    const orb1 = new THREE.Mesh(spiceOrbGeo, goldMat);
    orb1.position.set(-2.55, -1.25, 0.6);
    accentGroup.add(orb1);

    const orb2 = new THREE.Mesh(spiceOrbGeo, terracottaMat);
    orb2.scale.setScalar(0.85);
    orb2.position.set(2.55, 0.25, 0.35);
    accentGroup.add(orb2);

    const ring1 = new THREE.Mesh(spiceRingGeo, brassTrimMat);
    ring1.position.set(-1.35, -1.48, 0.85);
    ring1.rotation.set(0.6, 0.4, 0.2);
    accentGroup.add(ring1);

    const ring2 = new THREE.Mesh(spiceRingGeo, brassTrimMat);
    ring2.scale.setScalar(0.75);
    ring2.position.set(0.85, 1.85, -0.7);
    ring2.rotation.set(-0.5, 0.8, 0.1);
    accentGroup.add(ring2);

    stageGroup.add(accentGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Cursor tracking & raycasting interaction
    let targetCursorX = 0;
    let targetCursorY = 0;
    let hoveredCardId: string | null = null;
    let lastRaycastTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetCursorX = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      targetCursorY = THREE.MathUtils.clamp(ny, -1.2, 1.2);

      // Throttle raycasting for crisp hover feedback without CPU spikes
      const now = performance.now();
      if (now - lastRaycastTime < 45) return;
      lastRaycastTime = now;

      _pointer.set(nx, ny);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitMeshes, false);
      hoveredCardId = hits.length > 0 ? String(hits[0].object.userData.cardId) : null;
      container.style.cursor = hoveredCardId ? 'pointer' : 'grab';
    };

    const handlePointerLeave = () => {
      targetCursorX = 0;
      targetCursorY = 0;
      hoveredCardId = null;
      container.style.cursor = 'grab';
    };

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _pointer.set(nx, ny);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = String(hits[0].object.userData.cardId);
        const runtime = cards.find((c) => c.spec.id === id);
        if (runtime) {
          runtime.bumpImpulse = 1.0;
          setSelectedId(id);
          setClickPulse((p) => p + 1);
        }
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    container.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      // Pull camera slightly back on narrow viewports so all 4 cards remain fully framed
      camera.position.z = w < 460 ? 9.1 : 7.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth cursor-responsive stage tilt
      const targetStageRotY = targetCursorX * 0.24;
      const targetStageRotX = -targetCursorY * 0.16;
      stageGroup.rotation.y = THREE.MathUtils.damp(stageGroup.rotation.y, targetStageRotY, 5.5, delta);
      stageGroup.rotation.x = THREE.MathUtils.damp(stageGroup.rotation.x, targetStageRotX, 5.5, delta);

      cards.forEach((card) => {
        const isHovered = hoveredCardId === card.spec.id;
        card.hoverProgress = THREE.MathUtils.damp(card.hoverProgress, isHovered ? 1 : 0, 8, delta);
        card.bumpImpulse = THREE.MathUtils.damp(card.bumpImpulse, 0, 6.5, delta);

        const floatY = prefersReduced ? 0 : Math.sin(elapsed * 1.15 + card.phaseOffset) * 0.09;
        const floatRot = prefersReduced ? 0 : Math.cos(elapsed * 0.85 + card.phaseOffset) * 0.025;

        const px = targetCursorX * 0.18 * card.spec.parallax;
        const py = targetCursorY * 0.14 * card.spec.parallax;

        const desiredX = card.spec.basePos[0] + px;
        const desiredY = card.spec.basePos[1] + py + floatY + card.hoverProgress * 0.14;
        const desiredZ =
          card.spec.basePos[2] + card.hoverProgress * 0.58 + card.bumpImpulse * 0.42;

        card.group.position.x = THREE.MathUtils.damp(card.group.position.x, desiredX, 6.5, delta);
        card.group.position.y = THREE.MathUtils.damp(card.group.position.y, desiredY, 6.5, delta);
        card.group.position.z = THREE.MathUtils.damp(card.group.position.z, desiredZ, 7.5, delta);

        const desiredRotY =
          card.spec.baseRot[1] + targetCursorX * 0.22 * card.spec.parallax + card.bumpImpulse * 0.35;
        const desiredRotX =
          card.spec.baseRot[0] - targetCursorY * 0.18 * card.spec.parallax + floatRot;
        const desiredRotZ = card.spec.baseRot[2] + card.bumpImpulse * -0.05;

        card.group.rotation.y = THREE.MathUtils.damp(card.group.rotation.y, desiredRotY, 6.5, delta);
        card.group.rotation.x = THREE.MathUtils.damp(card.group.rotation.x, desiredRotX, 6.5, delta);
        card.group.rotation.z = THREE.MathUtils.damp(card.group.rotation.z, desiredRotZ, 6.5, delta);

        const scaleAmt = 1 + card.hoverProgress * 0.06 + card.bumpImpulse * 0.06;
        _targetScale.set(scaleAmt, scaleAmt, scaleAmt);
        card.group.scale.lerp(_targetScale, 1 - Math.exp(-10 * delta));
      });

      if (!prefersReduced) {
        accentGroup.rotation.z = Math.sin(elapsed * 0.32) * 0.04;
        ring1.rotation.y = elapsed * 0.45;
        ring2.rotation.x = -elapsed * 0.35;
        orb1.position.y = -1.25 + Math.sin(elapsed * 1.4) * 0.12;
        orb2.position.y = 0.25 + Math.cos(elapsed * 1.2) * 0.12;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(animate);
      else frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Dedicated isolated WebGL mount container */}
      <div
        ref={mountRef}
        className="relative w-full h-[384px] sm:h-[448px] lg:h-[496px] select-none touch-pan-y"
        role="img"
        aria-label="Interactive 3D recipe and pantry cards that respond to cursor movement and clicks"
      />

      {/* Clean static bottom readout (no backdrop-blur over WebGL, no pulsating dots) */}
      <div
        key={`${selectedCard.id}-${clickPulse}`}
        className="mt-2 inline-flex flex-wrap items-center justify-center gap-2 rounded-[16px] border border-[rgba(242,183,73,0.32)] bg-[#1F4035] px-4 py-2 text-[13px] text-[#FAF8F4] transition-transform duration-200"
      >
        <span className="font-semibold text-[#F2B749]">{selectedCard.title}</span>
        <span className="text-[#FAF8F4]/45" aria-hidden="true">·</span>
        <span className="text-[#E6E0D7]">{selectedCard.badge}</span>
        <span className="text-[#FAF8F4]/45" aria-hidden="true">·</span>
        <span className="text-[#CFC8C0]">Move cursor or click any 3D card</span>
      </div>
    </div>
  );
}
