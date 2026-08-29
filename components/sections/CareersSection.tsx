'use client';
import { useSiteData } from '@/lib/DataContext';

export default function CareersSection() {
  const { data } = useSiteData();
  const jobListings = data.jobListings || [];
  const benefits = data.benefits || [];

  return (
    <section id="careers" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative' }}>
      <div className="careers__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Careers in Bangladesh & Remote</div>
          <h2 className="section-title">
            Build the Future With <span className="gradient-text">deepmind soft</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Join our engineering team in Dhaka, Bangladesh (or work remotely in UTC+6). We're building software platforms that impact millions.
          </p>
        </div>

        {/* Why Join Us Panel */}
        <div className="why-join glass-card" style={{ marginBottom: '4rem' }}>
          <div className="why-join__content">
            <h3 className="why-join__title">Why Build Your Career at deepmind soft?</h3>
            <p className="why-join__desc">
              At deepmind soft, you work with global enterprises and high-scale local platforms. We emphasize high engineering ownership, mentorship from industry veterans, zero corporate bureaucracy, and competitive compensation in BDT.
            </p>
            <div className="why-join__badges">
              <span className="why-join__pill">🚀 High-Growth Tech Pods</span>
              <span className="why-join__pill">🇧🇩 Dhaka Hybrid / Remote (UTC+6)</span>
              <span className="why-join__pill">💡 20% Innovation & Lab Time</span>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2rem', color: '#F8FAFC' }}>
            Perks & Compensation
          </h3>
          <div className="benefits__grid">
            {benefits.map((b) => (
              <div key={b.title} className="benefit-card glass-card">
                <span className="benefit-card__icon">{b.icon}</span>
                <div>
                  <h4 className="benefit-card__title">{b.title}</h4>
                  <p className="benefit-card__desc">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open Job Listings */}
        <div>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2rem', color: '#F8FAFC' }}>
            Open Positions in Dhaka & Remote ({jobListings.length})
          </h3>
          <div className="jobs__list">
            {jobListings.map((job) => (
              <div key={job.id} className="job-card glass-card">
                <div className="job-card__info">
                  <div className="job-card__header">
                    <h4 className="job-card__title">{job.title}</h4>
                    <span className="job-card__dept">{job.department}</span>
                  </div>
                  <div className="job-card__meta">
                    <span>📍 {job.location}</span>
                    <span>⏳ {job.type}</span>
                    <span>⭐ {job.experience}</span>
                  </div>
                  <div className="job-card__skills">
                    {job.skills.map((skill) => (
                      <span key={skill} className="job-skill">{skill}</span>
                    ))}
                  </div>
                </div>
                <a href="#contact" className="btn-secondary job-card__cta">
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .careers__glow {
          position: absolute;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .why-join {
          padding: 2.5rem;
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.06) 0%, rgba(108, 99, 255, 0.04) 100%);
          border: 1px solid rgba(0, 212, 255, 0.25);
          text-align: center;
        }
        .why-join__title {
          font-size: 1.5rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 1rem;
          color: #F8FAFC;
        }
        .why-join__desc {
          font-size: 0.95rem;
          color: #94A3B8;
          max-width: 720px;
          margin: 0 auto 1.5rem;
          line-height: 1.7;
        }
        .why-join__badges {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .why-join__pill {
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.8rem;
          font-weight: 600;
          color: #F8FAFC;
        }
        .benefits__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .benefit-card {
          padding: 1.5rem;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        .benefit-card__icon {
          font-size: 1.75rem;
          flex-shrink: 0;
        }
        .benefit-card__title {
          font-size: 0.95rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 0.25rem;
          color: #F8FAFC;
        }
        .benefit-card__desc {
          font-size: 0.8rem;
          color: #64748B;
          line-height: 1.5;
        }
        .jobs__list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 900px;
          margin: 0 auto;
        }
        .job-card {
          padding: 1.75rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          transition: transform 0.2s, border-color 0.2s;
        }
        .job-card:hover {
          transform: translateY(-2px);
          border-color: rgba(0, 212, 255, 0.35);
        }
        .job-card__info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }
        .job-card__header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .job-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .job-card__dept {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 2px 10px;
          background: rgba(0, 212, 255, 0.15);
          color: #00D4FF;
          border-radius: 999px;
          border: 1px solid rgba(0, 212, 255, 0.3);
        }
        .job-card__meta {
          display: flex;
          gap: 1.25rem;
          font-size: 0.8rem;
          color: #64748B;
          flex-wrap: wrap;
        }
        .job-card__skills {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 0.25rem;
        }
        .job-skill {
          font-size: 0.7rem;
          padding: 2px 8px;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.04);
          color: #94A3B8;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .job-card__cta {
          padding: 10px 22px;
          font-size: 0.85rem;
          white-space: nowrap;
        }
        @media (max-width: 1024px) {
          .benefits__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .job-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .benefits__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
