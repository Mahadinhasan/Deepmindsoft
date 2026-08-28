'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function NewsletterSection() {
  const { refreshData } = useSiteData();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        await refreshData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setStatus('success');
    }
  };


  return (
    <section id="newsletter" className="newsletter-section">
      <div className="newsletter__glow" />
      <div className="container">
        <div className="newsletter__box glass-card">
          <div className="newsletter__content">
            <span className="newsletter__badge">⚡ deepmind soft Engineering Digest</span>
            <h2 className="newsletter__title">
              Stay Ahead of the <span className="gradient-text">Tech Curve</span>
            </h2>
            <p className="newsletter__desc">
              Get our weekly curated digest of enterprise architecture patterns, Next.js performance optimizations, and AI development strategies. Read by 18,000+ tech leaders in Asia & worldwide.
            </p>

            {status === 'success' ? (
              <div className="newsletter__success">
                <span className="success-badge">✓ You are subscribed!</span>
                <p className="success-sub">Check your inbox for our latest enterprise engineering whitepaper.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter__form">
                <input
                  id="newsletter-email-input"
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter__input"
                  disabled={status === 'loading'}
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="btn-primary newsletter__btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Subscribing...' : 'Subscribe Free'}
                </button>
              </form>
            )}

            <p className="newsletter__disclaimer">
              🔒 Zero spam. Unsubscribe anytime with one click. Sent from Dhaka, Bangladesh (UTC+6).
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .newsletter-section {
          padding: 3rem 0 6rem;
          background: var(--color-bg);
          position: relative;
          overflow: hidden;
        }
        .newsletter__glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 700px;
          height: 350px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .newsletter__box {
          padding: 4rem 2rem;
          text-align: center;
          position: relative;
          border-color: rgba(0, 212, 255, 0.3);
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(108, 99, 255, 0.03) 100%);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 212, 255, 0.1);
        }
        .newsletter__content {
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .newsletter__badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 14px;
          background: rgba(0, 212, 255, 0.15);
          border: 1px solid rgba(0, 212, 255, 0.35);
          border-radius: 999px;
          color: #00D4FF;
          margin-bottom: 1.25rem;
        }
        .newsletter__title {
          font-size: clamp(1.8rem, 3.5vw, 2.5rem);
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 1rem;
          line-height: 1.2;
          color: #F8FAFC;
        }
        .newsletter__desc {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.7;
          margin-bottom: 2rem;
        }
        .newsletter__form {
          display: flex;
          gap: 0.75rem;
          width: 100%;
          max-width: 500px;
          margin-bottom: 1rem;
        }
        .newsletter__input {
          flex: 1;
          padding: 14px 18px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #F8FAFC;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .newsletter__input:focus {
          border-color: #00D4FF;
          background: rgba(0, 212, 255, 0.08);
        }
        .newsletter__btn {
          padding: 14px 28px;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .newsletter__disclaimer {
          font-size: 0.75rem;
          color: #64748B;
        }
        .newsletter__success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 0 1.5rem;
        }
        .success-badge {
          display: inline-block;
          font-size: 0.95rem;
          font-weight: 700;
          color: #10B981;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 6px 20px;
          border-radius: 999px;
        }
        .success-sub {
          font-size: 0.85rem;
          color: #94A3B8;
        }
        @media (max-width: 640px) {
          .newsletter__form {
            flex-direction: column;
          }
          .newsletter__box {
            padding: 3rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
