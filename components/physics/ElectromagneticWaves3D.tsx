'use client';

import { useEffect, useRef, useState } from 'react';

export default function ElectromagneticWaves3D({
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

    // ─── Interaction & Camera ──────────────────────────────────────────────
    let rotX = 0.35;
    let rotY = -0.55;
    let targetRotX = 0.35;
    let targetRotY = -0.55;
    let freqMod = 1.0;
    let targetFreqMod = 1.0;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const nx = (cx - rect.left) / width - 0.5;
      const ny = (cy - rect.top) / height - 0.5;
      targetRotY = nx * 1.5 - 0.4;
      targetRotX = -ny * 0.9 + 0.3;
      targetFreqMod = 0.8 + Math.abs(nx) * 1.4;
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

      const fov = 650;
      const scale = fov / (fov + z2);
      return {
        px: width / 2 + x1 * scale,
        py: height / 2 + y2 * scale,
        pz: z2,
        scale,
      };
    };

    // ─── Electromagnetic Wave Simulation Loop (Lightweight) ───────
    let phase = 0;
    const waveLength = 260;
    const amplitude = 65;
    const numPoints = isLowEnd ? 28 : 36;
    const axisLength = 520;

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

      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;
      freqMod += (targetFreqMod - freqMod) * 0.05;

      phase += 0.038 * freqMod;

      ctx.clearRect(0, 0, width, height);

      // Central Axis (Propagation Vector k)
      const pStart = project(-axisLength / 2, 0, 0);
      const pEnd = project(axisLength / 2, 0, 0);

      ctx.beginPath();
      ctx.moveTo(pStart.px, pStart.py);
      ctx.lineTo(pEnd.px, pEnd.py);
      ctx.strokeStyle = isLight ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = isLight ? 2.0 : 1.5;
      ctx.stroke();

      // Arrow head on k-vector
      const pTip = project(axisLength / 2 + 15, 0, 0);
      ctx.beginPath();
      ctx.arc(pTip.px, pTip.py, 4.0, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? '#0284C7' : '#00D4FF';
      ctx.fill();

      // Colors for E and B waves
      const eColor = isLight ? '#0284C7' : '#00D4FF';
      const bColor = isLight ? '#E11D48' : '#FF6B9D';

      // ── 1. Electric Field E-Wave (Y-axis oscillation) ──
      const k = (2 * Math.PI) / waveLength;
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const x = -axisLength / 2 + (i / (numPoints - 1)) * axisLength;
        const Ey = Math.sin(k * x - phase) * amplitude;
        const p = project(x, Ey, 0);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = eColor;
      ctx.lineWidth = isLight ? 1.8 : 2.2;
      ctx.stroke();

      // Batched E-field vector lines (avoids save/restore inside loop)
      ctx.beginPath();
      for (let i = 0; i < numPoints; i += 3) {
        const x = -axisLength / 2 + (i / (numPoints - 1)) * axisLength;
        const Ey = Math.sin(k * x - phase) * amplitude;
        const pBase = project(x, 0, 0);
        const p = project(x, Ey, 0);
        ctx.moveTo(pBase.px, pBase.py);
        ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.32)' : 'rgba(0, 212, 255, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // ── 2. Magnetic Field B-Wave (Z-axis oscillation, Orthogonal) ──
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const x = -axisLength / 2 + (i / (numPoints - 1)) * axisLength;
        const Bz = Math.sin(k * x - phase) * amplitude;
        const p = project(x, 0, Bz);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = bColor;
      ctx.lineWidth = isLight ? 1.8 : 2.0;
      ctx.stroke();

      // Batched B-field vector lines
      ctx.beginPath();
      for (let i = 0; i < numPoints; i += 3) {
        const x = -axisLength / 2 + (i / (numPoints - 1)) * axisLength;
        const Bz = Math.sin(k * x - phase) * amplitude;
        const pBase = project(x, 0, 0);
        const p = project(x, 0, Bz);
        ctx.moveTo(pBase.px, pBase.py);
        ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = isLight ? 'rgba(225, 29, 72, 0.30)' : 'rgba(255, 107, 157, 0.32)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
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
      className={`em-waves-container ${className} ${isLightMode ? 'em-light-mode' : ''}`}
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
