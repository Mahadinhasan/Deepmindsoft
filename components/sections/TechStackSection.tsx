'use client';
import { useSiteData } from '@/lib/DataContext';
import { techMarquee } from '@/lib/data';

export default function TechStackSection() {
  const { data } = useSiteData();
  const techCategories = data.techCategories || [];
  const doubled = [...techMarquee, ...techMarquee];

  return (
    <section id="tech-stack" className="section-padding" style={{ background: 'var(--color-bg)', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Our Arsenal</div>
          <h2 className="section-title">
            Best-in-Class <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We use the right tool for the right job — a curated, modern stack that ensures performance, security, and long-term maintainability.
          </p>
        </div>

        {/* Category cards */}
        <div className="tech__categories">
          {techCategories.map((cat) => (
            <div key={cat.name} className="tech__cat glass-card">
              <div className="tech__cat-label" style={{ color: cat.color }}>
                <span className="tech__cat-dot" style={{ background: cat.color }} />
                {cat.name}
              </div>
              <div className="tech__cat-items">
                {cat.techs.map((t) => (
                  <span key={t} className="tech__item" style={{ borderColor: `${cat.color}22` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling marquee */}
      <div className="tech__marquee-wrap" style={{ marginTop: '4rem' }}>
        <div className="tech__marquee-fade tech__marquee-fade--left" />
        <div className="tech__marquee-fade tech__marquee-fade--right" />
        <div className="tech__marquee-row">
          <div className="marquee-track">
            {doubled.map((t, i) => (
              <div key={`${t}-${i}`} className="tech__marquee-badge glass-card">
                {t}
              </div>
            ))}
          </div>
        </div>
        <div className="tech__marquee-row" style={{ marginTop: '0.75rem' }}>
          <div className="marquee-track marquee-track-reverse">
            {doubled.map((t, i) => (
              <div key={`r-${t}-${i}`} className="tech__marquee-badge glass-card">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .tech__categories {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .tech__cat {
          padding: 1.5rem;
        }
        .tech__cat-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .tech__cat-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .tech__cat-items {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .tech__item {
          padding: 4px 12px;
          font-size: 0.78rem;
          font-weight: 500;
          color: #94A3B8;
          background: rgba(255,255,255,0.03);
          border: 1px solid;
          border-radius: 6px;
          transition: color 0.2s;
        }
        .tech__marquee-wrap {
          position: relative;
          overflow: hidden;
        }
        .tech__marquee-fade {
          position: absolute;
          top: 0; bottom: 0;
          width: 120px;
          z-index: 1;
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
          padding: 8px 20px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #94A3B8;
          white-space: nowrap;
          border-radius: 8px;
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
