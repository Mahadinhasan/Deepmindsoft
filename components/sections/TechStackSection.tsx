'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import FractureDestruction3D from '@/components/physics/FractureDestruction3D';

export default function TechStackSection() {
  const { data } = useSiteData();
  const techCategories = data.techCategories || [];
  const techMarquee = data.techMarquee || [];
  const doubled = [...techMarquee, ...techMarquee];

  return (
    <section id="tech-stack" className="section-padding tech-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Fracture & Destruction Physics Simulation */}
      <FractureDestruction3D opacity={0.75} />

      {/* 3D background shapes */}
      <div className="tech__3d-cube tech__3d-cube-1" />
      <div className="tech__3d-cube tech__3d-cube-2" />
      <div className="tech__glow-center" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Our Arsenal</div>
            <h2 className="section-title">
              Best-in-Class <span className="gradient-text">Tech Stack</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              We use the right tool for the right job — a curated, modern stack that ensures performance, security, and long-term maintainability.
            </p>
          </div>
        </ScrollReveal3D>

        {/* Category cards */}
        <div className="tech__categories">
          {techCategories.map((cat, i) => (
            <ScrollReveal3D key={cat.name} direction={i % 3 === 0 ? 'left' : i % 3 === 1 ? 'up' : 'right'} delay={0.08 * (i % 3)}>
              <div className="tech__cat glass-card tech__cat--3d">
                <div className="tech__cat-label" style={{ color: cat.color }}>
                  <span className="tech__cat-dot" style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}` }} />
                  {cat.name}
                </div>
                <div className="tech__cat-items">
                  {cat.techs.map((t) => (
                    <span key={t} className="tech__item" style={{ borderColor: `${cat.color}33` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      {/* Scrolling marquee */}
      <ScrollReveal3D direction="up" delay={0.2}>
        <div className="tech__marquee-wrap" style={{ marginTop: '4.5rem' }}>
          <div className="tech__marquee-fade tech__marquee-fade--left" />
          <div className="tech__marquee-fade tech__marquee-fade--right" />
          <div className="tech__marquee-row">
            <div className="marquee-track">
              {doubled.map((t, i) => (
                <div key={`${t}-${i}`} className="tech__marquee-badge glass-card tech__marquee-badge--3d">
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="tech__marquee-row" style={{ marginTop: '0.85rem' }}>
            <div className="marquee-track marquee-track-reverse">
              {doubled.map((t, i) => (
                <div key={`r-${t}-${i}`} className="tech__marquee-badge glass-card tech__marquee-badge--3d">
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal3D>

      <style jsx>{`
        .tech-3d-section {
          perspective: 1200px;
        }
        .tech__glow-center {
          position: absolute;
          top: 30%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .tech__3d-cube {
          position: absolute;
          border-radius: 16px;
          pointer-events: none;
        }
        .tech__3d-cube-1 {
          width: 100px; height: 100px;
          top: 10%; right: 5%;
          border: 1.5px solid rgba(108,99,255,0.25);
          background: linear-gradient(135deg, rgba(108,99,255,0.06), transparent);
          animation: techSpin3D 22s linear infinite;
        }
        .tech__3d-cube-2 {
          width: 80px; height: 80px;
          bottom: 10%; left: 4%;
          border: 1.5px dashed rgba(0,212,255,0.25);
          animation: techSpin3D 16s linear infinite reverse;
        }
        @keyframes techSpin3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .tech__categories {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          perspective: 1000px;
        }
        .tech__cat {
          padding: 1.75rem;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          height: 100%;
        }
        .tech__cat--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .tech__cat--3d:hover {
          transform: translateY(-8px) rotateX(6deg) scale(1.02);
          box-shadow: 0 20px 45px rgba(0,0,0,0.4), 0 0 20px rgba(108,99,255,0.15);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .tech__cat-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 1.25rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .tech__cat-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .tech__cat-items {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .tech__item {
          padding: 6px 14px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #CBD5E1;
          background: rgba(255,255,255,0.04);
          border: 1px solid;
          border-radius: 8px;
          transition: transform 0.25s, color 0.25s, background 0.25s;
          cursor: default;
        }
        .tech__item:hover {
          transform: translateY(-2px) scale(1.08);
          color: #FFFFFF;
          background: rgba(255,255,255,0.1);
        }
        .tech__marquee-wrap {
          position: relative;
          overflow: hidden;
        }
        .tech__marquee-fade {
          position: absolute;
          top: 0; bottom: 0;
          width: 140px;
          z-index: 2;
          pointer-events: none;
        }
        .tech__marquee-fade--left {
          left: 0;
          background: linear-gradient(90deg, var(--color-bg), transparent);
        }
        .tech__marquee-fade--right {
          right: 0;
          background: linear-gradient(-90deg, var(--color-bg), transparent);
        }
        .tech__marquee-row { overflow: hidden; }
        .tech__marquee-badge {
          padding: 10px 24px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #CBD5E1;
          white-space: nowrap;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: transform 0.3s, color 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .tech__marquee-badge--3d:hover {
          transform: translateY(-4px) scale(1.08);
          color: #00D4FF;
          border-color: rgba(0,212,255,0.5);
          box-shadow: 0 10px 25px rgba(0,212,255,0.25);
        }
        @media (max-width: 1024px) {
          .tech__categories { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .tech__categories { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
