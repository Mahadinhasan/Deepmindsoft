'use client';

import { useEffect, useRef, useState } from 'react';

// ─── 3D Vector Math Helpers ──────────────────────────────────────────────────
interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Node3D {
  baseX: number;
  baseY: number;
  baseZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  glowColor: string;
  mass: number;
}

export default function ThreeD3DBackground() {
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
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    const isLowEnd = (navigator.hardwareConcurrency || 4) <= 4;
    const frameInterval = isLowEnd ? 50 : 33;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Optimized DPR cap to reduce GPU rasterization load on low-end PCs
    const dpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || window.innerWidth;
      height = canvas.parentElement.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', handleResize);

    // ─── Physics Simulation State ─────────────────────────────────────────────
    const mouse = {
      x: width * 0.7,
      y: height * 0.45,
      targetX: width * 0.7,
      targetY: height * 0.45,
      isHovered: false,
      pressure: 0,
      shockwaves: [] as { x: number; y: number; r: number; maxR: number; strength: number }[],
    };

    // Camera Rotation
    let rotX = 0.25;
    let rotY = -0.3;
    let targetRotX = 0.25;
    let targetRotY = -0.3;

    // ─── AGX Multiphysics: 3D Particle Elastic Lattice (Lightweight) ──
    const NODE_COUNT = isLowEnd ? 18 : 26;
    const nodes: Node3D[] = [];
    const colors = ['#00D4FF', '#6C63FF', '#10B981', '#FF6B9D', '#38BDF8'];

    for (let i = 0; i < NODE_COUNT; i++) {
      // Golden spiral distribution on sphere/cluster
      const phi = Math.acos(-1 + (2 * i) / NODE_COUNT);
      const theta = Math.sqrt(NODE_COUNT * Math.PI) * phi;
      const spread = 280 + (i % 5) * 45;

      const x = spread * Math.cos(theta) * Math.sin(phi);
      const y = (spread * Math.sin(theta) * Math.sin(phi)) * 0.6;
      const z = spread * Math.cos(phi);

      const color = colors[i % colors.length];
      nodes.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        x,
        y,
        z,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        vz: (Math.random() - 0.5) * 0.3,
        radius: 2.2 + (i % 3) * 1.2,
        color,
        glowColor: color === '#00D4FF' ? 'rgba(0,212,255,0.8)' : color === '#6C63FF' ? 'rgba(108,99,255,0.8)' : 'rgba(255,107,157,0.8)',
        mass: 1.0 + Math.random() * 0.5,
      });
    }

    // ─── Input Handlers (Mouse & Touch) ──────────────────────────────────────
    const onPointerMove = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      mouse.targetX = px;
      mouse.targetY = py;
      mouse.isHovered = true;

      // Rotate camera field based on pointer
      const nx = (px / width - 0.5) * 2;
      const ny = (py / height - 0.5) * 2;
      targetRotY = nx * 0.75;
      targetRotX = -ny * 0.55 + 0.2;
    };

    const handleMouseMove = (e: MouseEvent) => onPointerMove(e.clientX, e.clientY);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTriggerShockwave = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      mouse.shockwaves.push({
        x: px,
        y: py,
        r: 10,
        maxR: 450,
        strength: 22,
      });
      mouse.pressure = 1;
    };

    const handleClick = (e: MouseEvent) => handleTriggerShockwave(e.clientX, e.clientY);
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        handleTriggerShockwave(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('click', handleClick);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    // ─── 3D Matrix Projection ────────────────────────────────────────────────
    const project3D = (p: Vec3, originX: number, originY: number, fov = 750) => {
      // Rotation around Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;

      // Rotation around X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      // Perspective scale
      const distance = fov + z2;
      if (distance <= 20) return null; // Behind camera
      const scale = fov / distance;

      return {
        x: originX + x1 * scale,
        y: originY + y2 * scale,
        z: z2,
        scale,
      };
    };

    // ─── Main Physics & Render Loop ──────────────────────────────────────────
    let frameCount = 0;
    let lastFpsTime = performance.now();

    const loop = (time: number) => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      if (!reducedMotion) {
        animId = requestAnimationFrame(loop);
      }
      if (time - lastFrameTime < frameInterval && lastFrameTime !== 0) return;
      lastFrameTime = time;

      // Lerp mouse and camera
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      // Center origin: placed slightly right in the hero section for stunning visual balance
      const originX = width > 1024 ? width * 0.68 : width * 0.5;
      const originY = height * 0.48;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      ctx.clearRect(0, 0, width, height);

      // ── 1. AGX Multiphysics: Spring Lattices & Particle Dynamics ────────
      // Physics step for nodes
      nodes.forEach((node) => {
        // Elastic spring force to baseline equilibrium
        const kSpring = 0.025;
        const fx = (node.baseX - node.x) * kSpring;
        const fy = (node.baseY - node.y) * kSpring;
        const fz = (node.baseZ - node.z) * kSpring;

        node.vx += fx / node.mass;
        node.vy += fy / node.mass;
        node.vz += fz / node.mass;

        // Mouse Gravitational Attractor in 3D Screen Space
        const projected = project3D(node, originX, originY);
        if (projected) {
          const mdx = mouse.x - projected.x;
          const mdy = mouse.y - projected.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < 300 && mDist > 5) {
            // Multiphysics pull + swirl
            const force = (300 - mDist) * 0.00065;
            node.vx += mdx * force;
            node.vy += mdy * force;
            // Swirl torque perpendicular
            node.vz += (-mdy * 0.0003);
          }

          // Shockwave impulses
          mouse.shockwaves.forEach((sw) => {
            const swDist = Math.hypot(sw.x - projected.x, sw.y - projected.y);
            if (Math.abs(swDist - sw.r) < 40) {
              const shockFactor = sw.strength * (1 - sw.r / sw.maxR);
              const angle = Math.atan2(projected.y - sw.y, projected.x - sw.x);
              node.vx += Math.cos(angle) * shockFactor;
              node.vy += Math.sin(angle) * shockFactor;
              node.vz += (Math.random() - 0.5) * shockFactor * 1.5;
            }
          });
        }

        // Damping / Friction
        node.vx *= 0.94;
        node.vy *= 0.94;
        node.vz *= 0.94;

        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;
      });

      // Update shockwaves
      for (let i = mouse.shockwaves.length - 1; i >= 0; i--) {
        const sw = mouse.shockwaves[i];
        sw.r += 12;
        if (sw.r >= sw.maxR) {
          mouse.shockwaves.splice(i, 1);
        } else {
          // Render Shockwave Ring (lightweight, no shadowBlur)
          const alpha = 1 - sw.r / sw.maxR;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.strokeStyle = isLight ? `rgba(2, 132, 199, ${alpha * 0.45})` : `rgba(0, 212, 255, ${alpha * 0.6})`;
          ctx.lineWidth = 2.2 * alpha;
          ctx.stroke();
        }
      }

      // ── 5. Draw AGX Inter-Node Elastic Bonds (Lattice) ───────────────────
      const MAX_BOND_DIST = 135;
      for (let i = 0; i < nodes.length; i++) {
        const p1 = project3D(nodes[i], originX, originY);
        if (!p1) continue;

        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const d3d = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (d3d < MAX_BOND_DIST) {
            const p2 = project3D(nodes[j], originX, originY);
            if (!p2) continue;

            const alpha = (1 - d3d / MAX_BOND_DIST) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isLight ? `rgba(79, 70, 229, ${alpha * 0.65})` : `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 1.0 * ((p1.scale + p2.scale) * 0.5);
            ctx.stroke();
          }
        }
      }

      // ── 6. Depth Sort and Render Nodes ────────────────────────────────────
      const projectedNodes = nodes
        .map((n, idx) => ({ node: n, proj: project3D(n, originX, originY), idx }))
        .filter((item): item is { node: Node3D; proj: NonNullable<ReturnType<typeof project3D>>; idx: number } => item.proj !== null)
        .sort((a, b) => b.proj.z - a.proj.z);

      projectedNodes.forEach(({ node, proj }) => {
        const r = node.radius * proj.scale;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#4F46E5' : node.color;
        ctx.fill();

        // Specular highlight dot (replaces heavy Gaussian blur)
        ctx.beginPath();
        ctx.arc(proj.x - r * 0.3, proj.y - r * 0.3, r * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.fill();
      });
    };

    // IntersectionObserver to pause loop when off-screen (massive GPU savings)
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
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: isLightMode ? 0.58 : 0.9,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          pointerEvents: 'auto',
          cursor: 'crosshair',
        }}
      />
    </div>
  );
}
