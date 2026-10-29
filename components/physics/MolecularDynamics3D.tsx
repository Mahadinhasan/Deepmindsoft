'use client';

import { useEffect, useRef, useState } from 'react';

interface Atom {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  colorDark: string;
  colorLight: string;
  element: string;
}

interface Bond {
  a: number;
  b: number;
  restLength: number;
}

export default function MolecularDynamics3D({
  className = '',
  opacity = 0.85,
}: {
  className?: string;
  opacity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    // Check initial theme
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsLightMode(theme === 'light');
    };
    checkTheme();

    // Observe theme attribute changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || 400;
      height = canvas.parentElement.clientHeight || 400;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', handleResize);

    // ─── Molecular Structure (Caffeine/Fullerene Cluster) ──────────
    const atoms: Atom[] = [];
    const bonds: Bond[] = [];

    // Atom specs with contrasting colors for dark and light modes
    const ATOM_SPECS = [
      { element: 'C', colorDark: '#00D4FF', colorLight: '#0284C7', r: 6.5 },
      { element: 'N', colorDark: '#6C63FF', colorLight: '#4F46E5', r: 7.0 },
      { element: 'O', colorDark: '#FF6B9D', colorLight: '#E11D48', r: 7.5 },
      { element: 'H', colorDark: '#38BDF8', colorLight: '#2563EB', r: 4.8 },
    ];

    const NODE_COUNT = 26;
    for (let i = 0; i < NODE_COUNT; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 95 + (i % 3) * 28;

      const spec = ATOM_SPECS[i % ATOM_SPECS.length];
      atoms.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.4,
        radius: spec.r,
        colorDark: spec.colorDark,
        colorLight: spec.colorLight,
        element: spec.element,
      });
    }

    // Connect atoms within covalent bond threshold
    for (let i = 0; i < atoms.length; i++) {
      for (let j = i + 1; j < atoms.length; j++) {
        const dx = atoms[i].x - atoms[j].x;
        const dy = atoms[i].y - atoms[j].y;
        const dz = atoms[i].z - atoms[j].z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 105 && bonds.length < 42) {
          bonds.push({ a: i, b: j, restLength: dist });
        }
      }
    }

    // Interaction & Camera
    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const mouseX = cx - rect.left;
      const mouseY = cy - rect.top;
      targetRotY = ((mouseX / width) - 0.5) * 2.5;
      targetRotX = -((mouseY / height) - 0.5) * 2.5;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    // ─── 3D Projection ──────────────────────────────────────────────────────
    const project = (x: number, y: number, z: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 420;
      const scale = fov / (fov + z2 + 180);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale,
        pz: z2,
        scale,
      };
    };

    // ─── Molecular Dynamics Physics Step (Verlet Integration) ─────────────
    const kHarmonic = 0.035;
    const damping = 0.985;

    const loop = () => {
      animId = requestAnimationFrame(loop);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Auto-rotation + user target lerp
      targetRotY += 0.007;
      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Harmonic Bond Forces: Hooke's Law
      bonds.forEach((bond) => {
        const a1 = atoms[bond.a];
        const a2 = atoms[bond.b];
        const dx = a2.x - a1.x;
        const dy = a2.y - a1.y;
        const dz = a2.z - a1.z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        const diff = dist - bond.restLength;
        const force = diff * kHarmonic;

        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        const fz = (dz / dist) * force;

        a1.vx += fx;
        a1.vy += fy;
        a1.vz += fz;
        a2.vx -= fx;
        a2.vy -= fy;
        a2.vz -= fz;
      });

      // Atom position update + thermal vibration
      atoms.forEach((atom) => {
        atom.vx += (Math.random() - 0.5) * 0.06;
        atom.vy += (Math.random() - 0.5) * 0.06;
        atom.vz += (Math.random() - 0.5) * 0.06;

        atom.vx *= damping;
        atom.vy *= damping;
        atom.vz *= damping;

        atom.x += atom.vx;
        atom.y += atom.vy;
        atom.z += atom.vz;
      });

      // ── Render 3D Bonds (Covalent Cylinders) ──
      bonds.forEach((bond) => {
        const a1 = atoms[bond.a];
        const a2 = atoms[bond.b];
        const p1 = project(a1.x, a1.y, a1.z);
        const p2 = project(a2.x, a2.y, a2.z);

        const avgZ = (p1.pz + p2.pz) / 2;
        const depthAlpha = Math.max(0.2, Math.min(0.85, (avgZ + 180) / 360));

        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        
        // High contrast in light mode vs dark mode
        ctx.strokeStyle = isLight
          ? `rgba(79, 70, 229, ${depthAlpha * 0.75})`
          : `rgba(0, 212, 255, ${depthAlpha * 0.75})`;
        ctx.lineWidth = (isLight ? 2.5 : 2.0) * ((p1.scale + p2.scale) / 2);
        ctx.stroke();
      });

      // ── Depth Sort & Render Atoms ──
      const projected = atoms
        .map((atom) => ({ atom, ...project(atom.x, atom.y, atom.z) }))
        .sort((a, b) => b.pz - a.pz);

      projected.forEach(({ atom, px, py, scale }) => {
        const r = atom.radius * scale;
        const currentColor = isLight ? atom.colorLight : atom.colorDark;

        // Radial gradient glow
        const grad = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, r * 0.15, px, py, r);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.35, currentColor);
        grad.addColorStop(1, isLight ? 'rgba(30, 41, 59, 0.65)' : 'rgba(15, 23, 42, 0.95)');

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.shadowColor = currentColor;
        ctx.shadowBlur = isLight ? 14 * scale : 16 * scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
    };
  }, []);

  return (
    <div
      className={`molecular-dynamics-container ${className} ${isLightMode ? 'md-light-mode' : ''}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity: isLightMode ? 0.38 : opacity,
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
