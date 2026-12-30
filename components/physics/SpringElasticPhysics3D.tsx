'use client';

import { useEffect, useRef, useState } from 'react';

interface SpringNode {
  x: number;
  y: number;
  z: number;
  ox: number; // origin x
  oy: number; // origin y
  oz: number; // origin z
  vx: number;
  vy: number;
  vz: number;
  mass: number;
  radius: number;
  colorDark: string;
  colorLight: string;
}

interface SpringLink {
  a: number;
  b: number;
  restLength: number;
  stiffness: number;
}

export default function SpringElasticPhysics3D({
  className = '',
  opacity = 0.85,
}: {
  className?: string;
  opacity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsLightMode(theme === 'light');
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    const isLowEnd = (navigator.hardwareConcurrency || 4) <= 4;
    const frameInterval = isLowEnd ? 50 : 33;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);
    const dpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || 600;
      height = canvas.parentElement.clientHeight || 450;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', handleResize);

    // ─── 3D Elastic Lattice Mesh (Lightweight for low-end PCs) ───────
    const COLS = isLowEnd ? 4 : 5;
    const ROWS = 3;
    const LAYERS = isLowEnd ? 1 : 2;
    const SPACING_X = 125;
    const SPACING_Y = 100;
    const SPACING_Z = 80;

    const nodes: SpringNode[] = [];
    const springs: SpringLink[] = [];

    const startX = -((COLS - 1) * SPACING_X) / 2;
    const startY = -((ROWS - 1) * SPACING_Y) / 2;
    const startZ = -((LAYERS - 1) * SPACING_Z) / 2;

    const getNodeIdx = (c: number, r: number, l: number) =>
      c + r * COLS + l * COLS * ROWS;

    for (let l = 0; l < LAYERS; l++) {
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = startX + c * SPACING_X + (Math.random() - 0.5) * 8;
          const y = startY + r * SPACING_Y + (Math.random() - 0.5) * 8;
          const z = startZ + l * SPACING_Z;

          const isCorner = (c === 0 || c === COLS - 1) && (r === 0 || r === ROWS - 1);
          nodes.push({
            x, y, z,
            ox: x, oy: y, oz: z,
            vx: 0, vy: 0, vz: 0,
            mass: isCorner ? 1.8 : 1.0,
            radius: l === 0 ? 6.5 : 4.5,
            colorDark: l === 0 ? '#00D4FF' : '#6C63FF',
            colorLight: l === 0 ? '#0284C7' : '#4F46E5',
          });
        }
      }
    }

    // Connect structural springs (horizontal, vertical, depth)
    for (let l = 0; l < LAYERS; l++) {
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const curr = getNodeIdx(c, r, l);

          // Horizontal spring
          if (c < COLS - 1) {
            const next = getNodeIdx(c + 1, r, l);
            const dx = nodes[curr].x - nodes[next].x;
            const dy = nodes[curr].y - nodes[next].y;
            const dz = nodes[curr].z - nodes[next].z;
            springs.push({
              a: curr, b: next,
              restLength: Math.hypot(dx, dy, dz),
              stiffness: 0.055,
            });
          }

          // Vertical spring
          if (r < ROWS - 1) {
            const down = getNodeIdx(c, r + 1, l);
            const dx = nodes[curr].x - nodes[down].x;
            const dy = nodes[curr].y - nodes[down].y;
            const dz = nodes[curr].z - nodes[down].z;
            springs.push({
              a: curr, b: down,
              restLength: Math.hypot(dx, dy, dz),
              stiffness: 0.055,
            });
          }

          // Inter-layer depth spring
          if (l < LAYERS - 1) {
            const deep = getNodeIdx(c, r, l + 1);
            const dx = nodes[curr].x - nodes[deep].x;
            const dy = nodes[curr].y - nodes[deep].y;
            const dz = nodes[curr].z - nodes[deep].z;
            springs.push({
              a: curr, b: deep,
              restLength: Math.hypot(dx, dy, dz),
              stiffness: 0.045,
            });
          }

          // Cross shear spring for volume retention
          if (c < COLS - 1 && r < ROWS - 1) {
            const diag = getNodeIdx(c + 1, r + 1, l);
            const dx = nodes[curr].x - nodes[diag].x;
            const dy = nodes[curr].y - nodes[diag].y;
            const dz = nodes[curr].z - nodes[diag].z;
            springs.push({
              a: curr, b: diag,
              restLength: Math.hypot(dx, dy, dz),
              stiffness: 0.035,
            });
          }
        }
      }
    }

    // ─── Interaction & Camera ──────────────────────────────────────────
    let rotX = 0.22;
    let rotY = -0.15;
    let targetRotX = 0.22;
    let targetRotY = -0.15;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerDown = false;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      pointerX = cx - rect.left;
      pointerY = cy - rect.top;

      const nx = pointerX / width - 0.5;
      const ny = pointerY / height - 0.5;
      targetRotY = nx * 1.2;
      targetRotX = -ny * 0.9 + 0.2;
    };

    const onPointerDown = () => { pointerDown = true; };
    const onPointerUp = () => { pointerDown = false; };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // ─── 3D Projection ──────────────────────────────────────────────────
    const project = (x: number, y: number, z: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 520;
      const scale = fov / (fov + z2 + 250);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale,
        pz: z2,
        scale,
      };
    };

    // ─── Simulation Loop ────────────────────────────────────────────────
    let time = 0;
    const damping = 0.94;
    const restoreForce = 0.012;

    const loop = (now: number) => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      if (!reducedMotion) {
        animId = requestAnimationFrame(loop);
      }
      if (now - lastFrameTime < frameInterval && lastFrameTime !== 0) return;
      lastFrameTime = now;
      time += 0.03;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Gentle camera sway
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Ambient elastic harmonic wave traveling through lattice
      const wavePhase = time * 2.0;

      // ─── 1. Hooke's Law Spring Relaxation ($F = -k \cdot \Delta x$) ──
      springs.forEach((s) => {
        const n1 = nodes[s.a];
        const n2 = nodes[s.b];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const dz = n2.z - n1.z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        const diff = dist - s.restLength;
        const force = diff * s.stiffness;

        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        const fz = (dz / dist) * force;

        n1.vx += fx / n1.mass;
        n1.vy += fy / n1.mass;
        n1.vz += fz / n1.mass;

        n2.vx -= fx / n2.mass;
        n2.vy -= fy / n2.mass;
        n2.vz -= fz / n2.mass;
      });

      // ─── 2. Node Dynamics + Pointer Attraction/Repulsion ──
      nodes.forEach((n, idx) => {
        // Natural resting anchor pull
        n.vx += (n.ox - n.x) * restoreForce;
        n.vy += (n.oy - n.y) * restoreForce;
        n.vz += (n.oz - n.z) * restoreForce;

        // Ambient undulating breathing
        const wave = Math.sin(wavePhase + n.ox * 0.015 + n.oy * 0.015) * 0.45;
        n.vz += wave * 0.15;

        // Interactive spring deformation on mouse/touch
        const p = project(n.x, n.y, n.z);
        const distToMouse = Math.hypot(pointerX - p.px, pointerY - p.py);
        if (distToMouse < 220) {
          const power = (1 - distToMouse / 220) * (pointerDown ? -2.2 : 1.4);
          const angle = Math.atan2(p.py - pointerY, p.px - pointerX);
          n.vx += Math.cos(angle) * power * 0.9;
          n.vy += Math.sin(angle) * power * 0.9;
          n.vz += (pointerDown ? -1.5 : 1.0) * power;
        }

        // Apply velocities with viscous damping
        n.vx *= damping;
        n.vy *= damping;
        n.vz *= damping;

        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;
      });

      // ─── 3. Render 3D Springs (Elastic Beams with Strain Coloration) ──
      springs.forEach((s) => {
        const n1 = nodes[s.a];
        const n2 = nodes[s.b];
        const p1 = project(n1.x, n1.y, n1.z);
        const p2 = project(n2.x, n2.y, n2.z);

        const currentLen = Math.hypot(n2.x - n1.x, n2.y - n1.y, n2.z - n1.z);
        const strain = Math.abs(currentLen - s.restLength) / s.restLength; // Strain ratio

        const avgZ = (p1.pz + p2.pz) / 2;
        const depthAlpha = Math.max(0.25, Math.min(0.95, (avgZ + 250) / 450));
        const avgScale = (p1.scale + p2.scale) / 2;

        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);

        if (isLight) {
          // Transparent soft indigo / rose strain blending over page design
          if (strain > 0.15) {
            ctx.strokeStyle = `rgba(225, 29, 72, ${depthAlpha * 0.45})`;
            ctx.lineWidth = (2.0 + strain * 2.0) * avgScale;
          } else {
            ctx.strokeStyle = `rgba(99, 102, 241, ${depthAlpha * 0.32})`;
            ctx.lineWidth = 1.5 * avgScale;
          }
        } else {
          // In Dark Mode: Luminous cyan/neon purple, shifting to bright magenta on strain
          if (strain > 0.15) {
            ctx.strokeStyle = `rgba(255, 107, 157, ${depthAlpha * 0.9})`;
            ctx.lineWidth = (2.5 + strain * 3) * avgScale;
          } else {
            ctx.strokeStyle = `rgba(0, 212, 255, ${depthAlpha * 0.65})`;
            ctx.lineWidth = 1.8 * avgScale;
          }
        }
        ctx.stroke();
      });

      // ─── 4. Render 3D Mass Nodes (Depth Sorted, Lightweight) ──
      const projected = nodes
        .map((node) => ({ node, ...project(node.x, node.y, node.z) }))
        .sort((a, b) => b.pz - a.pz);

      projected.forEach(({ node, px, py, scale }) => {
        const r = Math.max(2.8, node.radius * scale);
        const baseColor = isLight ? node.colorLight : node.colorDark;

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = baseColor;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px - r * 0.28, py - r * 0.28, r * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fill();
      });
    };

    // IntersectionObserver to pause loop when scrolled away
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId && !document.hidden) {
          animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) io.observe(canvas.parentElement);

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && !animId) {
        animId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchend', onPointerUp);
    };
  }, []);

  return (
    <div
      className={`spring-elastic-container ${className} ${isLightMode ? 'se-light' : ''}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity: isLightMode ? 0.42 : opacity,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}
