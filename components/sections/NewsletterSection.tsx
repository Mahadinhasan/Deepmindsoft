'use client';
import { useState } from 'react';
import { apiUrl } from '@/lib/api';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import FractureDestruction3D from '@/components/physics/FractureDestruction3D';

export default function NewsletterSection() {
  const { refreshData } = useSiteData();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setErrorMsg(null);
    try {
      const res = await fetch(apiUrl('/api/newsletter'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(resData.detail || resData.error || 'Could not subscribe. Please try again.');
      }
      await refreshData();
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || 'Backend API is currently unavailable. Please try again later.');
      setStatus('error');
    }
  };


  return (
    <section id="newsletter" className="newsletter-section newsletter-3d-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* 3D Fracture & Destruction Physics */}
      <FractureDestruction3D opacity={0.65} />

      <div className="newsletter__glow" />
      <div className="newsletter__3d-ring newsletter__3d-ring-1" />
      <div className="newsletter__3d-ring newsletter__3d-ring-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div className="newsletter__box glass-card newsletter__box--3d">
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

              {status === 'error' && errorMsg && (
                <p role="alert" style={{ color: '#fca5a5', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                  {errorMsg}
                </p>
              )}

              <p className="newsletter__disclaimer">
                🔒 Zero spam. Unsubscribe anytime with one click. Sent from Dhaka, Bangladesh (UTC+6).
              </p>
            </div>
          </div>
        </ScrollReveal3D>
      </div>

      <style jsx>{`
        .newsletter-3d-section {
          perspective: 1200px;
        }
        .newsletter-section {
          padding: 3rem 0 6rem;
          background: var(--color-bg);
          position: relative;
          overflow: hidden;
        }
        .newsletter__3d-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px dashed rgba(0, 212, 255, 0.25);
          pointer-events: none;
        }
        .newsletter__3d-ring-1 {
          width: 300px; height: 300px;
          top: -80px; left: -80px;
          animation: nlSpin3D 22s linear infinite;
        }
        .newsletter__3d-ring-2 {
          width: 200px; height: 200px;
          bottom: -60px; right: -60px;
          border-color: rgba(108, 99, 255, 0.25);
          animation: nlSpin3D 18s linear infinite reverse;
        }
        @keyframes nlSpin3D {
          from { transform: perspective(800px) rotateX(60deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(60deg) rotateZ(360deg); }
        }
        .newsletter__glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .newsletter__box {
          padding: 4.5rem 2.5rem;
          text-align: center;
          position: relative;
          border-color: rgba(0, 212, 255, 0.3);
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.06) 0%, rgba(108, 99, 255, 0.04) 100%);
          border-radius: 28px;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.5), 0 0 50px rgba(0, 212, 255, 0.12);
        }
        .newsletter__box--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .newsletter__box--3d:hover {
          transform: translateY(-8px) rotateX(3deg) scale(1.01);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), 0 0 60px rgba(0, 212, 255, 0.2);
          border-color: rgba(0, 212, 255, 0.6);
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
