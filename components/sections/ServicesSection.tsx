'use client';
import { useSiteData } from '@/lib/DataContext';

const iconMap: Record<string, string> = {
  Code2: '💻', LayoutGrid: '⬡', Users: '👥', Cloud: '☁️',
  ShoppingCart: '🛒', Heart: '❤️', Smartphone: '📱', Globe: '🌐', Shield: '🛡️',
};

export default function ServicesSection() {
  const { data } = useSiteData();
  const services = data.services || [];

  return (
    <section id="services" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>What We Do</div>
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            From discovery to deployment and beyond — we offer a complete spectrum of software services to cover every stage of your digital journey.
          </p>
        </div>

        <div className="services__grid">
          {services.map((svc, i) => (
            <div key={svc.id} className="service-card glass-card" style={{ '--i': i } as React.CSSProperties}>
              <div className="service-card__top">
                <div className="service-card__icon-wrap">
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
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .service-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s;
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(108,99,255,0.2);
          border-color: rgba(108,99,255,0.3);
        }
        .service-card__top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }
        .service-card__icon-wrap {
          width: 52px; height: 52px;
          border-radius: 12px;
          background: rgba(108,99,255,0.1);
          border: 1px solid rgba(108,99,255,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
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
        }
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
