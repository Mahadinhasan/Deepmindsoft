'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import FractureDestruction3D from '@/components/physics/FractureDestruction3D';

export default function IndustriesSection() {
  const { data } = useSiteData();
  const industries = data.industries || [];

  return (
    <section id="industries" className="section-padding industries-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Fracture & Destruction Physics */}
      <FractureDestruction3D opacity={0.65} />

      <div className="ind__glow" />
      {/* 3D background elements */}
      <div className="ind__3d-ring ind__3d-ring-1" />
      <div className="ind__3d-ring ind__3d-ring-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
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
        </ScrollReveal3D>

        <div className="ind__grid">
          {industries.map((ind, i) => (
            <ScrollReveal3D key={ind.id} direction={i % 2 === 0 ? 'up' : 'zoom'} delay={0.05 * (i % 6)}>
              <div className="ind__tile glass-card ind__tile--3d">
                <span className="ind__tile-icon">{ind.icon}</span>
                <span className="ind__tile-label">{ind.label}</span>
                <div className="ind__tile-shine" />
                <div className="ind__tile-glow" />
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .industries-3d-section {
          perspective: 1200px;
        }
        .ind__glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 700px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .ind__3d-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px dashed rgba(108,99,255,0.25);
          pointer-events: none;
        }
        .ind__3d-ring-1 {
          width: 320px; height: 320px;
          top: -60px; right: -60px;
          animation: indSpin3D 25s linear infinite;
        }
        .ind__3d-ring-2 {
          width: 220px; height: 220px;
          bottom: -40px; left: -40px;
          border-color: rgba(0,212,255,0.25);
          animation: indSpin3D 20s linear infinite reverse;
        }
        @keyframes indSpin3D {
          from { transform: perspective(800px) rotateX(60deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(60deg) rotateZ(360deg); }
        }

        .ind__grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1.25rem;
          perspective: 1000px;
        }
        .ind__tile {
          padding: 2rem 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          height: 100%;
        }
        .ind__tile--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s, box-shadow 0.4s;
        }
        .ind__tile--3d:hover {
          transform: translateY(-8px) rotateX(8deg) rotateY(-4deg) scale(1.05);
          border-color: rgba(0,212,255,0.5);
          box-shadow: 0 16px 40px rgba(0,212,255,0.2), 0 0 20px rgba(108,99,255,0.15);
        }
        .ind__tile-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%);
          opacity: 0;
          transform: translateX(-100%);
          transition: all 0.5s ease;
          pointer-events: none;
        }
        .ind__tile--3d:hover .ind__tile-shine {
          opacity: 1;
          transform: translateX(100%);
        }
        .ind__tile-glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #6C63FF, #00D4FF);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ind__tile--3d:hover .ind__tile-glow {
          opacity: 1;
        }
        .ind__tile-icon {
          font-size: 2.25rem;
          display: inline-block;
          transition: transform 0.35s ease;
        }
        .ind__tile--3d:hover .ind__tile-icon {
          transform: scale(1.25) translateZ(15px);
        }
        .ind__tile-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #94A3B8;
          text-align: center;
          line-height: 1.35;
          transition: color 0.3s;
        }
        .ind__tile--3d:hover .ind__tile-label {
          color: #F8FAFC;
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
