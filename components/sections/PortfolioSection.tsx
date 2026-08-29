'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function PortfolioSection() {
  const { data } = useSiteData();
  const portfolioItems = data.portfolioItems || [];
  const portfolioCategories = data.portfolioCategories || ['All', 'ERP', 'CRM', 'E-commerce', 'SaaS', 'NGO', 'Mobile'];
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? portfolioItems : portfolioItems.filter((p: any) => p.category === active);


  return (
    <section id="portfolio" className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
      <div className="container">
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
          {filtered.map((item) => (
            <div key={item.id} className="portfolio-card glass-card">
              {/* Thumbnail */}
              <div className="portfolio-card__thumb" style={{ background: `linear-gradient(135deg, ${item.color}22, ${item.color}08)`, borderBottom: `1px solid ${item.color}22` }}>
                <div className="portfolio-card__thumb-content">
                  <div className="portfolio-card__icon" style={{ background: `${item.color}22`, border: `1px solid ${item.color}33` }}>
                    <span className="portfolio-card__icon-text" style={{ color: item.color }}>
                      {item.title.charAt(0)}
                    </span>
                  </div>
                  <div className="portfolio-card__lines">
                    {[80, 60, 70, 50].map((w, i) => (
                      <div key={i} className="portfolio-line" style={{ width: `${w}%`, background: `${item.color}33` }} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="portfolio-card__body">
                <div className="portfolio-card__meta">
                  <span className="portfolio-card__cat" style={{ color: item.color, background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                    {item.category}
                  </span>
                </div>
                <h3 className="portfolio-card__title">{item.title}</h3>
                <p className="portfolio-card__desc">{item.description}</p>
                <div className="portfolio-card__tags">
                  {item.tags.map((t) => (
                    <span key={t} className="portfolio-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .portfolio__filters {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 3rem;
        }
        .portfolio__filter-btn {
          padding: 8px 20px;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748B;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          transition: all 0.2s;
          cursor: pointer;
        }
        .portfolio__filter-btn:hover {
          color: white;
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.14);
        }
        .portfolio__filter-btn.active {
          background: linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.1));
          border-color: rgba(108,99,255,0.4);
          color: #8B83FF;
        }
        .portfolio__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .portfolio-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .portfolio-card:hover { transform: translateY(-4px); }
        .portfolio-card__thumb {
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .portfolio-card__thumb-content {
          width: calc(100% - 2rem);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .portfolio-card__icon {
          width: 36px; height: 36px;
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
        }
        .portfolio-card__icon-text { font-size: 1rem; font-weight: 800; }
        .portfolio-line {
          height: 4px;
          border-radius: 2px;
        }
        .portfolio-card__body { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .portfolio-card__meta { display: flex; align-items: center; gap: 0.5rem; }
        .portfolio-card__cat {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 999px;
        }
        .portfolio-card__title {
          font-size: 1rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
        }
        .portfolio-card__desc {
          font-size: 0.825rem;
          color: #64748B;
          line-height: 1.6;
        }
        .portfolio-card__tags { display: flex; flex-wrap: wrap; gap: 5px; }
        .portfolio-tag {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 3px 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 4px;
          color: #64748B;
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
