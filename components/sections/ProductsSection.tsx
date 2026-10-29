'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import SpringElasticPhysics3D from '@/components/physics/SpringElasticPhysics3D';

export default function ProductsSection() {
  const { data } = useSiteData();
  const products = data.products || [];

  return (
    <section id="products" className="section-padding products-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Spring & Elastic Physics Simulation */}
      <SpringElasticPhysics3D opacity={0.65} />

      {/* 3D background decorations */}
      <div className="prod__3d-shape prod__3d-shape-1" />
      <div className="prod__3d-shape prod__3d-shape-2" />
      <div className="prod__glow-center" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Flagship Products</div>
            <h2 className="section-title">
              Our <span className="gradient-text">Product Suite</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Battle-tested, production-ready products that you can adopt out-of-the-box or customize to fit your exact needs.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="products__grid">
          {products.map((p, i) => (
            <ScrollReveal3D key={p.id} direction={i % 2 === 0 ? 'left' : 'right'} delay={0.15}>
              <div className="product-card glass-card product-card--3d">
                {/* Header gradient bar */}
                <div className="product-card__bar" style={{ background: `linear-gradient(135deg, ${p.accent}25, ${p.accent}08)`, borderBottom: `1px solid ${p.accent}33` }}>
                  <div className="product-card__badge" style={{ background: `${p.accent}22`, border: `1px solid ${p.accent}55`, color: p.accent }}>
                    Flagship SaaS
                  </div>
                  <div className="product-card__name-wrap">
                    <div className="product-card__dot" style={{ background: p.accent, boxShadow: `0 0 12px ${p.accent}` }} />
                    <h3 className="product-card__name" style={{ color: p.accent }}>{p.name}</h3>
                  </div>
                  <p className="product-card__tagline">{p.tagline}</p>
                </div>

                <div className="product-card__body">
                  <p className="product-card__desc">{p.description}</p>

                  {/* Stats in 3D */}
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

                  <a href="#contact" className="product-card__cta" style={{ borderColor: `${p.accent}55`, color: p.accent, background: `${p.accent}15` }}>
                    Explore Architecture &amp; Demo →
                  </a>
                </div>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .products-3d-section {
          perspective: 1200px;
        }
        .prod__glow-center {
          position: absolute;
          top: 30%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        :global([data-theme="light"]) .prod__glow-center {
          background: radial-gradient(ellipse, rgba(79, 70, 229, 0.18) 0%, rgba(2, 132, 199, 0.12) 40%, transparent 70%);
        }
        .prod__3d-shape {
          position: absolute;
          pointer-events: none;
          transform-style: preserve-3d;
        }
        .prod__3d-shape-1 {
          width: 120px; height: 120px;
          top: 15%; right: 4%;
          border: 1.5px solid rgba(0,212,255,0.25);
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(0,212,255,0.05), transparent);
          animation: prodSpin 20s linear infinite;
        }
        :global([data-theme="light"]) .prod__3d-shape-1 {
          border: 2px solid rgba(79, 70, 229, 0.45);
          background: linear-gradient(135deg, rgba(79, 70, 229, 0.12), rgba(2, 132, 199, 0.08));
          box-shadow: 0 0 30px rgba(79, 70, 229, 0.2);
        }
        .prod__3d-shape-2 {
          width: 90px; height: 90px;
          bottom: 10%; left: 3%;
          border: 1.5px dashed rgba(255,107,157,0.25);
          border-radius: 50%;
          animation: prodSpin 15s linear infinite reverse;
        }
        :global([data-theme="light"]) .prod__3d-shape-2 {
          border: 2px dashed rgba(225, 29, 72, 0.45);
          background: radial-gradient(circle, rgba(225, 29, 72, 0.12), transparent 70%);
          box-shadow: 0 0 25px rgba(225, 29, 72, 0.2);
        }
        @keyframes prodSpin {
          from { transform: perspective(700px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(700px) rotateX(360deg) rotateY(360deg); }
        }

        .products__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          perspective: 1000px;
        }
        .product-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          height: 100%;
        }
        :global([data-theme="light"]) .product-card {
          background: rgba(255, 255, 255, 0.78);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(203, 213, 225, 0.7);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
        }
        :global([data-theme="light"]) .product-card__desc {
          color: #475569;
        }
        :global([data-theme="light"]) .product-card__stats {
          background: rgba(241, 245, 249, 0.75);
          border: 1px solid rgba(226, 232, 240, 0.8);
        }
        :global([data-theme="light"]) .product-feature {
          color: #334155;
        }
        .product-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .product-card--3d:hover {
          transform: translateY(-10px) rotateX(4deg) scale(1.02);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 30px rgba(108,99,255,0.15);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .product-card__bar {
          padding: 2rem 2rem 1.75rem;
          position: relative;
        }
        .product-card__badge {
          display: inline-flex;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 1.25rem;
        }
        .product-card__name-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 0.5rem;
        }
        .product-card__dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .product-card__name {
          font-size: 1.75rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
        }
        .product-card__tagline {
          font-size: 0.9rem;
          color: #94A3B8;
          font-style: italic;
        }
        .product-card__body {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          flex: 1;
        }
        .product-card__desc {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.75;
        }
        .product-card__stats {
          display: flex;
          gap: 2rem;
          padding: 1.25rem;
          background: rgba(255,255,255,0.03);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.06);
          transition: transform 0.3s ease;
        }
        .product-card--3d:hover .product-card__stats {
          transform: translateZ(10px);
        }
        .product-stat {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .product-stat__val {
          font-size: 1.35rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
        }
        .product-stat__label { font-size: 0.75rem; color: #64748B; font-weight: 500; }
        .product-card__features { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .product-feature {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.9rem;
          color: #CBD5E1;
        }
        .product-feature__dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .product-card__cta {
          display: inline-flex;
          align-items: center;
          padding: 12px 24px;
          border: 1px solid;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          transition: filter 0.25s, transform 0.25s, box-shadow 0.25s;
          align-self: flex-start;
          margin-top: auto;
        }
        .product-card__cta:hover {
          filter: brightness(1.25);
          transform: translateX(6px) scale(1.02);
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        @media (max-width: 768px) {
          .products__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
