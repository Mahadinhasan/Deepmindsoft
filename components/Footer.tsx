'use client';
import Image from 'next/image';
import { useSiteData } from '@/lib/DataContext';

export default function Footer() {
  const { data } = useSiteData();
  const companySocials = data.companySocials || {
    facebook: 'https://facebook.com/deepmindsoft',
    instagram: 'https://instagram.com/deepmindsoft',
    github: 'https://github.com/deepmindsoft',
    tiktok: 'https://tiktok.com/@deepmindsoft',
    email: 'contact@deepmindsoft.com',
    phone: '+880 1700-000000',
    address: 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh',
    timezone: 'Asia/Dhaka (UTC+6)',
  };

  const links = {
    Services: ['Custom Software', 'ERP Solutions', 'CRM Development', 'SaaS Platform', 'Mobile Apps (Flutter)', 'E-Commerce BD'],
    Products: ['deepmind ERP', 'deepmind CRM', 'ShopVault BD', 'PocketOps Mobile'],
    Company: ['About Us', 'Mission & Values', 'Our Team', 'Careers in Dhaka', 'Tech Blog', 'Contact Us'],
    Support: ['Support Plans (BDT)', 'Documentation', 'Payment Gateways', 'Privacy Policy', 'Terms of Service'],
  };

  const socials = [
    companySocials.facebook ? { name: 'Facebook', url: companySocials.facebook, icon: 'f' } : null,
    companySocials.instagram ? { name: 'Instagram', url: companySocials.instagram, icon: '📸' } : null,
    (companySocials as any).linkedin ? { name: 'LinkedIn', url: (companySocials as any).linkedin, icon: 'in' } : null,
    companySocials.github ? { name: 'GitHub', url: companySocials.github, icon: 'gh' } : null,
    (companySocials as any).twitter ? { name: 'X / Twitter', url: (companySocials as any).twitter, icon: '𝕏' } : null,
    companySocials.tiktok ? { name: 'TikTok', url: companySocials.tiktok, icon: '🎵' } : null,
    (companySocials as any).youtube ? { name: 'YouTube', url: (companySocials as any).youtube, icon: '▶' } : null,
    (companySocials as any).whatsapp ? { name: 'WhatsApp', url: (companySocials as any).whatsapp.startsWith('http') ? (companySocials as any).whatsapp : `https://wa.me/${(companySocials as any).whatsapp.replace(/[^0-9]/g, '')}`, icon: '💬' } : null,
    companySocials.email ? { name: 'Email', url: `mailto:${companySocials.email}`, icon: '✉️' } : null,
  ].filter(Boolean) as Array<{ name: string; url: string; icon: string }>;

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-img-wrap">
                <Image
                  src="/logo.png"
                  alt="deepmind soft logo"
                  width={44}
                  height={44}
                  className="footer__logo-img"
                />
              </div>
              <div className="footer__logo-text-group">
                <span className="footer__logo-title">
                  deepmind <span className="gradient-text">soft</span>
                </span>
                <span className="footer__logo-sub">Technology You Can Trust.</span>
              </div>
            </div>

            <p className="footer__tagline">
              Engineering premier custom software, ERP, CRM, and cloud systems for high-growth enterprises in Bangladesh and across the globe.
            </p>

            <div className="footer__meta-info">
              <div className="footer__meta-item">
                <span className="meta-icon">📍</span>
                <span>{companySocials.address || 'Dhaka, Bangladesh'}</span>
              </div>
              <div className="footer__meta-item">
                <span className="meta-icon">🕒</span>
                <span>Time Zone: {companySocials.timezone || 'UTC +6 (Asia/Dhaka)'}</span>
              </div>
              <div className="footer__meta-item">
                <span className="meta-icon">📞</span>
                <span>{companySocials.phone || '+880 1700-000000'}</span>
              </div>
              <div className="footer__meta-item">
                <span className="meta-icon">✉️</span>
                <span>{companySocials.email}</span>
              </div>
            </div>

            <div className="footer__socials-section">
              <span className="footer__socials-label">Connect With Us:</span>
              <div className="footer__socials">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    className="footer__social-link"
                    aria-label={s.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-icon">{s.icon}</span>
                    <span className="social-tooltip">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer__links-grid">
            {Object.entries(links).map(([category, items]) => (
              <div key={category} className="footer__col">
                <h4 className="footer__col-title">{category}</h4>
                <ul className="footer__col-links">
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="footer__col-link">{item}</a>
                    </li>
                  ))}
                  {category === 'Support' && (
                    <li>
                      <a
                        href="/admin"
                        className="footer__col-link"
                        style={{ color: '#00D4FF', fontWeight: 600 }}
                      >
                        ⚡ Admin Control Panel
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} deepmind soft. All rights reserved. Registered in Bangladesh.
          </p>
          <div className="footer__badges">
            <span className="footer__badge">🇧🇩 Asia/Bangladesh (UTC+6)</span>
            <span className="footer__badge">ISO 9001:2015</span>
            <span className="footer__badge">SOC 2 Compliant</span>
            <a
              href="/admin"
              className="footer__badge"
              style={{ color: '#00D4FF', textDecoration: 'none', border: '1px solid rgba(0, 212, 255, 0.4)' }}
            >
              🔒 Admin Login
            </a>
          </div>
        </div>
      </div>


      <style jsx>{`
        .footer {
          position: relative;
          padding: 5rem 0 2rem;
          background: #050810;
          border-top: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
        }
        .footer__glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 700px; height: 220px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .footer__top {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 4rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .footer__logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1.25rem;
        }
        .footer__logo-img-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          overflow: hidden;
          background: #ffffff;
          padding: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
        }
        .footer__logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .footer__logo-text-group {
          display: flex;
          flex-direction: column;
        }
        .footer__logo-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.35rem;
          font-weight: 800;
          color: white;
          line-height: 1.1;
        }
        .footer__logo-sub {
          font-size: 0.7rem;
          color: #00D4FF;
          font-weight: 600;
          letter-spacing: 0.05em;
        }
        .footer__tagline {
          color: #94A3B8;
          font-size: 0.875rem;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        .footer__meta-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: #64748B;
          margin-bottom: 1.5rem;
        }
        .footer__meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .meta-icon {
          font-size: 0.9rem;
        }
        .footer__socials-section {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer__socials-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #CBD5E1;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .footer__socials {
          display: flex;
          gap: 0.75rem;
        }
        .footer__social-link {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: #CBD5E1;
          transition: all 0.2s;
          text-decoration: none;
          position: relative;
        }
        .footer__social-link:hover {
          background: linear-gradient(135deg, rgba(108,99,255,0.25), rgba(0,212,255,0.25));
          border-color: rgba(0,212,255,0.4);
          color: #00D4FF;
          transform: translateY(-2px);
        }
        .social-tooltip {
          position: absolute;
          bottom: -28px;
          left: 50%;
          transform: translateX(-50%);
          background: #0D1117;
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.65rem;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .footer__social-link:hover .social-tooltip {
          opacity: 1;
        }
        .footer__links-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .footer__col-title {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #F8FAFC;
          margin-bottom: 1.25rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .footer__col-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .footer__col-link {
          font-size: 0.85rem;
          color: #64748B;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer__col-link:hover { color: #00D4FF; }
        .footer__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer__copy { font-size: 0.85rem; color: #64748B; }
        .footer__badges { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .footer__badge {
          padding: 4px 12px;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 999px;
          color: #94A3B8;
          background: rgba(255,255,255,0.02);
        }
        @media (max-width: 1024px) {
          .footer__top { grid-template-columns: 1fr; gap: 3rem; }
          .footer__links-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .footer__links-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
          .footer__bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </footer>
  );
}
