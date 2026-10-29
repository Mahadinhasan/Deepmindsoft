'use client';
import { useEffect, useRef, useMemo } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ThreeD3DBackground from '@/components/ThreeD3DBackground';

const DEFAULT_BADGES = ['Next.js', 'React', 'Node.js', 'Flutter', 'AWS', 'Python', 'PostgreSQL', 'bKash API'];

export default function HeroSection() {
  const { data } = useSiteData();
  const badgesRef = useRef<HTMLDivElement>(null);

  const hero = data.heroContent || {
    badge: '🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust',
    titleMain: 'Enterprise Software',
    titleGradient: 'By Deepmind soft',
    subtitle: 'Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms, and mobile apps that empower leading businesses in Bangladesh and worldwide.',
    primaryCtaText: 'Start Your Project (BDT)',
    primaryCtaLink: '#contact',
    secondaryCtaText: 'View Our Work',
    secondaryCtaLink: '#portfolio',
    stats: [
      { num: '50+', label: 'Projects Done' },
      { num: '20+', label: 'Happy Clients' },
      { num: '2023', label: 'Established in Dhaka' },
    ],
    techBadges: DEFAULT_BADGES,
    mockup: {
      title: 'Deepmind soft — Enterprise ERP (BDT)',
      kpis: [
        { label: 'Active Projects', val: '142', change: '+12%' },
        { label: 'Engineers', val: '100+', change: '+25%' },
      ],
      showcaseProjects: ['ISPBOSS ERP', 'CarePoint Healthcare ERP', 'DeshiBazar App', 'SkillUp LMS'],
    },
  };

  const techBadges = useMemo(() => hero.techBadges || DEFAULT_BADGES, [hero.techBadges]);
  const statsList = useMemo(() => hero.stats || [
    { num: '50+', label: 'Projects Done' },
    { num: '20+', label: 'Happy Clients' },
    { num: '2023', label: 'Established in Dhaka' },
  ], [hero.stats]);

  useEffect(() => {
    const el = badgesRef.current;
    if (!el) return;
    const badges = el.querySelectorAll('.hero__badge');
    badges.forEach((b, i) => {
      (b as HTMLElement).style.animationDelay = `${i * 0.15}s`;
    });
  }, [techBadges]);

  return (
    <section id="hero" className="hero">
      {/* Aurora */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      {/* 3D Interactive Background Geometry */}
      <ThreeD3DBackground />

      <div className="container hero__content">
        <div className="hero__left">
          <div className="section-badge">
            <span className="badge-dot" />
            {hero.badge || '🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust'}
          </div>

          <h1 className="hero__title">
            {hero.titleMain || 'Enterprise Software'}<br />
            <span className="gradient-text">{hero.titleGradient || 'By Deepmind soft'}</span>
          </h1>

          <p className="hero__subtitle">
            {hero.subtitle || 'Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms, and mobile apps that empower leading businesses in Bangladesh and worldwide.'}
          </p>

          <div className="hero__ctas">
            <a href={hero.primaryCtaLink || '#contact'} className="btn-primary hero__cta-primary">
              {hero.primaryCtaText || 'Start Your Project (BDT)'}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </a>
            <a href={hero.secondaryCtaLink || '#portfolio'} className="btn-secondary">
              {hero.secondaryCtaText || 'View Our Work'}
            </a>
          </div>

          <div className="hero__stats">
            {statsList.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <span className="hero__stat-num gradient-text">{stat.num}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__right">
          {/* 3D Orbit Rings around mockup */}
          <div className="hero__3d-scene">
            <div className="orbit-ring orbit-ring-1" />
            <div className="orbit-ring orbit-ring-2" />
            <div className="orbit-ring orbit-ring-3" />

            {/* Dashboard Mockup - 3D floating */}
            <div className="hero__mockup hero__mockup--3d">
              <div className="mockup__header">
                <div className="mockup__dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <span className="mockup__title">{hero.mockup?.title || 'Deepmind soft — Enterprise ERP (BDT)'}</span>
              </div>
              <div className="mockup__body">
                <div className="mockup__kpis">
                  {(hero.mockup?.kpis || [
                    { label: 'Active Projects', val: '50+', change: '+12%' },
                    { label: 'Engineers', val: '20+', change: '+25%' },
                  ])
                    .filter((k: any) => !k.label?.toLowerCase().includes('revenue'))
                    .map((k: any) => (
                    <div key={k.label} className="mockup__kpi">
                      <span className="mockup__kpi-label">{k.label}</span>
                      <span className="mockup__kpi-val">{k.val}</span>
                      <span className="mockup__kpi-badge up">↑ {k.change || '15%'}</span>
                    </div>
                  ))}
                </div>
                <div className="mockup__chart">
                  {[60, 80, 55, 90, 70, 95, 85, 100, 75, 110, 90, 120].map((h, i) => (
                    <div key={i} className="mockup__bar" style={{ height: `${h * 0.7}px`, animationDelay: `${i * 0.06}s` }} />
                  ))}
                </div>
                <div className="mockup__rows">
                  {(hero.mockup?.showcaseProjects || ['CarePoint Healthcare ERP', 'ApexFin CRM', 'DeshiBazar App', 'SkillUp LMS']).map((p: string, i: number) => (
                    <div key={p} className="mockup__row">
                      <div className="mockup__row-dot" style={{ background: ['#6C63FF','#00D4FF','#10B981','#F59E0B'][i % 4] }} />
                      <span>{p}</span>
                      <span className="mockup__row-status">Live (UTC+6)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating 3D mini cards */}
            <div className="hero__mini-card hero__mini-card-1 glass-card">
              <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>🚀</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>500+ Projects</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>Delivered</div>
            </div>
            <div className="hero__mini-card hero__mini-card-2 glass-card">
              <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>⭐</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>98% Rating</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>Client Satisfaction</div>
            </div>
            <div className="hero__mini-card hero__mini-card-3 glass-card">
              <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>⚡</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>99.9% Uptime</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>Platform SLA</div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__badges" ref={badgesRef}>
            {techBadges.map((badge: string, i: number) => (
              <div
                key={`${badge}-${i}`}
                className="hero__badge glass-card"
                style={{
                  top: `${[5, 15, 62, 78, 8, 50, 35, 90][i % 8]}%`,
                  left: `${[-8, 85, -12, 80, 50, -15, 92, 45][i % 8]}%`,
                  animationDelay: `${(i % 8) * 0.3}s`,
                }}
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="hero__scroll-hint">
        <div className="scroll-line" />
        <span>Scroll to explore</span>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 8rem 0 4rem;
        }
        .hero__content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #10B981;
          animation: pulse-glow 2s infinite;
          display: inline-block;
        }
        .hero__title {
          font-size: clamp(2.5rem, 5vw, 3.8rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .hero__subtitle {
          font-size: 1.125rem;
          color: #94A3B8;
          line-height: 1.75;
          margin-bottom: 2.5rem;
          max-width: 520px;
        }
        .hero__ctas {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }
        .hero__cta-primary { padding: 16px 36px; font-size: 1rem; }
        .hero__stats {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .hero__stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .hero__stat-num { font-size: 1.5rem; font-weight: 800; }
        .hero__stat-label { font-size: 0.8rem; color: #64748B; font-weight: 500; }

        /* Mockup 3D Scene */
        .hero__right {
          position: relative;
        }
        .hero__3d-scene {
          position: relative;
          perspective: 1200px;
          perspective-origin: 50% 50%;
        }
        .hero__mockup--3d {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          overflow: hidden;
          backdrop-filter: blur(20px);
          box-shadow: 0 24px 80px rgba(0,0,0,0.5), 0 0 80px rgba(0,212,255,0.12);
          animation: float3dMockup 6s ease-in-out infinite;
          transform-style: preserve-3d;
          position: relative;
          z-index: 2;
        }
        @keyframes float3dMockup {
          0%   { transform: translateY(0px) rotateX(2deg) rotateY(-3deg); box-shadow: 0 24px 80px rgba(0,0,0,0.5), 0 0 80px rgba(0,212,255,0.12); }
          25%  { transform: translateY(-8px) rotateX(3deg) rotateY(-1deg); }
          50%  { transform: translateY(-14px) rotateX(1deg) rotateY(2deg); box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 100px rgba(108,99,255,0.2); }
          75%  { transform: translateY(-6px) rotateX(2deg) rotateY(3deg); }
          100% { transform: translateY(0px) rotateX(2deg) rotateY(-3deg); box-shadow: 0 24px 80px rgba(0,0,0,0.5), 0 0 80px rgba(0,212,255,0.12); }
        }

        /* Orbit Rings */
        .orbit-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(108,99,255,0.25);
          pointer-events: none;
          z-index: 0;
        }
        .orbit-ring-1 {
          width: 120%; height: 120%;
          top: -10%; left: -10%;
          border-color: rgba(108,99,255,0.2);
          animation: orbitSpin1 12s linear infinite;
          transform-style: preserve-3d;
          transform: rotateX(70deg);
        }
        .orbit-ring-2 {
          width: 140%; height: 140%;
          top: -20%; left: -20%;
          border-color: rgba(0,212,255,0.15);
          animation: orbitSpin2 18s linear infinite;
          transform-style: preserve-3d;
          transform: rotateX(75deg) rotateZ(30deg);
        }
        .orbit-ring-3 {
          width: 160%; height: 160%;
          top: -30%; left: -30%;
          border-color: rgba(255,107,157,0.1);
          animation: orbitSpin3 24s linear infinite;
          transform-style: preserve-3d;
          transform: rotateX(80deg) rotateZ(60deg);
        }
        @keyframes orbitSpin1 {
          from { transform: rotateX(70deg) rotateZ(0deg); }
          to   { transform: rotateX(70deg) rotateZ(360deg); }
        }
        @keyframes orbitSpin2 {
          from { transform: rotateX(75deg) rotateZ(30deg); }
          to   { transform: rotateX(75deg) rotateZ(390deg); }
        }
        @keyframes orbitSpin3 {
          from { transform: rotateX(80deg) rotateZ(60deg); }
          to   { transform: rotateX(80deg) rotateZ(420deg); }
        }

        /* Floating mini cards */
        .hero__mini-card {
          position: absolute;
          padding: 10px 14px;
          border-radius: 12px;
          text-align: center;
          z-index: 5;
          min-width: 100px;
          backdrop-filter: blur(20px);
        }
        .hero__mini-card-1 {
          top: -20px; left: -30px;
          animation: floatCard1 5s ease-in-out infinite;
          border-color: rgba(108,99,255,0.3);
        }
        .hero__mini-card-2 {
          top: 30%; right: -35px;
          animation: floatCard2 6s ease-in-out infinite 1s;
          border-color: rgba(0,212,255,0.3);
        }
        .hero__mini-card-3 {
          bottom: 10px; left: -20px;
          animation: floatCard3 7s ease-in-out infinite 2s;
          border-color: rgba(16,185,129,0.3);
        }
        @keyframes floatCard1 {
          0%, 100% { transform: translateY(0) rotateZ(-2deg); }
          50%       { transform: translateY(-12px) rotateZ(2deg); }
        }
        @keyframes floatCard2 {
          0%, 100% { transform: translateY(0) rotateZ(3deg); }
          50%       { transform: translateY(-16px) rotateZ(-1deg); }
        }
        @keyframes floatCard3 {
          0%, 100% { transform: translateY(0) rotateZ(-1deg); }
          50%       { transform: translateY(-10px) rotateZ(3deg); }
        }

        .mockup__header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 12px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
        }
        .mockup__dots { display: flex; gap: 6px; }
        .dot { width: 10px; height: 10px; border-radius: 50%; }
        .dot-red { background: #EF4444; }
        .dot-yellow { background: #F59E0B; }
        .dot-green { background: #10B981; }
        .mockup__title { font-size: 0.8rem; color: #94A3B8; font-weight: 500; }
        .mockup__body { padding: 1.25rem; display: flex; flex-direction: column; gap: 1.25rem; }
        .mockup__kpis { display: flex; gap: 0.75rem; }
        .mockup__kpi {
          flex: 1;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 0.75rem;
          display: flex; flex-direction: column; gap: 4px;
        }
        .mockup__kpi-label { font-size: 0.7rem; color: #64748B; }
        .mockup__kpi-val { font-size: 1.05rem; font-weight: 700; font-family: 'Space Grotesk', sans-serif; color: #00D4FF; }
        .mockup__kpi-badge {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 999px;
          width: fit-content;
        }
        .up { background: rgba(16,185,129,0.15); color: #10B981; }
        .mockup__chart {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          height: 80px;
        }
        .mockup__bar {
          flex: 1;
          background: linear-gradient(to top, #6C63FF, #00D4FF);
          border-radius: 3px 3px 0 0;
          opacity: 0.75;
          animation: fadeInUp 0.5s ease both;
        }
        .mockup__rows { display: flex; flex-direction: column; gap: 6px; }
        .mockup__row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          color: #94A3B8;
          padding: 6px 8px;
          border-radius: 6px;
          background: rgba(255,255,255,0.02);
        }
        .mockup__row-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .mockup__row-status {
          margin-left: auto;
          font-size: 0.65rem;
          font-weight: 600;
          padding: 2px 8px;
          background: rgba(16,185,129,0.12);
          color: #10B981;
          border-radius: 999px;
        }

        /* Floating badges */
        .hero__badges {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .hero__badge {
          position: absolute;
          padding: 6px 14px;
          font-size: 0.72rem;
          font-weight: 600;
          white-space: nowrap;
          color: #94A3B8;
          border-radius: 999px;
          animation: float 4s ease-in-out infinite;
        }

        /* Scroll hint */
        .hero__scroll-hint {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          z-index: 1;
        }
        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, rgba(0,212,255,0.6), transparent);
          animation: fadeInUp 2s ease-in-out infinite;
        }
        .hero__scroll-hint span { font-size: 0.7rem; color: #64748B; letter-spacing: 0.1em; text-transform: uppercase; }

        @media (max-width: 1024px) {
          .hero__content { grid-template-columns: 1fr; gap: 3rem; }
          .hero__right { display: none; }
          .hero { min-height: auto; padding: 7rem 0 4rem; }
        }
      `}</style>

    </section>
  );
}
