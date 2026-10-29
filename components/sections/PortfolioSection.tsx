'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import RagdollPhysics3D from '@/components/physics/RagdollPhysics3D';

export default function PortfolioSection() {
  const { data } = useSiteData();
  const portfolioItems = data.portfolioItems || [];
  const portfolioCategories = data.portfolioCategories || ['All', 'ERP', 'CRM', 'E-commerce', 'SaaS', 'NGO', 'Mobile'];
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? portfolioItems : portfolioItems.filter((p: any) => p.category === active);

  return (
    <section id="portfolio" className="section-padding portfolio-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Ragdoll Kinematics Physics */}
      <RagdollPhysics3D opacity={0.65} />

      <div className="port__glow" />
      <div className="port__3d-ring" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Our Work</div>
            <h2 className="section-title">
              Case Studies &{' '}
              <span className="gradient-text">Portfolio</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Real projects. Real results. Browse our portfolio of 500+ delivered software solutions.
            </p>
          </div>
        </ScrollReveal3D>

        {/* Filter tabs */}
        <div className="portfolio__filters">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              className={`portfolio__filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio__grid">
          {filtered.map((item: any, i: number) => (
            <ScrollReveal3D key={item.id} direction={i % 3 === 0 ? 'left' : i % 3 === 1 ? 'up' : 'right'} delay={0.06 * (i % 6)}>
              <div className="portfolio-card glass-card portfolio-card--3d">
                {/* Thumbnail with 3D elevation */}
                <div className="portfolio-card__thumb" style={{ background: `linear-gradient(135deg, ${item.color}25, ${item.color}08)`, borderBottom: `1px solid ${item.color}33` }}>
                  <div className="portfolio-card__thumb-content">
                    <div className="portfolio-card__icon" style={{ background: `${item.color}25`, border: `1px solid ${item.color}55`, boxShadow: `0 0 16px ${item.color}33` }}>
                      <span className="portfolio-card__icon-text" style={{ color: item.color }}>
                        {item.title.charAt(0)}
                      </span>
                    </div>
                    <div className="portfolio-card__lines">
                      {[80, 60, 70, 50].map((w, idx) => (
                        <div key={idx} className="portfolio-line" style={{ width: `${w}%`, background: `${item.color}35` }} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="portfolio-card__body">
                  <div className="portfolio-card__meta">
                    <span className="portfolio-card__cat" style={{ color: item.color, background: `${item.color}15`, border: `1px solid ${item.color}35` }}>
                      {item.category}
                    </span>
                  </div>
                  <h3 className="portfolio-card__title">{item.title}</h3>
                  <p className="portfolio-card__desc">{item.description}</p>
                  <div className="portfolio-card__tags">
                    {item.tags.map((t: string) => (
                      <span key={t} className="portfolio-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .portfolio-3d-section {
          perspective: 1200px;
        }
        .port__glow {
          position: absolute;
          top: 40%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .port__3d-ring {
          position: absolute;
          top: 15%; right: 5%;
          width: 180px; height: 180px;
          border: 1.5px dashed rgba(0,212,255,0.25);
          border-radius: 50%;
          pointer-events: none;
          animation: portSpin3D 24s linear infinite;
        }
        @keyframes portSpin3D {
          from { transform: perspective(800px) rotateX(55deg) rotateY(15deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(55deg) rotateY(15deg) rotateZ(360deg); }
        }

        .portfolio__filters {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 3.5rem;
        }
        .portfolio__filter-btn {
          padding: 10px 22px;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #94A3B8;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          cursor: pointer;
        }
        .portfolio__filter-btn:hover {
          color: white;
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(0,212,255,0.4);
          transform: translateY(-2px);
        }
        .portfolio__filter-btn.active {
          background: linear-gradient(135deg, rgba(108,99,255,0.35), rgba(0,212,255,0.25));
          border-color: rgba(0,212,255,0.6);
          color: #FFFFFF;
          box-shadow: 0 0 20px rgba(0,212,255,0.25);
        }

        .portfolio__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          perspective: 1000px;
        }
        .portfolio-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          height: 100%;
        }
        .portfolio-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .portfolio-card--3d:hover {
          transform: translateY(-8px) rotateX(5deg) scale(1.02);
          box-shadow: 0 20px 45px rgba(0,0,0,0.5), 0 0 25px rgba(108,99,255,0.18);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .portfolio-card__thumb {
          height: 150px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .portfolio-card__thumb-content {
          width: calc(100% - 2.5rem);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .portfolio-card__icon {
          width: 42px; height: 42px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.35s ease;
        }
        .portfolio-card--3d:hover .portfolio-card__icon {
          transform: scale(1.2) translateZ(16px);
        }
        .portfolio-card__icon-text { font-size: 1.15rem; font-weight: 800; }
        .portfolio-line {
          height: 5px;
          border-radius: 3px;
        }
        .portfolio-card__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.85rem; flex: 1; }
        .portfolio-card__meta { display: flex; align-items: center; gap: 0.5rem; }
        .portfolio-card__cat {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
        }
        .portfolio-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .portfolio-card__desc {
          font-size: 0.88rem;
          color: #94A3B8;
          line-height: 1.65;
          flex-grow: 1;
        }
        .portfolio-card__tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .portfolio-tag {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 4px 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          color: #94A3B8;
        }
        @media (max-width: 1024px) {
          .portfolio__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .portfolio__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
