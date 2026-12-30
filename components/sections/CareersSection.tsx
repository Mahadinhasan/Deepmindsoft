'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import RagdollPhysics3D from '@/components/physics/RagdollPhysics3D';

export default function CareersSection() {
  const { data } = useSiteData();
  const jobListings = data.jobListings || [];
  const benefits = data.benefits || [];

  return (
    <section id="careers" className="section-padding careers-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Ragdoll Kinematics Physics */}
      <RagdollPhysics3D opacity={0.65} />

      <div className="careers__glow" />
      {/* 3D background shapes */}
      <div className="careers__3d-shape careers__3d-shape-1" />
      <div className="careers__3d-shape careers__3d-shape-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Careers in Bangladesh & Remote</div>
            <h2 className="section-title">
              Build the Future With <span className="gradient-text">deepmind soft</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Join our engineering team in Dhaka, Bangladesh (or work remotely in UTC+6). We're building software platforms that impact millions.
            </p>
          </div>
        </ScrollReveal3D>

        {/* Why Join Us Panel */}
        <ScrollReveal3D direction="up" delay={0.1}>
          <div className="why-join glass-card why-join--3d" style={{ marginBottom: '4rem' }}>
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
        </ScrollReveal3D>

        {/* Benefits Grid */}
        <div style={{ marginBottom: '4rem' }}>
          <ScrollReveal3D direction="up" delay={0.15}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2.5rem', color: 'var(--color-text)' }}>
              Perks & Compensation
            </h3>
          </ScrollReveal3D>

          <div className="benefits__grid">
            {benefits.map((b: any, i: number) => (
              <ScrollReveal3D key={b.title} direction={i % 3 === 0 ? 'left' : i % 3 === 1 ? 'up' : 'right'} delay={0.06 * (i % 3)}>
                <div className="benefit-card glass-card benefit-card--3d">
                  <span className="benefit-card__icon">{b.icon}</span>
                  <div>
                    <h4 className="benefit-card__title">{b.title}</h4>
                    <p className="benefit-card__desc">{b.desc}</p>
                  </div>
                </div>
              </ScrollReveal3D>
            ))}
          </div>
        </div>

        {/* Open Job Listings */}
        <div>
          <ScrollReveal3D direction="up" delay={0.2}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2.5rem', color: 'var(--color-text)' }}>
              Open Positions in Dhaka & Remote ({jobListings.length})
            </h3>
          </ScrollReveal3D>

          <div className="jobs__list">
            {jobListings.map((job: any, i: number) => (
              <ScrollReveal3D key={job.id} direction="up" delay={0.08 * i}>
                <div className="job-card glass-card job-card--3d">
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
                      {job.skills.map((skill: string) => (
                        <span key={skill} className="job-skill">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <a href="#contact" className="btn-secondary job-card__cta">
                    Apply Now
                  </a>
                </div>
              </ScrollReveal3D>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .careers-3d-section {
          perspective: 1200px;
        }
        .careers__glow {
          position: absolute;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 500px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .careers__3d-shape {
          position: absolute;
          border-radius: 16px;
          pointer-events: none;
        }
        .careers__3d-shape-1 {
          width: 100px; height: 100px;
          top: 15%; right: 4%;
          border: 1.5px solid rgba(108,99,255,0.25);
          background: linear-gradient(135deg, rgba(108,99,255,0.06), transparent);
          animation: careerSpin3D 22s linear infinite;
        }
        .careers__3d-shape-2 {
          width: 80px; height: 80px;
          bottom: 20%; left: 3%;
          border: 1.5px dashed rgba(0,212,255,0.25);
          animation: careerSpin3D 16s linear infinite reverse;
        }
        @keyframes careerSpin3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .why-join {
          padding: 3rem;
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.06) 0%, rgba(108, 99, 255, 0.04) 100%);
          border: 1px solid rgba(0, 212, 255, 0.25);
          border-radius: 24px;
          text-align: center;
        }
        .why-join--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s;
        }
        .why-join--3d:hover {
          transform: translateY(-6px) rotateX(2deg);
          box-shadow: 0 25px 60px rgba(0,0,0,0.4), 0 0 30px rgba(0,212,255,0.15);
        }
        .why-join__title {
          font-size: 1.6rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 1rem;
          color: #F8FAFC;
        }
        .why-join__desc {
          font-size: 0.95rem;
          color: #94A3B8;
          max-width: 720px;
          margin: 0 auto 1.75rem;
          line-height: 1.75;
        }
        .why-join__badges {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .why-join__pill {
          padding: 8px 18px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.82rem;
          font-weight: 600;
          color: #F8FAFC;
        }
        .benefits__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          perspective: 1000px;
        }
        .benefit-card {
          padding: 1.75rem;
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          height: 100%;
        }
        .benefit-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .benefit-card--3d:hover {
          transform: translateY(-6px) rotateX(6deg) scale(1.02);
          border-color: rgba(0, 212, 255, 0.4);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4), 0 0 20px rgba(0,212,255,0.12);
        }
        .benefit-card__icon {
          font-size: 2rem;
          flex-shrink: 0;
          transition: transform 0.3s;
        }
        .benefit-card--3d:hover .benefit-card__icon {
          transform: scale(1.2) translateZ(12px);
        }
        .benefit-card__title {
          font-size: 1.05rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 0.4rem;
          color: #F8FAFC;
        }
        .benefit-card__desc {
          font-size: 0.85rem;
          color: #94A3B8;
          line-height: 1.6;
        }
        .jobs__list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 900px;
          margin: 0 auto;
          perspective: 1000px;
        }
        .job-card {
          padding: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
        }
        .job-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s, border-color 0.3s;
        }
        .job-card--3d:hover {
          transform: translateY(-4px) scale(1.01);
          border-color: rgba(0, 212, 255, 0.45);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4), 0 0 20px rgba(0,212,255,0.15);
        }
        .job-card__info { display: flex; flex-direction: column; gap: 0.6rem; }
        .job-card__header { display: flex; align-items: center; gap: 1rem; }
        .job-card__title { font-size: 1.2rem; font-weight: 700; font-family: 'Space Grotesk', sans-serif; color: #F8FAFC; }
        .job-card__dept {
          font-size: 0.7rem; font-weight: 700; text-transform: uppercase;
          color: #00D4FF; background: rgba(0,212,255,0.1); padding: 3px 10px; border-radius: 999px;
        }
        .job-card__meta { display: flex; gap: 1.25rem; font-size: 0.8rem; color: #64748B; }
        .job-card__skills { display: flex; flex-wrap: wrap; gap: 6px; }
        .job-skill {
          font-size: 0.72rem; font-weight: 600; padding: 3px 10px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px; color: #94A3B8;
        }
        .job-card__cta {
          flex-shrink: 0;
          white-space: nowrap;
        }
        @media (max-width: 1024px) {
          .benefits__grid { grid-template-columns: 1fr; }
          .job-card { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </section>
  );
}
