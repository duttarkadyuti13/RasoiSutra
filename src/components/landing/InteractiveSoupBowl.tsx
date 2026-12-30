import React, { useCallback, useEffect, useRef, useState } from 'react';

type IngredientKind = 'noodle' | 'carrot' | 'herb' | 'pepperGreen' | 'pepperRed' | 'spice' | 'oil';

interface Ingredient {
  kind: IngredientKind;
  x: number; // normalized relative to soupRadius (-1..1)
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  size: number;
  secondarySize: number;
  curve: number;
  color: string;
  highlight: string;
  depth: number; // 0.65 (slightly submerged) .. 1 (surface)
  phase: number;
}

interface Ripple {
  x: number; // normalized (-1..1)
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
}

interface WakeArc {
  x: number;
  y: number;
  angle: number;
  speed: number;
  life: number;
  maxLife: number;
  size: number;
}

interface SteamPuff {
  originX: number; // normalized (-0.55..0.55)
  originY: number;
  age: number;
  life: number;
  speed: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  startSize: number;
  endSize: number;
  maxAlpha: number;
}

function createInitialIngredients(): Ingredient[] {
  const list: Ingredient[] = [];
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const placeInRing = (minR: number, maxR: number) => {
    const r = Math.sqrt(minR * minR + rand() * (maxR * maxR - minR * minR));
    const theta = rand() * Math.PI * 2;
    return { x: Math.cos(theta) * r, y: Math.sin(theta) * r, theta };
  };

  // Tender small golden-cream noodles (NOT letters/numbers!)
  for (let i = 0; i < 15; i++) {
    const p = placeInRing(0.14, 0.78);
    list.push({
      kind: 'noodle',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: p.theta + Math.PI * 0.5 + (rand() - 0.5) * 0.9,
      vAngle: 0,
      size: 0.14 + rand() * 0.08,
      secondarySize: 0.02 + rand() * 0.008,
      curve: (rand() > 0.5 ? 1 : -1) * (0.04 + rand() * 0.045),
      color: i % 3 === 0 ? '#F2CE7E' : '#F7DFA0',
      highlight: '#FFF6D6',
      depth: 0.74 + rand() * 0.22,
      phase: rand() * Math.PI * 2,
    });
  }

  // Finely diced amber carrots
  for (let i = 0; i < 15; i++) {
    const p = placeInRing(0.1, 0.8);
    list.push({
      kind: 'carrot',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.042 + rand() * 0.018,
      secondarySize: 0.036 + rand() * 0.015,
      curve: 0,
      color: i % 2 === 0 ? '#EB7F2A' : '#DC6B1E',
      highlight: '#F9B068',
      depth: 0.78 + rand() * 0.2,
      phase: rand() * Math.PI * 2,
    });
  }

  // Fresh coriander & herb leaves
  for (let i = 0; i < 18; i++) {
    const p = placeInRing(0.08, 0.84);
    list.push({
      kind: 'herb',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.038 + rand() * 0.026,
      secondarySize: 0.02 + rand() * 0.012,
      curve: 0,
      color: i % 3 === 0 ? '#2E6F40' : i % 3 === 1 ? '#3F8651' : '#255833',
      highlight: '#68B074',
      depth: 0.92 + rand() * 0.08,
      phase: rand() * Math.PI * 2,
    });
  }

  // Fine green scallion / bell pepper specks
  for (let i = 0; i < 10; i++) {
    const p = placeInRing(0.16, 0.82);
    list.push({
      kind: 'pepperGreen',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.03 + rand() * 0.012,
      secondarySize: 0.022 + rand() * 0.008,
      curve: 0,
      color: '#5C9B4F',
      highlight: '#95CA80',
      depth: 0.9,
      phase: rand() * Math.PI * 2,
    });
  }

  // Fine red chilli / bell pepper flecks
  for (let i = 0; i < 9; i++) {
    const p = placeInRing(0.12, 0.78);
    list.push({
      kind: 'pepperRed',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.024 + rand() * 0.014,
      secondarySize: 0.018 + rand() * 0.008,
      curve: 0,
      color: '#B8291A',
      highlight: '#EC6D52',
      depth: 0.88,
      phase: rand() * Math.PI * 2,
    });
  }

  // Cracked black pepper & toasted cumin grains
  for (let i = 0; i < 28; i++) {
    const p = placeInRing(0.05, 0.88);
    list.push({
      kind: 'spice',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.008 + rand() * 0.009,
      secondarySize: 0.005 + rand() * 0.004,
      curve: 0,
      color: i % 2 === 0 ? '#362115' : '#5E381A',
      highlight: '#8C5B32',
      depth: 0.96,
      phase: rand() * Math.PI * 2,
    });
  }

  // Glistening seasoning oil droplets (ghee / mustard oil pearls)
  for (let i = 0; i < 18; i++) {
    const p = placeInRing(0.08, 0.86);
    list.push({
      kind: 'oil',
      x: p.x,
      y: p.y,
      vx: 0,
      vy: 0,
      angle: rand() * Math.PI * 2,
      vAngle: 0,
      size: 0.018 + rand() * 0.036,
      secondarySize: 0.018 + rand() * 0.032,
      curve: 0,
      color: 'rgba(248, 198, 78, 0.56)',
      highlight: 'rgba(255, 248, 214, 0.82)',
      depth: 1,
      phase: rand() * Math.PI * 2,
    });
  }

  return list;
}

function createSteamPuffs(): SteamPuff[] {
  const puffs: SteamPuff[] = [];
  for (let i = 0; i < 14; i++) {
    const life = 4.2 + (i % 5) * 0.7;
    puffs.push({
      originX: ((i % 7) - 3) * 0.16 + Math.sin(i * 2.1) * 0.05,
      originY: Math.cos(i * 1.7) * 0.25,
      age: (i / 14) * life,
      life,
      speed: 0.14 + (i % 4) * 0.025,
      driftAmp: 0.05 + (i % 3) * 0.025,
      driftFreq: 1.1 + (i % 4) * 0.3,
      phase: i * 1.35,
      startSize: 0.14 + (i % 3) * 0.04,
      endSize: 0.44 + (i % 4) * 0.08,
      maxAlpha: 0.085 + (i % 3) * 0.028,
    });
  }
  return puffs;
}

// Handcrafted clay speckle points around the ceramic rim
const RIM_SPECKLES = Array.from({ length: 48 }, (_, i) => {
  const angle = i * 2.39996;
  const radiusFactor = 0.82 + ((i * 17) % 100) / 100 * 0.16;
  return {
    angle,
    radiusFactor,
    size: 0.8 + (i % 3) * 0.55,
    alpha: 0.14 + (i % 4) * 0.05,
  };
});

export function InteractiveSoupBowl() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isInsideSoup, setIsInsideSoup] = useState(false);

  // Mutable simulation refs (zero React re-renders per frame!)
  const simRef = useRef({
    ingredients: createInitialIngredients(),
    ripples: [] as Ripple[],
    wakes: [] as WakeArc[],
    steam: createSteamPuffs(),
    swirlAngle: 0,
    angularVel: 0.04, // subtle warm resting convection
    surfaceEnergy: 0,
    pointerInside: false,
    pointerX: 0, // normalized relative to soupRadius
    pointerY: 0,
    prevPointerX: 0,
    prevPointerY: 0,
    spoonX: 0, // smoothed spoon tip position
    spoonY: 0,
    spoonAngle: -0.68, // resting diagonal handle angle
    spoonTargetAngle: -0.68,
    spoonAlpha: 0,
    spoonSoupFill: 0.65, // 0.55..1 dynamic scoop fullness when stirring
    spoonSloshX: 0, // broth slosh shift inside spoon basin
    spoonSloshY: 0,
    lastRippleTime: 0,
    lastWakeTime: 0,
    interacted: false,
    width: 480,
    height: 460,
    cx: 240,
    cy: 248,
    bowlRadius: 176,
    soupRadius: 141,
  });

  const updateGeometry = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(280, Math.round(rect.width));
    const height = Math.max(300, Math.round(rect.height));

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    const bowlRadius = Math.min(width * 0.41, height * 0.415, 198);
    const soupRadius = bowlRadius * 0.8;

    const sim = simRef.current;
    sim.width = width;
    sim.height = height;
    sim.cx = width * 0.5;
    // Slight vertical offset leaves serene headspace for rising steam trails
    sim.cy = height * 0.555;
    sim.bowlRadius = bowlRadius;
    sim.soupRadius = soupRadius;
  }, []);

  useEffect(() => {
    updateGeometry();
    const resizeObserver = new ResizeObserver(updateGeometry);
    if (containerRef.current) resizeObserver.observe(containerRef.current);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return () => resizeObserver.disconnect();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();

    const drawBowlAndSoup = (timeSec: number, dt: number) => {
      const sim = simRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height, cx, cy, bowlRadius, soupRadius } = sim;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle kitchen tabletop surface & soft linen napkin accent
      ctx.save();
      const tableGlow = ctx.createRadialGradient(
        cx - bowlRadius * 0.45,
        cy - bowlRadius * 0.55,
        bowlRadius * 0.1,
        cx,
        cy,
        Math.max(width, height) * 0.78
      );
      tableGlow.addColorStop(0, 'rgba(242, 183, 73, 0.12)');
      tableGlow.addColorStop(0.5, 'rgba(45, 90, 76, 0.08)');
      tableGlow.addColorStop(1, 'rgba(18, 36, 31, 0.35)');
      ctx.fillStyle = tableGlow;
      ctx.fillRect(0, 0, width, height);

      // Subtle folded earthy linen corner peeking beneath upper-right / bottom-left of bowl
      ctx.translate(cx - bowlRadius * 0.62, cy + bowlRadius * 0.52);
      ctx.rotate(-0.24);
      ctx.fillStyle = 'rgba(224, 122, 63, 0.13)';
      ctx.strokeStyle = 'rgba(242, 183, 73, 0.18)';
      ctx.lineWidth = 1;
      const nw = bowlRadius * 1.15;
      const nh = bowlRadius * 0.75;
      ctx.beginPath();
      ctx.roundRect(-nw * 0.5, -nh * 0.45, nw, nh, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 2. Grounded directional ambient shadow beneath ceramic bowl
      ctx.save();
      const castShadow = ctx.createRadialGradient(
        cx + bowlRadius * 0.09,
        cy + bowlRadius * 0.12,
        bowlRadius * 0.65,
        cx + bowlRadius * 0.11,
        cy + bowlRadius * 0.14,
        bowlRadius * 1.24
      );
      castShadow.addColorStop(0, 'rgba(12, 22, 18, 0.62)');
      castShadow.addColorStop(0.58, 'rgba(12, 22, 18, 0.28)');
      castShadow.addColorStop(1, 'rgba(12, 22, 18, 0)');
      ctx.fillStyle = castShadow;
      ctx.beginPath();
      ctx.arc(cx + bowlRadius * 0.09, cy + bowlRadius * 0.12, bowlRadius * 1.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Handcrafted stoneware ceramic bowl outer body & rim
      ctx.save();
      const outerGrad = ctx.createLinearGradient(
        cx - bowlRadius,
        cy - bowlRadius,
        cx + bowlRadius,
        cy + bowlRadius
      );
      outerGrad.addColorStop(0, '#F8F3EB');
      outerGrad.addColorStop(0.32, '#EFE6D7');
      outerGrad.addColorStop(0.68, '#D7C9B4');
      outerGrad.addColorStop(1, '#AE9C85');
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, bowlRadius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle glossy highlight rim edge top-left
      ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
      ctx.lineWidth = Math.max(1.5, bowlRadius * 0.012);
      ctx.beginPath();
      ctx.arc(cx, cy, bowlRadius - 1, Math.PI * 0.92, Math.PI * 1.72);
      ctx.stroke();

      // Delicate toasted stoneware speckles along rim
      for (const sp of RIM_SPECKLES) {
        const sr = bowlRadius * sp.radiusFactor;
        const sx = cx + Math.cos(sp.angle) * sr;
        const sy = cy + Math.sin(sp.angle) * sr;
        ctx.fillStyle = `rgba(110, 88, 66, ${sp.alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner sloping ceramic thickness wall (gives genuine bowl depth)
      const innerRimGrad = ctx.createLinearGradient(
        cx - bowlRadius * 0.85,
        cy - bowlRadius * 0.85,
        cx + bowlRadius * 0.85,
        cy + bowlRadius * 0.85
      );
      innerRimGrad.addColorStop(0, '#C7B8A2');
      innerRimGrad.addColorStop(0.45, '#E8DFCF');
      innerRimGrad.addColorStop(0.85, '#B7A58E');
      innerRimGrad.addColorStop(1, '#9A8871');
      ctx.fillStyle = innerRimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, bowlRadius * 0.855, 0, Math.PI * 2);
      ctx.fill();

      // Crisp inner rim lip ring
      ctx.strokeStyle = 'rgba(92, 74, 58, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, bowlRadius * 0.855, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Soup surface (clipped cleanly inside inner soup radius!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, soupRadius, 0, Math.PI * 2);
      ctx.clip();

      // Rich roasted tomato-carrot & turmeric spiced broth base
      const wobbleX = Math.sin(timeSec * 1.4 + sim.swirlAngle * 0.4) * soupRadius * (0.015 + sim.surfaceEnergy * 0.04);
      const wobbleY = Math.cos(timeSec * 1.1 - sim.swirlAngle * 0.3) * soupRadius * (0.015 + sim.surfaceEnergy * 0.04);
      const brothGrad = ctx.createRadialGradient(
        cx - soupRadius * 0.18 + wobbleX,
        cy - soupRadius * 0.22 + wobbleY,
        soupRadius * 0.06,
        cx,
        cy,
        soupRadius * 1.04
      );
      brothGrad.addColorStop(0, '#E37E32');
      brothGrad.addColorStop(0.42, '#C8551B');
      brothGrad.addColorStop(0.78, '#9B3510');
      brothGrad.addColorStop(1, '#611D08');
      ctx.fillStyle = brothGrad;
      ctx.fillRect(cx - soupRadius, cy - soupRadius, soupRadius * 2, soupRadius * 2);

      // Organic swirling broth convection ribbons (respond directly to swirlAngle & energy!)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sim.swirlAngle);
      const ribbonIntensity = Math.min(0.22, 0.08 + sim.surfaceEnergy * 0.14);
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        ctx.save();
        ctx.rotate((rIdx * Math.PI * 2) / 3);
        ctx.strokeStyle = `rgba(248, 179, 86, ${ribbonIntensity * (rIdx === 0 ? 1 : 0.7)})`;
        ctx.lineWidth = soupRadius * (0.045 + rIdx * 0.012);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, soupRadius * (0.32 + rIdx * 0.18), 0.15, 1.55 + Math.sin(timeSec + rIdx) * 0.22);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Wake trails left behind the spoon's motion vector
      for (const w of sim.wakes) {
        const progress = w.life / w.maxLife;
        const alpha = (1 - progress) * 0.22;
        const wx = cx + w.x * soupRadius;
        const wy = cy + w.y * soupRadius;
        const wr = w.size * soupRadius * (0.85 + progress * 0.75);
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(w.angle);
        ctx.strokeStyle = `rgba(255, 232, 188, ${alpha})`;
        ctx.lineWidth = Math.max(1.2, (1 - progress) * 3.4);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, wr, -0.65, 0.65);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Realistic Floating Ingredients (drawn depth-ordered beneath surface sheen & ripples!)
      for (const ing of sim.ingredients) {
        const px = cx + ing.x * soupRadius;
        const py = cy + ing.y * soupRadius;
        const alphaBase = 0.76 + ing.depth * 0.24;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ing.angle);

        if (ing.kind === 'noodle') {
          const halfLen = ing.size * soupRadius * 0.52;
          const thick = ing.secondarySize * soupRadius;
          const bend = ing.curve * soupRadius * (1 + Math.sin(timeSec * 2 + ing.phase) * 0.12);

          // Submerged broth shadow
          ctx.strokeStyle = 'rgba(72, 22, 6, 0.34)';
          ctx.lineWidth = thick * 1.45;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-halfLen, 2);
          ctx.quadraticCurveTo(0, bend + 2, halfLen, 2);
          ctx.stroke();

          // Noodle body
          ctx.strokeStyle = ing.color;
          ctx.globalAlpha = alphaBase;
          ctx.lineWidth = thick;
          ctx.beginPath();
          ctx.moveTo(-halfLen, 0);
          ctx.quadraticCurveTo(0, bend, halfLen, 0);
          ctx.stroke();

          // Delicate broth-wet highlight along top
          ctx.strokeStyle = ing.highlight;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = Math.max(1, thick * 0.32);
          ctx.beginPath();
          ctx.moveTo(-halfLen * 0.85, -thick * 0.22);
          ctx.quadraticCurveTo(0, bend - thick * 0.22, halfLen * 0.85, -thick * 0.22);
          ctx.stroke();
        } else if (ing.kind === 'carrot') {
          const w = ing.size * soupRadius;
          const h = ing.secondarySize * soupRadius;
          ctx.fillStyle = 'rgba(65, 18, 5, 0.35)';
          ctx.beginPath();
          ctx.roundRect(-w * 0.5 + 1.5, -h * 0.5 + 2, w, h, w * 0.26);
          ctx.fill();

          ctx.globalAlpha = alphaBase;
          ctx.fillStyle = ing.color;
          ctx.beginPath();
          ctx.roundRect(-w * 0.5, -h * 0.5, w, h, w * 0.26);
          ctx.fill();

          ctx.fillStyle = ing.highlight;
          ctx.globalAlpha = 0.48;
          ctx.beginPath();
          ctx.roundRect(-w * 0.36, -h * 0.36, w * 0.55, h * 0.36, w * 0.14);
          ctx.fill();
        } else if (ing.kind === 'herb') {
          const rx = ing.size * soupRadius;
          const ry = ing.secondarySize * soupRadius;
          ctx.fillStyle = 'rgba(30, 20, 8, 0.28)';
          ctx.beginPath();
          ctx.ellipse(1.2, 1.5, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = alphaBase;
          ctx.fillStyle = ing.color;
          ctx.beginPath();
          ctx.moveTo(-rx, 0);
          ctx.quadraticCurveTo(0, -ry * 1.45, rx, 0);
          ctx.quadraticCurveTo(0, ry * 1.45, -rx, 0);
          ctx.fill();

          ctx.strokeStyle = ing.highlight;
          ctx.globalAlpha = 0.5;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(-rx * 0.65, 0);
          ctx.lineTo(rx * 0.6, 0);
          ctx.stroke();
        } else if (ing.kind === 'pepperGreen' || ing.kind === 'pepperRed') {
          const w = ing.size * soupRadius;
          const h = ing.secondarySize * soupRadius;
          ctx.globalAlpha = alphaBase;
          ctx.fillStyle = ing.color;
          ctx.beginPath();
          ctx.roundRect(-w * 0.5, -h * 0.5, w, h, h * 0.35);
          ctx.fill();
          ctx.fillStyle = ing.highlight;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.arc(-w * 0.18, -h * 0.18, Math.max(0.8, h * 0.2), 0, Math.PI * 2);
          ctx.fill();
        } else if (ing.kind === 'spice') {
          const rx = ing.size * soupRadius;
          const ry = ing.secondarySize * soupRadius;
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = ing.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (ing.kind === 'oil') {
          const r = ing.size * soupRadius * (1 + Math.sin(timeSec * 1.8 + ing.phase) * 0.04);
          ctx.fillStyle = ing.color;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 224, 130, 0.5)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
          // Specular pearl pinpoint
          ctx.fillStyle = ing.highlight;
          ctx.beginPath();
          ctx.arc(-r * 0.3, -r * 0.3, Math.max(0.7, r * 0.26), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 6. Expanding ripples on soup surface
      for (const rip of sim.ripples) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 236, 198, ${rip.alpha})`;
        ctx.lineWidth = rip.lineWidth;
        ctx.beginPath();
        ctx.arc(
          cx + rip.x * soupRadius,
          cy + rip.y * soupRadius,
          rip.radius * soupRadius,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }

      // 7. Glossy kitchen-window specular reflection arcs on liquid surface
      ctx.save();
      const glossShift = Math.sin(timeSec * 1.9 + sim.swirlAngle * 0.5) * (0.04 + sim.surfaceEnergy * 0.08);
      ctx.strokeStyle = `rgba(255, 248, 232, ${0.22 + sim.surfaceEnergy * 0.08})`;
      ctx.lineWidth = Math.max(2, soupRadius * 0.032);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, soupRadius * 0.78, Math.PI * (1.08 + glossShift), Math.PI * (1.42 + glossShift));
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 244, 220, 0.12)';
      ctx.lineWidth = Math.max(1.2, soupRadius * 0.015);
      ctx.beginPath();
      ctx.arc(cx, cy, soupRadius * 0.62, Math.PI * (1.18 - glossShift * 0.8), Math.PI * (1.36 - glossShift * 0.8));
      ctx.stroke();
      ctx.restore();

      // Inner bowl meniscus shadow for deep realistic integration
      const meniscus = ctx.createRadialGradient(
        cx,
        cy,
        soupRadius * 0.82,
        cx,
        cy,
        soupRadius
      );
      meniscus.addColorStop(0, 'rgba(65, 16, 4, 0)');
      meniscus.addColorStop(1, 'rgba(42, 10, 2, 0.52)');
      ctx.fillStyle = meniscus;
      ctx.fillRect(cx - soupRadius, cy - soupRadius, soupRadius * 2, soupRadius * 2);

      // 8. Interactive Spoon submerged entry point (tip completely hidden beneath opaque broth!)
      if (sim.spoonAlpha > 0.02) {
        const sx = cx + sim.spoonX * soupRadius;
        const sy = cy + sim.spoonY * soupRadius;
        const scale = soupRadius / 141;

        ctx.save();
        ctx.globalAlpha = sim.spoonAlpha;
        ctx.translate(sx, sy);
        ctx.rotate(sim.spoonAngle);

        // Soft disturbance ripple radiating around where the submerged spoon moves beneath the broth
        const rippleStretch = 1 + Math.min(0.35, sim.surfaceEnergy * 0.35);
        ctx.strokeStyle = `rgba(255, 232, 192, ${0.34 + sim.surfaceEnergy * 0.14})`;
        ctx.lineWidth = 1.45 * scale;
        ctx.beginPath();
        ctx.ellipse(2 * scale, 0, 14 * scale * rippleStretch, 11 * scale, 0, -Math.PI * 0.55, Math.PI * 0.55);
        ctx.stroke();

        // Subtle curved wake crest pushed gently ahead of the submerged neck
        ctx.strokeStyle = `rgba(255, 240, 206, ${0.24 + sim.surfaceEnergy * 0.16})`;
        ctx.lineWidth = 1.8 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-4 * scale, 0, 12 * scale, Math.PI * 0.62, Math.PI * 1.38);
        ctx.stroke();

        // Soft dark subsurface shadow hinting at the hidden spoon beneath the broth (never showing the tip!)
        const subShadow = ctx.createRadialGradient(-4 * scale, 1 * scale, 1 * scale, -4 * scale, 1 * scale, 16 * scale);
        subShadow.addColorStop(0, 'rgba(62, 18, 4, 0.28)');
        subShadow.addColorStop(1, 'rgba(62, 18, 4, 0)');
        ctx.fillStyle = subShadow;
        ctx.beginPath();
        ctx.ellipse(-4 * scale, 1 * scale, 16 * scale, 10 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        // Warm broth meniscus collar clinging seamlessly where the brass neck pierces the soup
        ctx.strokeStyle = 'rgba(255, 224, 165, 0.68)';
        ctx.lineWidth = 1.9 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.ellipse(3.5 * scale, 0, 3.2 * scale, 5.2 * scale, 0, -Math.PI * 0.52, Math.PI * 0.52);
        ctx.stroke();

        // Tiny glossy broth meniscus shadow right behind the entry cut
        ctx.strokeStyle = 'rgba(72, 20, 4, 0.45)';
        ctx.lineWidth = 1.4 * scale;
        ctx.beginPath();
        ctx.ellipse(2.6 * scale, 0, 2.2 * scale, 4.6 * scale, 0, Math.PI * 0.55, Math.PI * 1.45);
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore(); // end soup inner clip

      // Draw continuous hammered-brass handle emerging smoothly from the liquid entry point across the ceramic rim
      if (sim.spoonAlpha > 0.02) {
        const sx = cx + sim.spoonX * soupRadius;
        const sy = cy + sim.spoonY * soupRadius;
        const scale = soupRadius / 141;
        ctx.save();
        ctx.globalAlpha = sim.spoonAlpha;
        ctx.translate(sx, sy);
        ctx.rotate(sim.spoonAngle);

        // Soft cast shadow of handle across broth surface & ceramic rim
        ctx.fillStyle = 'rgba(42, 22, 10, 0.24)';
        ctx.beginPath();
        ctx.moveTo(6 * scale, 1.5 * scale);
        ctx.quadraticCurveTo(74 * scale, 2.5 * scale, 139 * scale, 1 * scale);
        ctx.arc(139 * scale, 5.5 * scale, 6.2 * scale, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.quadraticCurveTo(74 * scale, 10 * scale, 6 * scale, 7.5 * scale);
        ctx.closePath();
        ctx.fill();

        // Handle starts smoothly at the submerged liquid entry line (x = 3.5) with zero exposed spoon tip!
        const handleGrad = ctx.createLinearGradient(3 * scale, -6 * scale, 138 * scale, 6 * scale);
        handleGrad.addColorStop(0, '#A5752A'); // slightly deeper warm wet brass at broth line
        handleGrad.addColorStop(0.12, '#C89B42');
        handleGrad.addColorStop(0.45, '#F0D58B');
        handleGrad.addColorStop(0.78, '#D4AC5A');
        handleGrad.addColorStop(1, '#997227');
        ctx.fillStyle = handleGrad;
        ctx.beginPath();
        ctx.moveTo(3.5 * scale, -4.1 * scale);
        ctx.quadraticCurveTo(70 * scale, -4.2 * scale, 138 * scale, -7.2 * scale);
        ctx.arc(138 * scale, 0, 7.2 * scale, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.quadraticCurveTo(70 * scale, 4.2 * scale, 3.5 * scale, 4.1 * scale);
        ctx.closePath();
        ctx.fill();

        // Tiny broth sheen coating the immersed neck base (subtle realistic wet dip!)
        const wetGrad = ctx.createLinearGradient(3.5 * scale, 0, 18 * scale, 0);
        wetGrad.addColorStop(0, 'rgba(182, 72, 20, 0.52)');
        wetGrad.addColorStop(1, 'rgba(182, 72, 20, 0)');
        ctx.fillStyle = wetGrad;
        ctx.beginPath();
        ctx.moveTo(3.5 * scale, -4.1 * scale);
        ctx.lineTo(18 * scale, -4.0 * scale);
        ctx.lineTo(18 * scale, 4.0 * scale);
        ctx.lineTo(3.5 * scale, 4.1 * scale);
        ctx.closePath();
        ctx.fill();

        // Specular metallic highlight streak along handle
        ctx.strokeStyle = 'rgba(255, 251, 235, 0.78)';
        ctx.lineWidth = 1.2 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(10 * scale, -1.7 * scale);
        ctx.lineTo(132 * scale, -2.8 * scale);
        ctx.stroke();

        ctx.restore();
      }

      // 9. Independent soft warm rising steam trails (never thick smoke!)
      if (!prefersReduced) {
        ctx.save();
        for (const p of sim.steam) {
          p.age += dt;
          if (p.age >= p.life) {
            p.age = 0;
          }
          const t = p.age / p.life; // 0..1
          const fade = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.35, 1.4);
          const alpha = p.maxAlpha * fade;
          if (alpha < 0.004) continue;

          const sway =
            Math.sin(t * Math.PI * 2 * p.driftFreq + p.phase) * p.driftAmp * soupRadius;
          const px = cx + p.originX * soupRadius + sway;
          const py = cy + p.originY * soupRadius - t * soupRadius * 1.48;
          const r = (p.startSize + (p.endSize - p.startSize) * t) * soupRadius;

          const steamGrad = ctx.createRadialGradient(px, py, 0, px, py, r);
          steamGrad.addColorStop(0, `rgba(255, 249, 238, ${alpha})`);
          steamGrad.addColorStop(0.55, `rgba(252, 243, 226, ${alpha * 0.45})`);
          steamGrad.addColorStop(1, 'rgba(252, 243, 226, 0)');
          ctx.fillStyle = steamGrad;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const stepPhysics = (dt: number, nowMs: number) => {
      const sim = simRef.current;

      // Fade spoon visibility smoothly
      const targetAlpha = sim.pointerInside ? 1 : 0;
      sim.spoonAlpha += (targetAlpha - sim.spoonAlpha) * Math.min(1, dt * 11);

      if (sim.pointerInside) {
        const vx = (sim.pointerX - sim.prevPointerX) / Math.max(dt, 0.008);
        const vy = (sim.pointerY - sim.prevPointerY) / Math.max(dt, 0.008);
        const speed = Math.hypot(vx, vy);

        // Smooth spring follow for spoon tip
        sim.spoonX += (sim.pointerX - sim.spoonX) * Math.min(1, dt * 16);
        sim.spoonY += (sim.pointerY - sim.spoonY) * Math.min(1, dt * 16);

        // Dynamic scoop fill & subtle soup slosh inside the spoon basin
        const targetFill = Math.min(1, 0.68 + speed * 0.14);
        sim.spoonSoupFill += (targetFill - sim.spoonSoupFill) * Math.min(1, dt * 4.5);

        const cosA = Math.cos(-sim.spoonAngle);
        const sinA = Math.sin(-sim.spoonAngle);
        const localVx = vx * cosA - vy * sinA;
        const localVy = vx * sinA + vy * cosA;
        const targetSloshX = Math.max(-3.6, Math.min(3.6, -localVx * 1.15));
        const targetSloshY = Math.max(-2.4, Math.min(2.4, -localVy * 0.85));
        sim.spoonSloshX += (targetSloshX - sim.spoonSloshX) * Math.min(1, dt * 8);
        sim.spoonSloshY += (targetSloshY - sim.spoonSloshY) * Math.min(1, dt * 8);

        // Natural outward handle angle with subtle velocity-driven sway
        const baseOutward = Math.atan2(sim.spoonY + 0.12, sim.spoonX + 0.12);
        const sway = Math.max(-0.35, Math.min(0.35, (vx - vy) * 0.04));
        const blendedTarget = sim.pointerX === 0 && sim.pointerY === 0 ? -0.68 : baseOutward * 0.25 - 0.52 + sway;
        sim.spoonTargetAngle = blendedTarget;
        sim.spoonAngle += (sim.spoonTargetAngle - sim.spoonAngle) * Math.min(1, dt * 7.5);

        // Impart torque (r × v) into global broth angular swirl velocity!
        const torque = sim.pointerX * vy - sim.pointerY * vx;
        sim.angularVel += torque * dt * 0.34;
        sim.angularVel = Math.max(-2.6, Math.min(2.6, sim.angularVel));

        if (speed > 0.16) {
          sim.surfaceEnergy = Math.min(1, sim.surfaceEnergy + speed * dt * 0.55);

          // Spawn gentle ripples along spoon path
          const rippleInterval = speed > 1.8 ? 85 : 150;
          if (nowMs - sim.lastRippleTime > rippleInterval) {
            sim.lastRippleTime = nowMs;
            sim.ripples.push({
              x: sim.spoonX,
              y: sim.spoonY,
              radius: 0.09,
              maxRadius: Math.min(0.58, 0.32 + speed * 0.08),
              alpha: Math.min(0.45, 0.18 + speed * 0.07),
              lineWidth: Math.min(2.5, 1.1 + speed * 0.3),
            });
          }

          // Spawn subtle wake arcs trailing behind spoon motion
          if (nowMs - sim.lastWakeTime > 55) {
            sim.lastWakeTime = nowMs;
            sim.wakes.push({
              x: sim.spoonX,
              y: sim.spoonY,
              angle: Math.atan2(vy, vx),
              speed,
              life: 0,
              maxLife: 0.72 + Math.min(0.4, speed * 0.12),
              size: 0.12 + Math.min(0.1, speed * 0.025),
            });
          }
        }

        // Physical spoon-to-ingredient push
        for (const ing of sim.ingredients) {
          const dx = ing.x - sim.spoonX;
          const dy = ing.y - sim.spoonY;
          const dist = Math.hypot(dx, dy);
          const pushRadius = ing.kind === 'noodle' ? 0.25 : 0.2;
          if (dist < pushRadius && dist > 0.001) {
            const strength = (1 - dist / pushRadius) * (0.85 + Math.min(2.5, speed * 0.5));
            const nx = dx / dist;
            const ny = dy / dist;
            ing.vx += (nx * 1.1 + vx * 0.28) * strength * dt * 2.2;
            ing.vy += (ny * 1.1 + vy * 0.28) * strength * dt * 2.2;
            ing.vAngle += (torque * 0.35 + (nx * vy - ny * vx) * 0.5) * dt * 1.5;
          }
        }

        sim.prevPointerX = sim.pointerX;
        sim.prevPointerY = sim.pointerY;
      }

      // Viscous fluid damping (gradually settles back to calm when stopped!)
      sim.angularVel *= Math.pow(0.44, dt);
      if (Math.abs(sim.angularVel) < 0.025) {
        sim.angularVel += (0.022 - sim.angularVel) * dt * 1.5;
      }
      sim.swirlAngle += sim.angularVel * dt;
      sim.surfaceEnergy *= Math.pow(0.32, dt);

      // Update ripples
      for (let i = sim.ripples.length - 1; i >= 0; i--) {
        const r = sim.ripples[i];
        r.radius += dt * (0.28 + sim.surfaceEnergy * 0.15);
        r.alpha *= Math.pow(0.18, dt);
        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          sim.ripples.splice(i, 1);
        }
      }

      // Update wakes
      for (let i = sim.wakes.length - 1; i >= 0; i--) {
        const w = sim.wakes[i];
        w.life += dt;
        // Drift wakes gently with the swirl!
        const tangentX = -w.y * sim.angularVel * dt * 0.55;
        const tangentY = w.x * sim.angularVel * dt * 0.55;
        w.x += tangentX;
        w.y += tangentY;
        if (w.life >= w.maxLife) {
          sim.wakes.splice(i, 1);
        }
      }

      // Update floating ingredients inside the bowl
      for (const ing of sim.ingredients) {
        const r = Math.hypot(ing.x, ing.y);
        // Stronger tangential current midway out, gentle near center & wall
        const swirlFactor = r < 0.9 ? 1 - Math.abs(r - 0.5) * 0.5 : 0.4;
        const flowVx = -ing.y * sim.angularVel * swirlFactor * ing.depth;
        const flowVy = ing.x * sim.angularVel * swirlFactor * ing.depth;

        ing.vx += (flowVx - ing.vx) * Math.min(1, dt * 2.4);
        ing.vy += (flowVy - ing.vy) * Math.min(1, dt * 2.4);

        // Soft buoyancy wander
        ing.vx += Math.sin(nowMs * 0.0007 + ing.phase) * 0.006 * dt;
        ing.vy += Math.cos(nowMs * 0.0006 + ing.phase * 1.3) * 0.006 * dt;

        ing.x += ing.vx * dt;
        ing.y += ing.vy * dt;

        ing.vAngle *= Math.pow(0.28, dt);
        ing.angle += (sim.angularVel * swirlFactor * 0.72 + ing.vAngle) * dt;

        // Hard radial containment so NO ingredient EVER escapes the bowl!
        const maxR = ing.kind === 'noodle' ? 0.8 : 0.88 - ing.size * 0.45;
        const nextR = Math.hypot(ing.x, ing.y);
        if (nextR > maxR) {
          const nx = ing.x / nextR;
          const ny = ing.y / nextR;
          ing.x = nx * maxR;
          ing.y = ny * maxR;
          const dot = ing.vx * nx + ing.vy * ny;
          if (dot > 0) {
            ing.vx -= 1.35 * dot * nx;
            ing.vy -= 1.35 * dot * ny;
          }
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!prefersReduced) {
        stepPhysics(dt, now);
      }
      drawBowlAndSoup(now / 1000, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    // Draw initial frame immediately
    drawBowlAndSoup(0, 0.016);
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [updateGeometry]);

  const mapPointerToSoup = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { inside: false, nx: 0, ny: 0 };
    const rect = canvas.getBoundingClientRect();
    const sim = simRef.current;
    const lx = clientX - rect.left - sim.cx;
    const ly = clientY - rect.top - sim.cy;
    const dist = Math.hypot(lx, ly);
    return {
      inside: dist <= sim.soupRadius * 0.99,
      nx: lx / sim.soupRadius,
      ny: ly / sim.soupRadius,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { inside, nx, ny } = mapPointerToSoup(e.clientX, e.clientY);
    const sim = simRef.current;

    if (inside) {
      if (!sim.pointerInside) {
        // Initialize smoothly with zero jump!
        sim.pointerInside = true;
        sim.spoonX = nx;
        sim.spoonY = ny;
        sim.prevPointerX = nx;
        sim.prevPointerY = ny;
        setIsInsideSoup(true);
      }
      sim.pointerX = Math.max(-0.92, Math.min(0.92, nx));
      sim.pointerY = Math.max(-0.92, Math.min(0.92, ny));

      if (!sim.interacted) {
        sim.interacted = true;
        setHasInteracted(true);
      }
    } else if (sim.pointerInside) {
      sim.pointerInside = false;
      setIsInsideSoup(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { inside, nx, ny } = mapPointerToSoup(e.clientX, e.clientY);
    if (!inside) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const sim = simRef.current;
    sim.pointerInside = true;
    sim.pointerX = nx;
    sim.pointerY = ny;
    sim.prevPointerX = nx;
    sim.prevPointerY = ny;
    sim.spoonX = nx;
    sim.spoonY = ny;
    sim.ripples.push({
      x: nx,
      y: ny,
      radius: 0.08,
      maxRadius: 0.45,
      alpha: 0.42,
      lineWidth: 2,
    });
    setIsInsideSoup(true);
    if (!sim.interacted) {
      sim.interacted = true;
      setHasInteracted(true);
    }
  };

  const handlePointerLeave = () => {
    simRef.current.pointerInside = false;
    setIsInsideSoup(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let touchingSoup = false;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const { inside } = mapPointerToSoup(t.clientX, t.clientY);
      touchingSoup = inside;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchingSoup && e.cancelable) {
        e.preventDefault();
      }
    };

    const onTouchEnd = () => {
      touchingSoup = false;
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    canvas.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex w-full h-[360px] sm:h-[430px] lg:h-[480px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[rgba(242,183,73,0.28)] bg-[#22453A] shadow-2xl"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive ceramic bowl of steaming spiced vegetable and noodle soup. Move your pointer or drag your finger inside the soup to stir with a brass spoon."
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
        className={`absolute inset-0 h-full w-full block ${isInsideSoup ? 'cursor-none' : 'cursor-default'}`}
      />

      {/* Subtle, fading interaction hint */}
      <p
        aria-hidden={hasInteracted}
        className={`pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs sm:text-[13px] font-medium text-[#F2B749] transition-opacity duration-700 ${
          hasInteracted ? 'opacity-0' : 'opacity-90'
        }`}
      >
        Feeling hungry? Give the soup a stir!
      </p>
    </div>
  );
}
