'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import RagdollPhysics3D from '@/components/physics/RagdollPhysics3D';

export default function BlogSection() {
  const { data } = useSiteData();
  const blogPosts = data.blogPosts || [];

  return (
    <section id="blog" className="section-padding blog-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Ragdoll Kinematics Physics */}
      <RagdollPhysics3D opacity={0.65} />

      <div className="blog__glow" />
      {/* 3D background shapes */}
      <div className="blog__3d-shape blog__3d-shape-1" />
      <div className="blog__3d-shape blog__3d-shape-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Insights & Expertise</div>
            <h2 className="section-title">
              From the <span className="gradient-text">deepmind soft Blog</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Practical guides, industry insights, and technical deep-dives from our engineering and product leaders.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="blog__grid">
          {blogPosts.map((post, i) => (
            <ScrollReveal3D key={post.id} direction={i % 2 === 0 ? 'left' : 'right'} delay={0.15}>
              <article className="blog-card glass-card blog-card--3d">
                {/* Thumbnail with 3D depth */}
                <div className="blog-card__thumb">
                  <div className="blog-card__thumb-bg" style={{ background: `linear-gradient(135deg, ${post.categoryColor}25, ${post.categoryColor}08)` }}>
                    <div className="blog-card__thumb-text" style={{ color: `${post.categoryColor}55` }}>
                      {post.category}
                    </div>
                  </div>
                  <span className="blog-card__cat-badge" style={{ background: `${post.categoryColor}20`, color: post.categoryColor, borderColor: `${post.categoryColor}40` }}>
                    {post.category}
                  </span>
                </div>

                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span className="blog-card__date">{post.date}</span>
                    <span className="blog-card__sep">·</span>
                    <span className="blog-card__read">{post.readTime}</span>
                  </div>

                  <h3 className="blog-card__title">{post.title}</h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>

                  <div className="blog-card__footer">
                    <div className="blog-card__author">
                      <div className="blog-card__author-avatar">
                        {post.author.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="blog-card__author-name">{post.author}</div>
                        <div className="blog-card__author-role">{post.authorRole}</div>
                      </div>
                    </div>
                    <a href="#contact" className="blog-card__link">
                      Read article →
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal3D>
          ))}
        </div>

        <ScrollReveal3D direction="up" delay={0.25}>
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <a href="#contact" className="btn-secondary">View All Articles</a>
          </div>
        </ScrollReveal3D>
      </div>

      <style jsx>{`
        .blog-3d-section {
          perspective: 1200px;
        }
        .blog__glow {
          position: absolute;
          top: 0; right: 0;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .blog__3d-shape {
          position: absolute;
          border-radius: 16px;
          pointer-events: none;
        }
        .blog__3d-shape-1 {
          width: 90px; height: 90px;
          top: 20%; left: 4%;
          border: 1.5px solid rgba(0,212,255,0.25);
          background: linear-gradient(135deg, rgba(0,212,255,0.06), transparent);
          animation: blogSpin3D 18s linear infinite;
        }
        .blog__3d-shape-2 {
          width: 110px; height: 110px;
          bottom: 15%; right: 3%;
          border: 1.5px dashed rgba(108,99,255,0.25);
          animation: blogSpin3D 22s linear infinite reverse;
        }
        @keyframes blogSpin3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .blog__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          perspective: 1000px;
        }
        .blog-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          height: 100%;
        }
        .blog-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .blog-card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) scale(1.02);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 25px rgba(108,99,255,0.18);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .blog-card__thumb {
          height: 180px;
          position: relative;
          overflow: hidden;
        }
        .blog-card__thumb-bg {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.4s ease;
        }
        .blog-card--3d:hover .blog-card__thumb-bg {
          transform: scale(1.08);
        }
        .blog-card__thumb-text {
          font-size: 5.5rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.05em;
          user-select: none;
        }
        .blog-card__cat-badge {
          position: absolute;
          top: 1.25rem; left: 1.25rem;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 999px;
          border: 1px solid;
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .blog-card__body { padding: 1.75rem; display: flex; flex-direction: column; gap: 1rem; flex: 1; }
        .blog-card__meta { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: #64748B; }
        .blog-card__sep { color: #334155; }
        .blog-card__title { font-size: 1.15rem; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1.45; color: #F8FAFC; }
        .blog-card__excerpt { font-size: 0.9rem; color: #94A3B8; line-height: 1.7; flex: 1; }
        .blog-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: auto;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .blog-card__author { display: flex; align-items: center; gap: 10px; }
        .blog-card__author-avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; font-weight: 800; color: white;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(0,212,255,0.3);
        }
        .blog-card__author-name { font-size: 0.85rem; font-weight: 600; color: #CBD5E1; }
        .blog-card__author-role { font-size: 0.72rem; color: #64748B; }
        .blog-card__link {
          font-size: 0.85rem;
          font-weight: 700;
          color: #00D4FF;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.2s, color 0.2s;
        }
        .blog-card__link:hover { color: #38BDF8; transform: translateX(4px); }
        @media (max-width: 768px) {
          .blog__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
