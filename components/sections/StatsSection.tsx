'use client';
import { useEffect, useRef, useState } from 'react';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import ElectromagneticWaves3D from '@/components/physics/ElectromagneticWaves3D';

const counters = [
  { end: 500, suffix: '+', label: 'Projects Delivered', icon: '🚀', color: '#6C63FF' },
  { end: 200, suffix: '+', label: 'Happy Clients', icon: '🤝', color: '#00D4FF' },
  { end: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐', color: '#10B981' },
  { end: 10, suffix: '+', label: 'Years of Excellence', icon: '🏆', color: '#F59E0B' },
  { end: 100, suffix: '+', label: 'Engineers Worldwide', icon: '👨‍💻', color: '#FF6B9D' },
  { end: 99.9, suffix: '%', label: 'Platform Uptime', icon: '⚡', color: '#8B83FF', decimal: true },
];

function useCountUp(end: number, duration = 2000, trigger: boolean, decimal = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [trigger, end, duration]);
  return decimal ? count.toFixed(1) : Math.round(count);
}

function Stat3DCard({ end, suffix, label, icon, decimal, color }: typeof counters[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [hovered, setHovered] = useState(false);
  const count = useCountUp(end, 2000, triggered, decimal);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTriggered(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`stat-3d-card${hovered ? ' stat-3d-card--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--card-color': color } as React.CSSProperties}
    >
      {/* 3D cube face effect */}
      <div className="stat-3d-card__face stat-3d-card__face--top" />
      <div className="stat-3d-card__face stat-3d-card__face--right" />

      {/* Glow orb */}
      <div className="stat-3d-card__glow" style={{ background: color }} />

      {/* Spinning ring */}
      <div className="stat-3d-card__ring" style={{ borderColor: `${color}44` }} />

      {/* Content */}
      <div className="stat-3d-card__icon" style={{ background: `${color}18`, borderColor: `${color}30` }}>
        <span style={{ fontSize: '1.75rem' }}>{icon}</span>
      </div>
      <div className="stat-3d-card__num gradient-text">{count}{suffix}</div>
      <div className="stat-3d-card__label">{label}</div>

      {/* Particle dots */}
      <div className="stat-3d-card__dot stat-3d-card__dot-1" style={{ background: color }} />
      <div className="stat-3d-card__dot stat-3d-card__dot-2" style={{ background: color }} />
      <div className="stat-3d-card__dot stat-3d-card__dot-3" style={{ background: color }} />
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="section-padding stats-3d-section">
      <div className="aurora-container">
        <div className="aurora-blob aurora-blob-1" style={{ opacity: 0.2 }} />
        <div className="aurora-blob aurora-blob-2" style={{ opacity: 0.15 }} />
      </div>

      {/* 3D Electromagnetic Wave Physics Simulation */}
      <ElectromagneticWaves3D opacity={0.65} />

      {/* 3D floating grid lines */}
      <div className="stats__3d-grid" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal3D direction="zoom" delay={0} duration={0.8}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>By The Numbers</div>
            <h2 className="section-title">
              Our Track Record<br />
              <span className="gradient-text">Speaks for Itself</span>
            </h2>
          </div>
        </ScrollReveal3D>

        <div className="stats-3d__grid">
          {counters.map((c, i) => (
            <ScrollReveal3D
              key={c.label}
              direction={i % 2 === 0 ? 'up' : 'rotate'}
              delay={i * 0.1}
              duration={0.7}
            >
              <Stat3DCard {...c} />
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .stats-3d-section {
          background: var(--color-bg);
          position: relative;
          overflow: hidden;
        }
        .stats__3d-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px);
          background-size: 80px 80px;
          transform: perspective(600px) rotateX(30deg) scale(1.5);
          transform-origin: center bottom;
          pointer-events: none;
          opacity: 0.5;
        }

        .stats-3d__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        /* 3D Stat Card */
        .stat-3d-card {
          position: relative;
          padding: 2.5rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
          transform-style: preserve-3d;
          cursor: pointer;
        }
        .stat-3d-card:hover, .stat-3d-card--hovered {
          transform: translateY(-12px) rotateX(8deg) rotateY(-4deg) scale(1.03);
          box-shadow: 0 40px 80px rgba(0,0,0,0.4), 0 0 60px var(--card-color, #6C63FF)22;
          border-color: var(--card-color, #6C63FF);
          border-color: rgba(108,99,255,0.4);
        }

        /* Pseudo-3D cube top/right face */
        .stat-3d-card__face {
          position: absolute;
          background: rgba(255,255,255,0.015);
          transition: opacity 0.4s;
          opacity: 0;
          pointer-events: none;
        }
        .stat-3d-card:hover .stat-3d-card__face { opacity: 1; }
        .stat-3d-card__face--top {
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--card-color, #6C63FF), transparent);
        }
        .stat-3d-card__face--right {
          top: 0; right: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, transparent, var(--card-color, #6C63FF), transparent);
        }

        /* Glow orb */
        .stat-3d-card__glow {
          position: absolute;
          width: 150px; height: 150px;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          transition: opacity 0.4s;
          pointer-events: none;
        }
        .stat-3d-card:hover .stat-3d-card__glow { opacity: 0.15; }

        /* Spinning ring behind icon */
        .stat-3d-card__ring {
          position: absolute;
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 1px solid rgba(108,99,255,0.2);
          top: 1.5rem; left: 50%;
          transform: translateX(-50%);
          animation: spinRing 8s linear infinite;
          pointer-events: none;
        }
        @keyframes spinRing {
          from { transform: translateX(-50%) rotateZ(0deg); }
          to   { transform: translateX(-50%) rotateZ(360deg); }
        }

        /* Icon */
        .stat-3d-card__icon {
          width: 72px; height: 72px;
          border-radius: 50%;
          border: 1px solid;
          display: flex; align-items: center; justify-content: center;
          position: relative;
          z-index: 1;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .stat-3d-card:hover .stat-3d-card__icon {
          transform: translateZ(20px) scale(1.15);
        }

        /* Number */
        .stat-3d-card__num {
          font-size: 3rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
          transition: transform 0.4s;
        }
        .stat-3d-card:hover .stat-3d-card__num {
          transform: translateZ(10px);
        }

        .stat-3d-card__label {
          font-size: 0.875rem;
          color: #64748B;
          font-weight: 500;
        }

        /* Floating particle dots */
        .stat-3d-card__dot {
          position: absolute;
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .stat-3d-card:hover .stat-3d-card__dot { opacity: 0.5; }
        .stat-3d-card__dot-1 {
          width: 4px; height: 4px;
          top: 20%; right: 15%;
          animation: dotFloat1 3s ease-in-out infinite;
        }
        .stat-3d-card__dot-2 {
          width: 6px; height: 6px;
          bottom: 25%; left: 10%;
          animation: dotFloat2 4s ease-in-out infinite 0.5s;
        }
        .stat-3d-card__dot-3 {
          width: 3px; height: 3px;
          top: 40%; left: 20%;
          animation: dotFloat3 3.5s ease-in-out infinite 1s;
        }
        @keyframes dotFloat1 {
          0%, 100% { transform: translate(0,0); }
          50%       { transform: translate(-5px, -10px); }
        }
        @keyframes dotFloat2 {
          0%, 100% { transform: translate(0,0); }
          50%       { transform: translate(8px, -8px); }
        }
        @keyframes dotFloat3 {
          0%, 100% { transform: translate(0,0); }
          50%       { transform: translate(5px, 8px); }
        }

        @media (max-width: 1024px) {
          .stats-3d__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .stats-3d__grid { grid-template-columns: repeat(2, 1fr); }
          .stat-3d-card__num { font-size: 2.25rem; }
        }
      `}</style>
    </section>
  );
}
