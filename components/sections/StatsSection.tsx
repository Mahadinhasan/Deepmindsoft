'use client';
import { useEffect, useRef, useState } from 'react';

const counters = [
  { end: 500, suffix: '+', label: 'Projects Delivered', icon: '🚀' },
  { end: 200, suffix: '+', label: 'Happy Clients', icon: '🤝' },
  { end: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐' },
  { end: 10, suffix: '+', label: 'Years of Excellence', icon: '🏆' },
  { end: 100, suffix: '+', label: 'Engineers Worldwide', icon: '👨‍💻' },
  { end: 99.9, suffix: '%', label: 'Platform Uptime', icon: '⚡', decimal: true },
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

function StatCounter({ end, suffix, label, icon, decimal }: typeof counters[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const count = useCountUp(end, 2000, triggered, decimal);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTriggered(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="stat-counter glass-card">
      <div className="stat-counter__icon">{icon}</div>
      <div className="stat-counter__num gradient-text">{count}{suffix}</div>
      <div className="stat-counter__label">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="section-padding stats-section">
      <div className="aurora-container">
        <div className="aurora-blob aurora-blob-1" style={{ opacity: 0.2 }} />
        <div className="aurora-blob aurora-blob-2" style={{ opacity: 0.15 }} />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>By The Numbers</div>
          <h2 className="section-title">
            Our Track Record<br />
            <span className="gradient-text">Speaks for Itself</span>
          </h2>
        </div>

        <div className="stats__grid">
          {counters.map((c) => (
            <StatCounter key={c.label} {...c} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .stats-section {
          background: var(--color-bg);
          position: relative;
          overflow: hidden;
        }
        .stats__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .stat-counter {
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          position: relative;
          overflow: hidden;
        }
        .stat-counter::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(108,99,255,0.05) 0%, rgba(0,212,255,0.02) 100%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .stat-counter:hover::before { opacity: 1; }
        .stat-counter__icon { font-size: 2rem; }
        .stat-counter__num {
          font-size: 3rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
        }
        .stat-counter__label {
          font-size: 0.875rem;
          color: #64748B;
          font-weight: 500;
        }
        @media (max-width: 1024px) {
          .stats__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .stats__grid { grid-template-columns: repeat(2, 1fr); }
          .stat-counter__num { font-size: 2.25rem; }
        }
      `}</style>
    </section>
  );
}
