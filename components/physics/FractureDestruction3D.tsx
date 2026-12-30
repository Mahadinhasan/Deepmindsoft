'use client';

import { useEffect, useRef, useState } from 'react';

interface Shard {
  // Origin resting position
  ox: number;
  oy: number;
  oz: number;
  // Current position
  x: number;
  y: number;
  z: number;
  // Velocities
  vx: number;
  vy: number;
  vz: number;
  // Rotations
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  // Polygonal vertices relative to shard centroid
  vertices: { x: number; y: number; z: number }[];
  colorLight: string;
  colorDark: string;
}

export default function FractureDestruction3D({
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

    // ─── Generate 3D Voronoi Crystalline Shards (Lightweight for low-end PCs) ────
    const shards: Shard[] = [];
    const SHARD_COUNT = isLowEnd ? 12 : 16;

    const colorsLight = ['#0284C7', '#4F46E5', '#2563EB', '#7C3AED', '#E11D48'];
    const colorsDark = ['#00D4FF', '#6C63FF', '#38BDF8', '#A855F7', '#FF6B9D'];

    for (let i = 0; i < SHARD_COUNT; i++) {
      // Clustered around 2 primary geometric crystals in 3D
      const clusterIdx = i < SHARD_COUNT / 2 ? 0 : 1;
      const centerOffsetX = clusterIdx === 0 ? -120 : 120;
      const centerOffsetY = clusterIdx === 0 ? -10 : 20;

      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const dist = 30 + Math.random() * 95;

      const ox = centerOffsetX + dist * Math.sin(phi) * Math.cos(theta);
      const oy = centerOffsetY + dist * Math.sin(phi) * Math.sin(theta);
      const oz = (Math.random() - 0.5) * 110;

      // Create irregular triangular/quad facet geometry for each shard
      const polySize = 14 + Math.random() * 18;
      const vertices = [
        { x: -polySize * 0.5, y: -polySize * 0.6, z: (Math.random() - 0.5) * 12 },
        { x: polySize * 0.7, y: -polySize * 0.2, z: (Math.random() - 0.5) * 12 },
        { x: polySize * 0.4, y: polySize * 0.7, z: (Math.random() - 0.5) * 12 },
        { x: -polySize * 0.6, y: polySize * 0.4, z: (Math.random() - 0.5) * 12 },
      ];

      shards.push({
        ox, oy, oz,
        x: ox, y: oy, z: oz,
        vx: 0, vy: 0, vz: 0,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: 0, vry: 0, vrz: 0,
        vertices,
        colorLight: colorsLight[i % colorsLight.length],
        colorDark: colorsDark[i % colorsDark.length],
      });
    }

    // ─── Interaction & Camera ──────────────────────────────────────────
    let rotX = 0.2;
    let rotY = 0;
    let targetRotX = 0.2;
    let targetRotY = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const shatterImpulse = (originX: number, originY: number, force = 8.5) => {
      shards.forEach((s) => {
        const p = project(s.x, s.y, s.z);
        const dx = p.px - originX;
        const dy = p.py - originY;
        const dist = Math.hypot(dx, dy) || 1;

        if (dist < 320) {
          const intensity = ((320 - dist) / 320) * force;
          s.vx += (dx / dist) * intensity * (1.2 + Math.random() * 0.8);
          s.vy += (dy / dist) * intensity * (1.2 + Math.random() * 0.8);
          s.vz += (Math.random() - 0.5) * intensity * 3.5;

          // Angular momentum torque
          s.vrx += (Math.random() - 0.5) * 0.25 * intensity;
          s.vry += (Math.random() - 0.5) * 0.25 * intensity;
          s.vrz += (Math.random() - 0.5) * 0.25 * intensity;
        }
      });
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      pointerX = cx - rect.left;
      pointerY = cy - rect.top;

      const nx = pointerX / width - 0.5;
      const ny = pointerY / height - 0.5;
      targetRotY = nx * 1.5;
      targetRotX = -ny * 0.9 + 0.2;

      // Dynamic micro fracture on cursor sweep
      shatterImpulse(pointerX, pointerY, 2.2);
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      shatterImpulse(cx - rect.left, cy - rect.top, 14.0); // Big explosion on click/touch
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('touchstart', onPointerDown, { passive: true });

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
      const scale = fov / (fov + z2 + 280);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale,
        pz: z2,
        scale,
      };
    };

    // ─── Simulation Loop ────────────────────────────────────────────────
    let time = 0;
    const damping = 0.95;
    const magneticReassembly = 0.035;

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
      time += 0.025;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Periodic gentle pulse if user is idle
      if (Math.sin(time * 0.7) > 0.985) {
        shatterImpulse(width / 2 + (Math.random() - 0.5) * 200, height / 2 + (Math.random() - 0.5) * 150, 4.5);
      }

      // ─── 1. Fracture Shard Physics & Magnetic Cohesion ──
      shards.forEach((s) => {
        // Magnetic spring pull back to resting crystalline lattice position
        s.vx += (s.ox - s.x) * magneticReassembly;
        s.vy += (s.oy - s.y) * magneticReassembly;
        s.vz += (s.oz - s.z) * magneticReassembly;

        // Viscous physics damping
        s.vx *= damping;
        s.vy *= damping;
        s.vz *= damping;

        s.x += s.vx;
        s.y += s.vy;
        s.z += s.vz;

        // Angular rotation
        s.vrx *= damping;
        s.vry *= damping;
        s.vrz *= damping;
        s.rx += s.vrx + 0.004;
        s.ry += s.vry + 0.006;
        s.rz += s.vrz + 0.003;
      });

      // ─── 2. Render Stress Fracture Energy Lines ──
      for (let i = 0; i < shards.length; i++) {
        for (let j = i + 1; j < shards.length; j++) {
          const s1 = shards[i];
          const s2 = shards[j];
          const dx = s1.x - s2.x;
          const dy = s1.y - s2.y;
          const dz = s1.z - s2.z;
          const dist = Math.hypot(dx, dy, dz);

          if (dist < 85) {
            const p1 = project(s1.x, s1.y, s1.z);
            const p2 = project(s2.x, s2.y, s2.z);
            const alpha = (1 - dist / 85) * (isLight ? 0.45 : 0.4);

            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${alpha})`
              : `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = isLight ? 1.8 : 1.2;
            ctx.stroke();
          }
        }
      }

      // ─── 3. Render 3D Shard Polygons (Depth Sorted) ──
      const projectedShards = shards
        .map((shard) => ({ shard, ...project(shard.x, shard.y, shard.z) }))
        .sort((a, b) => b.pz - a.pz);

      projectedShards.forEach(({ shard, px, py, scale, pz }) => {
        const baseColor = isLight ? shard.colorLight : shard.colorDark;
        const depthAlpha = Math.max(0.35, Math.min(0.95, (pz + 250) / 450));

        // Transform local shard vertices by shard's rotational matrix
        const cosY = Math.cos(shard.ry);
        const sinY = Math.sin(shard.ry);
        const cosX = Math.cos(shard.rx);
        const sinX = Math.sin(shard.rx);

        ctx.beginPath();
        shard.vertices.forEach((v, vIdx) => {
          const x1 = v.x * cosY + v.z * sinY;
          const z1 = -v.x * sinY + v.z * cosY;
          const y2 = v.y * cosX - z1 * sinX;

          const vx = px + x1 * scale;
          const vy = py + y2 * scale;
          if (vIdx === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        });
        ctx.closePath();

        // Shard Face Fill
        ctx.fillStyle = isLight
          ? `${baseColor}22`
          : `${baseColor}${Math.floor(depthAlpha * 170).toString(16).padStart(2, '0')}`;
        ctx.fill();

        // Sharp Fracture Edge Border
        ctx.strokeStyle = isLight ? 'rgba(79, 70, 229, 0.4)' : '#FFFFFF';
        ctx.lineWidth = (isLight ? 1.2 : 1.4) * scale;
        ctx.stroke();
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
      window.removeEventListener('touchstart', onPointerDown);
    };
  }, []);

  return (
    <div
      className={`fracture-destruction-container ${className} ${isLightMode ? 'fd-light' : ''}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity: isLightMode ? 0.40 : opacity,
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
