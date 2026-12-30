'use client';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import FractureDestruction3D from '@/components/physics/FractureDestruction3D';

const values = [
  { icon: '⚖️', title: 'Integrity', desc: 'We say what we mean and do what we say. Honest communication, transparent pricing, and zero hidden agendas.' },
  { icon: '🎯', title: 'Client First', desc: 'Your success is our success. Every decision we make starts with "what is best for the client?"' },
  { icon: '💡', title: 'Innovation', desc: 'We stay on the bleeding edge so you don\'t have to. Continuous learning is baked into our culture.' },
  { icon: '🏆', title: 'Excellence', desc: 'We don\'t ship average. Every line of code, every pixel, every API response — crafted to the highest standard.' },
];

export default function MissionSection() {
  return (
    <section id="mission" className="section-padding mission-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Fracture & Destruction Physics */}
      <FractureDestruction3D opacity={0.65} />

      {/* 3D background orbs */}
      <div className="mission__bg-orb mission__bg-orb-1" />
      <div className="mission__bg-orb mission__bg-orb-2" />
      <div className="mission__ring-3d" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Our Purpose</div>
            <h2 className="section-title">
              Mission, Vision &{' '}
              <span className="gradient-text">Core Values</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              The principles that guide every line of code, every client relationship, and every decision we make.
            </p>
          </div>
        </ScrollReveal3D>

        {/* Mission & Vision in 3D */}
        <div className="mission__cards">
          <ScrollReveal3D direction="left" delay={0.1}>
            <div className="mission__card glass-card mission__card--primary mission__card--3d">
              <div className="mission__card-glare" />
              <div className="mission__card-icon">⚡</div>
              <h3 className="mission__card-label">Our Mission</h3>
              <p className="mission__card-text">
                To empower businesses of every size with custom software that solves real problems, scales with growth, and delivers measurable ROI — without compromise on quality, security, or timeline.
              </p>
            </div>
          </ScrollReveal3D>

          <ScrollReveal3D direction="right" delay={0.2}>
            <div className="mission__card glass-card mission__card--secondary mission__card--3d">
              <div className="mission__card-glare" />
              <div className="mission__card-icon">🌐</div>
              <h3 className="mission__card-label">Our Vision</h3>
              <p className="mission__card-text">
                To be the world's most trusted software partner — known not just for the products we build, but for the lasting impact we create and the relationships we nurture along the way.
              </p>
            </div>
          </ScrollReveal3D>
        </div>

        {/* Core Values */}
        <ScrollReveal3D direction="up" delay={0.1}>
          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2.5rem', marginTop: '4.5rem', color: 'var(--color-text)' }}>
            Core Values That Fuel Our Engineering
          </h3>
        </ScrollReveal3D>

        <div className="grid-4" style={{ perspective: '1000px' }}>
          {values.map((v, i) => (
            <ScrollReveal3D key={v.title} direction="up" delay={0.15 + i * 0.1}>
              <div className="value-card glass-card value-card--3d">
                <div className="value-card__glow" />
                <div className="value-card__icon">{v.icon}</div>
                <h4 className="value-card__title">{v.title}</h4>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .mission-3d-section {
          perspective: 1200px;
        }
        .mission__bg-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .mission__bg-orb-1 {
          width: 500px; height: 500px;
          top: -100px; left: -100px;
          background: radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%);
        }
        .mission__bg-orb-2 {
          width: 450px; height: 450px;
          bottom: -50px; right: -50px;
          background: radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%);
        }
        .mission__ring-3d {
          position: absolute;
          top: 35%; right: 5%;
          width: 140px; height: 140px;
          border: 2px dashed rgba(108,99,255,0.25);
          border-radius: 50%;
          pointer-events: none;
          animation: ringFloat3D 14s linear infinite;
        }
        @keyframes ringFloat3D {
          from { transform: perspective(600px) rotateX(45deg) rotateZ(0deg); }
          to { transform: perspective(600px) rotateX(45deg) rotateZ(360deg); }
        }

        .mission__cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          perspective: 1000px;
        }
        .mission__card {
          padding: 2.75rem;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.65);
          border-radius: 20px;
          height: 100%;
        }
        .mission__card--primary {
          border: 1px solid rgba(108,99,255,0.2);
          border-top: 3px solid #6C63FF;
        }
        .mission__card--secondary {
          border: 1px solid rgba(0,212,255,0.2);
          border-top: 3px solid #00D4FF;
        }
        .mission__card--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .mission__card--primary.mission__card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(-3deg) scale(1.01);
          box-shadow: 0 25px 50px rgba(108,99,255,0.22), 0 0 25px rgba(108,99,255,0.1);
          border-color: rgba(108,99,255,0.5);
        }
        .mission__card--secondary.mission__card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(3deg) scale(1.01);
          box-shadow: 0 25px 50px rgba(0,212,255,0.22), 0 0 25px rgba(0,212,255,0.1);
          border-color: rgba(0,212,255,0.5);
        }
        .mission__card-glare {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 0%, rgba(255,255,255,0.06), transparent 60%);
          pointer-events: none;
        }
        .mission__card-icon {
          font-size: 2.75rem;
          margin-bottom: 1.25rem;
          display: inline-block;
          transition: transform 0.3s;
        }
        .mission__card--3d:hover .mission__card-icon {
          transform: scale(1.15) translateZ(20px);
        }
        .mission__card-label {
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6C63FF;
          margin-bottom: 1rem;
          font-family: 'Inter', sans-serif;
        }
        .mission__card--secondary .mission__card-label { color: #00D4FF; }
        .mission__card-text {
          font-size: 1.05rem;
          color: #94A3B8;
          line-height: 1.8;
        }

        /* 3D Value Cards */
        .value-card {
          padding: 2.25rem 1.75rem;
          text-align: center;
          position: relative;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          height: 100%;
        }
        .value-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .value-card--3d:hover {
          transform: translateY(-8px) rotateX(6deg) scale(1.03);
          box-shadow: 0 20px 40px rgba(108,99,255,0.2), 0 0 20px rgba(0,212,255,0.1);
          border-color: rgba(0,212,255,0.4);
        }
        .value-card__glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #6C63FF, #00D4FF, transparent);
          opacity: 0.5;
        }
        .value-card__icon {
          font-size: 2.5rem;
          margin-bottom: 1.25rem;
          display: inline-block;
          transition: transform 0.3s ease;
        }
        .value-card--3d:hover .value-card__icon {
          transform: scale(1.2) translateZ(15px);
        }
        .value-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .value-card__desc {
          font-size: 0.88rem;
          color: #64748B;
          line-height: 1.65;
        }

        @media (max-width: 768px) {
          .mission__cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
