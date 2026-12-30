'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  px: number; // prev x (Verlet)
  py: number; // prev y
  pz: number; // prev z
  radius: number;
  name: string;
}

interface Stick {
  p1: number;
  p2: number;
  length: number;
  thickness: number;
}

export default function RagdollPhysics3D({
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

    // ─── Build 3D Articulated Ragdoll Model (Verlet Kinematic Mannequin) ───
    const createRagdoll = (offsetX: number, offsetY: number, offsetZ: number, scale = 1.0) => {
      const rawNodes = [
        { name: 'head', x: 0, y: -95, z: 0, r: 12 },
        { name: 'neck', x: 0, y: -70, z: 0, r: 6 },
        { name: 'chest', x: 0, y: -45, z: 0, r: 8 },
        { name: 'pelvis', x: 0, y: 15, z: 0, r: 8 },
        // Left arm
        { name: 'l_shoulder', x: -38, y: -65, z: 0, r: 6 },
        { name: 'l_elbow', x: -68, y: -30, z: 10, r: 5 },
        { name: 'l_hand', x: -92, y: 5, z: 15, r: 5.5 },
        // Right arm
        { name: 'r_shoulder', x: 38, y: -65, z: 0, r: 6 },
        { name: 'r_elbow', x: 68, y: -30, z: -10, r: 5 },
        { name: 'r_hand', x: 92, y: 5, z: -15, r: 5.5 },
        // Left leg
        { name: 'l_hip', x: -22, y: 25, z: 0, r: 6 },
        { name: 'l_knee', x: -30, y: 75, z: 15, r: 5.5 },
        { name: 'l_foot', x: -35, y: 125, z: 10, r: 5.5 },
        // Right leg
        { name: 'r_hip', x: 22, y: 25, z: 0, r: 6 },
        { name: 'r_knee', x: 30, y: 75, z: -15, r: 5.5 },
        { name: 'r_foot', x: 35, y: 125, z: -10, r: 5.5 },
      ];

      const pList: Particle[] = rawNodes.map((n) => {
        const x = offsetX + n.x * scale;
        const y = offsetY + n.y * scale;
        const z = offsetZ + n.z * scale;
        return {
          name: n.name,
          x, y, z,
          px: x + (Math.random() - 0.5) * 1.5,
          py: y + (Math.random() - 0.5) * 1.5,
          pz: z + (Math.random() - 0.5) * 1.5,
          radius: n.r * scale,
        };
      });

      // Rigid distance constraints (Bones)
      const bonePairs: [number, number, number][] = [
        [0, 1, 4.5], // head -> neck
        [1, 2, 5.0], // neck -> chest
        [2, 3, 5.5], // chest -> pelvis
        // Spine support
        [1, 4, 4.0], // neck -> l_shoulder
        [1, 7, 4.0], // neck -> r_shoulder
        [4, 5, 4.0], // l_shoulder -> l_elbow
        [5, 6, 3.5], // l_elbow -> l_hand
        [7, 8, 4.0], // r_shoulder -> r_elbow
        [8, 9, 3.5], // r_elbow -> r_hand
        // Lower body
        [3, 10, 4.5], // pelvis -> l_hip
        [3, 13, 4.5], // pelvis -> r_hip
        [10, 11, 4.0], // l_hip -> l_knee
        [11, 12, 3.5], // l_knee -> l_foot
        [13, 14, 4.0], // r_hip -> r_knee
        [14, 15, 3.5], // r_knee -> r_foot
        // Structural stabilization
        [4, 7, 3.0], // shoulder to shoulder
        [10, 13, 3.0], // hip to hip
      ];

      const sList: Stick[] = bonePairs.map(([a, b, thick]) => {
        const dx = pList[a].x - pList[b].x;
        const dy = pList[a].y - pList[b].y;
        const dz = pList[a].z - pList[b].z;
        return {
          p1: a,
          p2: b,
          length: Math.hypot(dx, dy, dz),
          thickness: thick * scale,
        };
      });

      return { particles: pList, sticks: sList, ox: offsetX, oy: offsetY, oz: offsetZ };
    };

    // Create 1 ragdoll on low-end PCs, 2 on standard PCs
    const doll1 = createRagdoll(isLowEnd ? 0 : -140, 10, 30, 0.95);
    const ragdolls = isLowEnd ? [doll1] : [doll1, createRagdoll(140, -20, -40, 0.85)];

    // ─── Interaction & Camera ──────────────────────────────────────────
    let rotX = 0.15;
    let rotY = 0;
    let targetRotX = 0.15;
    let targetRotY = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let isInteracting = false;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      pointerX = cx - rect.left;
      pointerY = cy - rect.top;

      const nx = pointerX / width - 0.5;
      const ny = pointerY / height - 0.5;
      targetRotY = nx * 1.4;
      targetRotX = -ny * 0.9 + 0.15;
    };

    const onPointerDown = () => { isInteracting = true; };
    const onPointerUp = () => { isInteracting = false; };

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
      const scale = fov / (fov + z2 + 280);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale,
        pz: z2,
        scale,
      };
    };

    // ─── Physics Simulation Loop (Verlet Constraints + Gravity Drag) ────
    let time = 0;
    const drag = 0.985;
    const gravity = 0.045; // microgravity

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
      time += 0.028;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      ragdolls.forEach((doll, dIdx) => {
        // Floating zero-g orbital drift
        const orbitAngle = time * 0.4 + dIdx * Math.PI;
        const targetX = doll.ox + Math.sin(orbitAngle) * 35;
        const targetY = doll.oy + Math.cos(orbitAngle * 0.7) * 20;

        // 1. Verlet Integration
        doll.particles.forEach((p, idx) => {
          const vx = (p.x - p.px) * drag;
          const vy = (p.y - p.py) * drag;
          const vz = (p.z - p.pz) * drag;

          p.px = p.x;
          p.py = p.y;
          p.pz = p.z;

          // Gentle gravity + restorative center floating force
          p.x += vx + (targetX - doll.particles[3].x) * 0.0015;
          p.y += vy + gravity + (targetY - doll.particles[3].y) * 0.0015;
          p.z += vz;

          // Interactive pointer pull on nearest limbs
          const proj = project(p.x, p.y, p.z);
          const distToMouse = Math.hypot(pointerX - proj.px, pointerY - proj.py);
          if (distToMouse < 180) {
            const pull = (1 - distToMouse / 180) * (isInteracting ? 2.5 : 1.2);
            const angle = Math.atan2(pointerY - proj.py, pointerX - proj.px);
            p.x += Math.cos(angle) * pull * 1.5;
            p.y += Math.sin(angle) * pull * 1.5;
            p.z += (isInteracting ? 1.5 : -1.0) * pull;
          }
        });

        // 2. Distance Constraint Relaxation (Jakobsen Method, 3 lightweight iterations)
        for (let iter = 0; iter < 3; iter++) {
          doll.sticks.forEach((s) => {
            const p1 = doll.particles[s.p1];
            const p2 = doll.particles[s.p2];
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const dz = p2.z - p1.z;
            const dist = Math.hypot(dx, dy, dz) || 0.001;
            const diff = (dist - s.length) / dist;

            const offsetX = dx * diff * 0.5;
            const offsetY = dy * diff * 0.5;
            const offsetZ = dz * diff * 0.5;

            p1.x += offsetX;
            p1.y += offsetY;
            p1.z += offsetZ;
            p2.x -= offsetX;
            p2.y -= offsetY;
            p2.z -= offsetZ;
          });
        }

        // 3. Render 3D Articulated Bones (Sticks)
        doll.sticks.forEach((s) => {
          const p1 = doll.particles[s.p1];
          const p2 = doll.particles[s.p2];
          const pr1 = project(p1.x, p1.y, p1.z);
          const pr2 = project(p2.x, p2.y, p2.z);

          const avgZ = (pr1.pz + pr2.pz) / 2;
          const depthAlpha = Math.max(0.3, Math.min(0.95, (avgZ + 250) / 450));
          const avgScale = (pr1.scale + pr2.scale) / 2;

          // Bone Outer Cylinder
          ctx.beginPath();
          ctx.moveTo(pr1.px, pr1.py);
          ctx.lineTo(pr2.px, pr2.py);
          ctx.lineCap = 'round';

          if (isLight) {
            // Light mode: Translucent Indigo / Sky Blue blending softly over design
            ctx.strokeStyle = `rgba(79, 70, 229, ${depthAlpha * 0.45})`;
            ctx.lineWidth = Math.max(1.8, s.thickness * 1.2 * avgScale);
          } else {
            // Dark mode: Neon Cyan / Electric Violet
            ctx.strokeStyle = `rgba(0, 212, 255, ${depthAlpha * 0.8})`;
            ctx.lineWidth = Math.max(1.8, s.thickness * 1.4 * avgScale);
          }
          ctx.stroke();

          // Bone Core Glow Highlight
          ctx.beginPath();
          ctx.moveTo(pr1.px, pr1.py);
          ctx.lineTo(pr2.px, pr2.py);
          ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.7)';
          ctx.lineWidth = Math.max(0.8, s.thickness * 0.4 * avgScale);
          ctx.stroke();
        });

        // 4. Render 3D Joints & Head
        const sortedParticles = doll.particles
          .map((p, idx) => ({ p, idx, ...project(p.x, p.y, p.z) }))
          .sort((a, b) => b.pz - a.pz);

        sortedParticles.forEach(({ p, px, py, scale, idx }) => {
          const r = Math.max(3.0, p.radius * scale);
          const isHead = p.name === 'head';
          const isPivot = idx === 4 || idx === 7 || idx === 10 || idx === 13;

          let color = isLight ? '#0284C7' : '#00D4FF';
          if (isPivot) color = isLight ? '#E11D48' : '#FF6B9D';
          if (isHead) color = isLight ? '#4F46E5' : '#6C63FF';

          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px - r * 0.28, py - r * 0.28, r * 0.32, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.fill();

          // Head visor/sensor ring in 3D
          if (isHead) {
            ctx.beginPath();
            ctx.ellipse(px, py, r * 0.75, r * 0.35, rotY + dIdx, 0, Math.PI * 2);
            ctx.strokeStyle = isLight ? 'rgba(79, 70, 229, 0.45)' : '#00D4FF';
            ctx.lineWidth = 1.2 * scale;
            ctx.stroke();
          }
        });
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
      className={`ragdoll-container ${className} ${isLightMode ? 'rd-light' : ''}`}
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
