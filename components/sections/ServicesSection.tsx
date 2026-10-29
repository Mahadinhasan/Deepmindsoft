'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import WaveRipplePhysics3D from '@/components/physics/WaveRipplePhysics3D';

const iconMap: Record<string, string> = {
  Code2: '💻', LayoutGrid: '⬡', Users: '👥', Cloud: '☁️',
  ShoppingCart: '🛒', Heart: '❤️', Smartphone: '📱', Globe: '🌐', Shield: '🛡️',
};

export default function ServicesSection() {
  const { data } = useSiteData();
  const services = data.services || [];

  return (
    <section id="services" className="section-padding services-3d-section" style={{ background: 'var(--color-bg)', overflow: 'hidden', position: 'relative' }}>
      {/* 3D Wave & Ripple Physics Simulation */}
      <WaveRipplePhysics3D opacity={0.55} />

      {/* Floating 3D background elements */}
      <div className="services__bg-cube services__bg-cube-1" />
      <div className="services__bg-cube services__bg-cube-2" />
      <div className="services__bg-sphere services__bg-sphere-1" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal3D direction="up" delay={0} duration={0.8}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>What We Do</div>
            <h2 className="section-title">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              From discovery to deployment and beyond — we offer a complete spectrum of software services to cover every stage of your digital journey.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="services__grid">
          {services.map((svc, i) => (
            <ScrollReveal3D
              key={svc.id}
              direction={i % 3 === 0 ? 'left' : i % 3 === 1 ? 'up' : 'right'}
              delay={i * 0.08}
              duration={0.7}
            >
              <div className="service-card service-card--3d glass-card" style={{ '--i': i } as React.CSSProperties}>
                {/* 3D Glow accent */}
                <div className="service-card__glow" style={{ background: ['#6C63FF','#00D4FF','#10B981','#F59E0B','#FF6B9D','#8B83FF'][i % 6] }} />

                <div className="service-card__top">
                  <div className="service-card__icon-wrap service-card__icon-3d">
                    <span className="service-card__icon">{iconMap[svc.icon]}</span>
                  </div>
                  <div className="service-card__tags">
                    {svc.tags.map((t) => (
                      <span key={t} className="service-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <h3 className="service-card__title">{svc.title}</h3>
                <p className="service-card__desc">{svc.description}</p>
                <a href="#contact" className="service-card__link">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </a>

                {/* 3D bottom accent line */}
                <div className="service-card__accent-line" />
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services-3d-section {
          position: relative;
        }

        /* Background 3D decorations */
        .services__bg-cube {
          position: absolute;
          transform-style: preserve-3d;
          pointer-events: none;
          z-index: 0;
        }
        .services__bg-cube-1 {
          width: 120px; height: 120px;
          top: 10%; right: 5%;
          background: linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,212,255,0.04));
          border: 1px solid rgba(108,99,255,0.15);
          border-radius: 16px;
          animation: bgCubeSpin1 15s linear infinite;
        }
        .services__bg-cube-2 {
          width: 80px; height: 80px;
          bottom: 15%; left: 3%;
          background: linear-gradient(135deg, rgba(0,212,255,0.08), rgba(255,107,157,0.04));
          border: 1px solid rgba(0,212,255,0.15);
          border-radius: 12px;
          animation: bgCubeSpin2 12s linear infinite;
        }
        .services__bg-sphere-1 {
          position: absolute;
          width: 300px; height: 300px;
          top: 30%; left: -5%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
          animation: bgSpherePulse 8s ease-in-out infinite;
        }
        @keyframes bgCubeSpin1 {
          0%   { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(180deg); }
        }
        @keyframes bgCubeSpin2 {
          0%   { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(-360deg) rotateY(360deg) rotateZ(-180deg); }
        }
        @keyframes bgSpherePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%       { transform: scale(1.15); opacity: 0.7; }
        }

        .services__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        /* 3D Service Card */
        .service-card--3d {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease, border-color 0.3s;
          transform-style: preserve-3d;
          perspective: 800px;
          cursor: pointer;
        }
        .service-card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(-2deg) scale(1.02);
          box-shadow: 0 30px 60px rgba(108,99,255,0.25), 0 0 40px rgba(0,212,255,0.1);
          border-color: rgba(108,99,255,0.35);
        }

        /* Glow accent */
        .service-card__glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0.6;
          transition: opacity 0.3s;
        }
        .service-card--3d:hover .service-card__glow { opacity: 1; }

        /* 3D Icon */
        .service-card__icon-3d {
          width: 56px; height: 56px;
          border-radius: 14px;
          background: rgba(108,99,255,0.1);
          border: 1px solid rgba(108,99,255,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s;
          transform-style: preserve-3d;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        .service-card--3d:hover .service-card__icon-3d {
          transform: translateZ(20px) rotateY(15deg) scale(1.1);
          box-shadow: -8px 8px 20px rgba(108,99,255,0.3);
        }

        /* Bottom accent line animation */
        .service-card__accent-line {
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: linear-gradient(90deg, #6C63FF, #00D4FF);
          transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .service-card--3d:hover .service-card__accent-line { width: 100%; }

        .service-card__top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }
        .service-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          justify-content: flex-end;
        }
        .service-tag {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 3px 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 999px;
          color: #64748B;
        }
        .service-card__title {
          font-size: 1.05rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1.3;
          transition: color 0.3s;
        }
        .service-card--3d:hover .service-card__title { color: #8B83FF; }
        .service-card__desc {
          font-size: 0.875rem;
          color: #64748B;
          line-height: 1.65;
          flex: 1;
        }
        .service-card__link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.825rem;
          font-weight: 600;
          color: #8B83FF;
          text-decoration: none;
          transition: gap 0.2s;
        }
        .service-card__link:hover { gap: 10px; }
        @media (max-width: 1024px) {
          .services__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .services__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
