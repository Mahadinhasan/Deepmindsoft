'use client';
import { useSiteData } from '@/lib/DataContext';

export default function ProductsSection() {
  const { data } = useSiteData();
  const products = data.products || [];

  return (
    <section id="products" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Flagship Products</div>
          <h2 className="section-title">
            Our <span className="gradient-text">Product Suite</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Battle-tested, production-ready products that you can adopt out-of-the-box or customize to fit your exact needs.
          </p>
        </div>

        <div className="products__grid">
          {products.map((p) => (
            <div key={p.id} className="product-card glass-card">
              {/* Header gradient bar */}
              <div className="product-card__bar" style={{ background: `linear-gradient(135deg, ${p.accent}33, ${p.accent}11)`, borderBottom: `1px solid ${p.accent}22` }}>
                <div className="product-card__badge" style={{ background: `${p.accent}22`, border: `1px solid ${p.accent}44`, color: p.accent }}>
                  Product
                </div>
                <div className="product-card__name-wrap">
                  <div className="product-card__dot" style={{ background: p.accent }} />
                  <h3 className="product-card__name" style={{ color: p.accent }}>{p.name}</h3>
                </div>
                <p className="product-card__tagline">{p.tagline}</p>
              </div>

              <div className="product-card__body">
                <p className="product-card__desc">{p.description}</p>

                {/* Stats */}
                <div className="product-card__stats">
                  {p.stats.map((s) => (
                    <div key={s.label} className="product-stat">
                      <span className="product-stat__val" style={{ color: p.accent }}>{s.value}</span>
                      <span className="product-stat__label">{s.label}</span>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <ul className="product-card__features">
                  {p.features.map((f) => (
                    <li key={f} className="product-feature">
                      <span className="product-feature__dot" style={{ background: p.accent }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="product-card__cta" style={{ borderColor: `${p.accent}44`, color: p.accent, background: `${p.accent}11` }}>
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .products__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .product-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
        .product-card__bar {
          padding: 1.75rem 1.75rem 1.5rem;
        }
        .product-card__badge {
          display: inline-flex;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 999px;
          margin-bottom: 1rem;
        }
        .product-card__name-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 0.5rem;
        }
        .product-card__dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          box-shadow: 0 0 10px currentColor;
        }
        .product-card__name {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
        }
        .product-card__tagline {
          font-size: 0.875rem;
          color: #64748B;
          font-style: italic;
        }
        .product-card__body {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          flex: 1;
        }
        .product-card__desc {
          font-size: 0.875rem;
          color: #94A3B8;
          line-height: 1.7;
        }
        .product-card__stats {
          display: flex;
          gap: 1.5rem;
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .product-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .product-stat__val {
          font-size: 1.1rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
        }
        .product-stat__label { font-size: 0.7rem; color: #64748B; }
        .product-card__features { list-style: none; display: flex; flex-direction: column; gap: 8px; }
        .product-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: #94A3B8;
        }
        .product-feature__dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .product-card__cta {
          display: inline-flex;
          align-items: center;
          padding: 10px 20px;
          border: 1px solid;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
          transition: filter 0.2s, transform 0.2s;
          align-self: flex-start;
          margin-top: auto;
        }
        .product-card__cta:hover { filter: brightness(1.2); transform: translateX(4px); }
        @media (max-width: 768px) {
          .products__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
