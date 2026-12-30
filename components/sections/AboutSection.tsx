'use client';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import WaveRipplePhysics3D from '@/components/physics/WaveRipplePhysics3D';

const stats = [
  { value: '2014', label: 'Established in Dhaka', suffix: '' },
  { value: '500', label: 'Projects Delivered', suffix: '+' },
  { value: '200', label: 'Enterprise Clients', suffix: '+' },
  { value: '98', label: 'Client Satisfaction', suffix: '%' },
];

const achievements = [
  '🏆 Top Rated Software Development Company — Asia/Bangladesh',
  '🌟 ISO 9001:2015 Certified for Software Quality Engineering',
  '🔐 SOC 2 Type II & OWASP Level 3 Security Compliant',
  '🌍 Serving leading enterprises in Bangladesh & 30+ countries',
  '📱 5M+ active users powered by deepmind soft mobile applications',
  '⚡ 99.99% average cloud uptime across enterprise clients',
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding about-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="about__glow" />
      {/* Wave & Ripple Physics Simulation */}
      <WaveRipplePhysics3D opacity={0.65} />

      {/* 3D decorative elements */}
      <div className="about__deco-cube about__deco-cube-1" />
      <div className="about__deco-cube about__deco-cube-2" />
      <div className="about__deco-sphere" />

      <div className="container">
        <div className="about__grid">
          {/* Left */}
          <ScrollReveal3D direction="left" delay={0} duration={0.8}>
            <div className="about__left">
              <div className="section-badge">About deepmind soft</div>
              <h2 className="section-title">
                Engineering Custom Software{' '}
                <span className="gradient-text">You Can Trust</span>
              </h2>
              <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                Headquartered in Dhaka, Bangladesh (UTC+6), deepmind soft has evolved into a premier full-cycle software engineering firm, delivering mission-critical platforms, ERP, CRM, and bespoke solutions for enterprises, high-growth startups, and institutions worldwide.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '2.5rem' }}>
                We blend local market mastery (BDT payment rails, local logistics integrations, regulatory frameworks) with global software architecture standards.
              </p>

              {/* CEO Quote */}
              <div className="about__quote glass-card about__quote--3d">
                <svg className="about__quote-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="about__quote-text">
                  &quot;Our guiding philosophy is simple: Technology You Can Trust. We build every system with architectural integrity, transparent communication, and unyielding commitment to your long-term success.&quot;
                </p>
                <div className="about__quote-author">
                  <div className="about__quote-avatar">MH</div>
                  <div>
                    <div className="about__quote-name">Mehedi Hasan</div>
                    <div className="about__quote-role">Founder &amp; CEO, deepmind soft (Dhaka, Bangladesh)</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal3D>

          {/* Right */}
          <ScrollReveal3D direction="right" delay={0.2} duration={0.8}>
            <div className="about__right">
              {/* Stats — 3D cards */}
              <div className="about__stats">
                {stats.map((s, i) => (
                  <div key={s.label} className="about__stat glass-card about__stat--3d" style={{ animationDelay: `${i * 0.15}s` }}>
                    <span className="about__stat-value gradient-text">{s.value}{s.suffix}</span>
                    <span className="about__stat-label">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="glass-card about__achievements-card" style={{ padding: '1.75rem' }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--color-text)' }}>
                  Key Milestones &amp; Accreditations
                </h3>
                <ul className="about__achievements">
                  {achievements.map((a, i) => (
                    <li key={a} className="about__achievement" style={{ animationDelay: `${i * 0.1}s` }}>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal3D>
        </div>
      </div>


      <style jsx>{`
        .about__glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        /* 3D Decorations */
        .about__deco-cube {
          position: absolute;
          border-radius: 12px;
          pointer-events: none;
        }
        .about__deco-cube-1 {
          width: 90px;
          height: 90px;
          top: 10%;
          right: 3%;
          background: linear-gradient(135deg, rgba(108,99,255,0.12), rgba(0,212,255,0.06));
          border: 1px solid rgba(108,99,255,0.2);
          box-shadow: 0 0 30px rgba(108,99,255,0.1);
          animation: aboutCubeSpin 20s linear infinite;
        }
        .about__deco-cube-2 {
          width: 60px;
          height: 60px;
          bottom: 15%;
          left: 2%;
          background: linear-gradient(135deg, rgba(0,212,255,0.12), rgba(255,107,157,0.06));
          border: 1px solid rgba(0,212,255,0.2);
          box-shadow: 0 0 25px rgba(0,212,255,0.1);
          animation: aboutCubeSpin 14s linear infinite reverse;
        }
        .about__deco-sphere {
          position: absolute;
          width: 240px;
          height: 240px;
          top: 35%;
          right: -40px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(108,99,255,0.08) 0%, rgba(0,212,255,0.02) 50%, transparent 70%);
          pointer-events: none;
          animation: aboutSpherePulse 6s ease-in-out infinite;
        }
        @keyframes aboutCubeSpin {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg) rotateZ(180deg); }
        }
        @keyframes aboutSpherePulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
          position: relative;
          z-index: 1;
        }
        .about__quote {
          padding: 1.75rem;
          border-left: 3px solid #00D4FF;
          position: relative;
        }
        .about__quote--3d {
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s;
          transform-style: preserve-3d;
        }
        .about__quote--3d:hover {
          transform: translateY(-4px) rotateX(2deg) rotateY(-1deg);
          box-shadow: 0 20px 45px rgba(0,212,255,0.15);
        }
        .about__quote-icon {
          width: 24px; height: 24px;
          color: rgba(0,212,255,0.4);
          margin-bottom: 1rem;
        }
        .about__quote-text {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.75;
          font-style: italic;
          margin-bottom: 1.5rem;
        }
        .about__quote-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .about__quote-avatar {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; font-weight: 800;
          color: white; flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0,212,255,0.3);
        }
        .about__quote-name { font-weight: 700; font-size: 0.9rem; color: #F8FAFC; }
        .about__quote-role { font-size: 0.75rem; color: #64748B; }
        .about__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
          perspective: 1000px;
        }
        .about__stat {
          padding: 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .about__stat--3d {
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
          transform-style: preserve-3d;
        }
        .about__stat--3d:hover {
          transform: translateY(-6px) rotateX(6deg) rotateY(-3deg) scale(1.02);
          box-shadow: 0 20px 40px rgba(108,99,255,0.22);
          border-color: rgba(108,99,255,0.4);
        }
        .about__stat-value {
          font-size: 2rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
        }
        .about__stat-label { font-size: 0.8rem; color: #64748B; font-weight: 500; }
        .about__achievements-card {
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s;
          transform-style: preserve-3d;
        }
        .about__achievements-card:hover {
          transform: translateY(-4px) rotateX(2deg);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4);
        }
        .about__achievements { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
        .about__achievement { font-size: 0.875rem; color: #94A3B8; display: flex; align-items: flex-start; gap: 8px; }
        @media (max-width: 1024px) {
          .about__grid { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>
    </section>
  );
}
