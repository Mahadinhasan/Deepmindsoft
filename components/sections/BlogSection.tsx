'use client';
import { useSiteData } from '@/lib/DataContext';

export default function BlogSection() {
  const { data } = useSiteData();
  const blogPosts = data.blogPosts || [];

  return (
    <section id="blog" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative' }}>
      <div className="blog__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Insights & Expertise</div>
          <h2 className="section-title">
            From the <span className="gradient-text">deepmind soft Blog</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Practical guides, industry insights, and technical deep-dives from our engineering and product leaders.
          </p>
        </div>

        <div className="blog__grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card glass-card">
              {/* Thumbnail */}
              <div className="blog-card__thumb">
                <div className="blog-card__thumb-bg" style={{ background: `linear-gradient(135deg, ${post.categoryColor}22, ${post.categoryColor}08)` }}>
                  <div className="blog-card__thumb-text" style={{ color: `${post.categoryColor}66` }}>
                    {post.category}
                  </div>
                </div>
                <span className="blog-card__cat-badge" style={{ background: `${post.categoryColor}15`, color: post.categoryColor, borderColor: `${post.categoryColor}30` }}>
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
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="blog-card__author-name">{post.author}</div>
                      <div className="blog-card__author-role">{post.authorRole}</div>
                    </div>
                  </div>
                  <a href="#" className="blog-card__link">
                    Read more →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="#" className="btn-secondary">View All Articles</a>
        </div>
      </div>

      <style jsx>{`
        .blog__glow {
          position: absolute;
          top: 0; right: 0;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .blog__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .blog-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s;
        }
        .blog-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.4); }
        .blog-card__thumb {
          height: 160px;
          position: relative;
          overflow: hidden;
        }
        .blog-card__thumb-bg {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .blog-card__thumb-text {
          font-size: 5rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.05em;
        }
        .blog-card__cat-badge {
          position: absolute;
          top: 1rem; left: 1rem;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
          border: 1px solid;
        }
        .blog-card__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.875rem; flex: 1; }
        .blog-card__meta { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: #64748B; }
        .blog-card__sep { color: #334155; }
        .blog-card__title { font-size: 1rem; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1.4; color: #E2E8F0; }
        .blog-card__excerpt { font-size: 0.85rem; color: #64748B; line-height: 1.65; flex: 1; }
        .blog-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .blog-card__author { display: flex; align-items: center; gap: 8px; }
        .blog-card__author-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.65rem; font-weight: 700; color: white;
          flex-shrink: 0;
        }
        .blog-card__author-name { font-size: 0.8rem; font-weight: 600; }
        .blog-card__author-role { font-size: 0.7rem; color: #64748B; }
        .blog-card__link {
          font-size: 0.8rem;
          font-weight: 600;
          color: #8B83FF;
          text-decoration: none;
          white-space: nowrap;
          transition: gap 0.2s;
        }
        .blog-card__link:hover { color: #A5A0FF; }
        @media (max-width: 768px) {
          .blog__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
