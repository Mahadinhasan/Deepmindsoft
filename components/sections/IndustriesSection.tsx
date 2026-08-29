'use client';
import { useSiteData } from '@/lib/DataContext';

export default function IndustriesSection() {
  const { data } = useSiteData();
  const industries = data.industries || [];
  return (
    <section id="industries" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="ind__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Industries We Serve</div>
          <h2 className="section-title">
            Deep Expertise Across{' '}
            <span className="gradient-text">12 Industries</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Domain knowledge matters. Our teams are structured around industry verticals so we speak your language from day one.
          </p>
        </div>

        <div className="ind__grid">
          {industries.map((ind) => (
            <div key={ind.id} className="ind__tile glass-card">
              <span className="ind__tile-icon">{ind.icon}</span>
              <span className="ind__tile-label">{ind.label}</span>
              <div className="ind__tile-shine" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .ind__glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 400px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%);
          pointer-events: none;
        }
        .ind__grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1rem;
        }
        .ind__tile {
          padding: 1.75rem 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          cursor: default;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s ease, border-color 0.25s, box-shadow 0.25s;
        }
        .ind__tile:hover {
          transform: translateY(-6px);
          border-color: rgba(108,99,255,0.3);
          box-shadow: 0 12px 40px rgba(108,99,255,0.15);
        }
        .ind__tile:hover .ind__tile-shine {
          opacity: 1;
          transform: translateX(100%);
        }
        .ind__tile-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%);
          opacity: 0;
          transform: translateX(-100%);
          transition: all 0.5s ease;
          pointer-events: none;
        }
        .ind__tile-icon { font-size: 2rem; }
        .ind__tile-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: #94A3B8;
          text-align: center;
          line-height: 1.3;
        }
        @media (max-width: 1024px) {
          .ind__grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 640px) {
          .ind__grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 400px) {
          .ind__grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  );
}
