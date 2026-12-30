'use client';

import { useEffect, useRef, useState } from 'react';

export default function WaveRipplePhysics3D({
  className = '',
  opacity = 0.8,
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
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);
    const dpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || 500;
      height = canvas.parentElement.clientHeight || 400;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', handleResize);

    // ─── 3D Perspective Wave Grid (Lightweight for low-end PCs) ────
    const COLS = isLowEnd ? 16 : 20;
    const ROWS = isLowEnd ? 10 : 12;
    const cellSpacing = isLowEnd ? 52 : 44;

    // Dual buffer wave simulation
    let uCurr = new Float32Array(COLS * ROWS);
    let uPrev = new Float32Array(COLS * ROWS);
    let uNext = new Float32Array(COLS * ROWS);

    // Damping and wave propagation speed
    const c2 = 0.18;
    const damp = 0.985;

    // Perspective parameters
    let rotX = 0.72;
    let rotY = 0.2;
    let targetRotY = 0.2;

    const disturb = (col: number, row: number, strength: number) => {
      if (col >= 1 && col < COLS - 1 && row >= 1 && row < ROWS - 1) {
        const idx = row * COLS + col;
        uCurr[idx] += strength;
        if (col > 1) uCurr[idx - 1] += strength * 0.5;
        if (col < COLS - 2) uCurr[idx + 1] += strength * 0.5;
        if (row > 1) uCurr[idx - COLS] += strength * 0.5;
        if (row < ROWS - 2) uCurr[idx + COLS] += strength * 0.5;
      }
    };

    let dropTimer = 0;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const nx = (cx - rect.left) / width;
      const ny = (cy - rect.top) / height;

      targetRotY = (nx - 0.5) * 0.8;

      const col = Math.floor(nx * COLS);
      const row = Math.floor(ny * ROWS);
      disturb(col, row, 20);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    // ─── 3D Projector ──────────────────────────────────────────────────────
    const project = (x: number, y: number, z: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 500;
      const scale = fov / (fov + z2 + 350);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale + 40,
        scale,
      };
    };

    // ─── Main Wave Equation Loop ──────────────────────────────────────────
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

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      rotY += (targetRotY - rotY) * 0.05;

      dropTimer++;
      if (dropTimer % 45 === 0) {
        const rCol = Math.floor(5 + Math.random() * (COLS - 10));
        const rRow = Math.floor(4 + Math.random() * (ROWS - 8));
        disturb(rCol, rRow, 22 + Math.random() * 15);
      }

      ctx.clearRect(0, 0, width, height);

      // Solve 2D Discrete Wave Equation
      for (let r = 1; r < ROWS - 1; r++) {
        for (let c = 1; c < COLS - 1; c++) {
          const idx = r * COLS + c;
          const lap =
            uCurr[idx - 1] +
            uCurr[idx + 1] +
            uCurr[idx - COLS] +
            uCurr[idx + COLS] -
            4 * uCurr[idx];

          uNext[idx] = (2 * uCurr[idx] - uPrev[idx] + c2 * lap) * damp;
        }
      }

      // Swap buffers
      const temp = uPrev;
      uPrev = uCurr;
      uCurr = uNext;
      uNext = temp;

      // ── Render 3D Perspective Ripple Mesh ──
      const gridOriginX = -((COLS - 1) * cellSpacing) / 2;
      const gridOriginZ = -((ROWS - 1) * cellSpacing) / 2;

      // Render rows
      for (let r = 0; r < ROWS; r++) {
        ctx.beginPath();
        let started = false;
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          const heightY = -uCurr[idx] * 1.8;
          const worldX = gridOriginX + c * cellSpacing;
          const worldZ = gridOriginZ + r * cellSpacing;

          const p = project(worldX, heightY, worldZ);
          if (!started) {
            ctx.moveTo(p.px, p.py);
            started = true;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        const depthAlpha = Math.max(0.18, Math.min(0.85, (r / ROWS)));
        ctx.strokeStyle = isLight
          ? `rgba(2, 132, 199, ${depthAlpha * 0.75})`
          : `rgba(0, 212, 255, ${depthAlpha * 0.65})`;
        ctx.lineWidth = isLight ? 1.6 : 1.2;
        ctx.stroke();
      }

      // Render columns
      for (let c = 0; c < COLS; c += 2) {
        ctx.beginPath();
        let started = false;
        for (let r = 0; r < ROWS; r++) {
          const idx = r * COLS + c;
          const heightY = -uCurr[idx] * 1.8;
          const worldX = gridOriginX + c * cellSpacing;
          const worldZ = gridOriginZ + r * cellSpacing;

          const p = project(worldX, heightY, worldZ);
          if (!started) {
            ctx.moveTo(p.px, p.py);
            started = true;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        ctx.strokeStyle = isLight
          ? `rgba(79, 70, 229, 0.22)`
          : `rgba(108, 99, 255, 0.25)`;
        ctx.lineWidth = isLight ? 1.0 : 1.0;
        ctx.stroke();
      }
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
    };
  }, []);

  return (
    <div
      className={`wave-ripple-container ${className} ${isLightMode ? 'ripple-light-mode' : ''}`}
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
