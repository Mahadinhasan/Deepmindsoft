'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import RagdollPhysics3D from '@/components/physics/RagdollPhysics3D';

export default function TeamSection() {
  const { data } = useSiteData();
  const teamMembers = data.teamMembers || [];

  return (
    <section id="team" className="section-padding team-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Ragdoll Kinematics Physics */}
      <RagdollPhysics3D opacity={0.65} />

      {/* 3D background shapes */}
      <div className="team__3d-shape team__3d-shape-1" />
      <div className="team__3d-shape team__3d-shape-2" />
      <div className="team__glow" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Leadership & Engineering</div>
            <h2 className="section-title">
              Meet the Minds Behind <span className="gradient-text">deepmind soft</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              A passionate team of domain veterans, distributed systems architects, and creative technologists committed to engineering excellence.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="team__grid">
          {teamMembers.map((member: any, i: number) => (
            <ScrollReveal3D key={member.id} direction={i % 2 === 0 ? 'up' : 'zoom'} delay={0.08 * (i % 4)}>
              <div className="team-card glass-card team-card--3d">
                <div className="team-card__top">
                  <div className="team-card__avatar">
                    <span>{member.initials || 'DM'}</span>
                    <div className="team-card__avatar-ring" />
                  </div>
                  <div className="team-card__socials">
                    {member.email && (
                      <a href={`mailto:${member.email}`} className="team-social" aria-label={`${member.name} Email`}>✉️</a>
                    )}
                    {member.linkedin && member.linkedin !== '#' && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-social" aria-label={`${member.name} LinkedIn`}>in</a>
                    )}
                    {member.twitter && member.twitter !== '#' && (
                      <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="team-social" aria-label={`${member.name} Twitter`}>𝕏</a>
                    )}
                    {member.github && member.github !== '#' && (
                      <a href={member.github} target="_blank" rel="noopener noreferrer" className="team-social" aria-label={`${member.name} GitHub`}>gh</a>
                    )}
                  </div>
                </div>

                <div className="team-card__info">
                  {member.department && (
                    <span className="team-card__dept">{member.department}</span>
                  )}
                  <h3 className="team-card__name">{member.name}</h3>
                  <span className="team-card__role">{member.role}</span>
                  <p className="team-card__bio">{member.bio}</p>
                </div>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .team-3d-section {
          perspective: 1200px;
        }
        .team__glow {
          position: absolute;
          top: 30%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .team__3d-shape {
          position: absolute;
          border-radius: 16px;
          pointer-events: none;
        }
        .team__3d-shape-1 {
          width: 100px; height: 100px;
          top: 10%; right: 4%;
          border: 1.5px solid rgba(0,212,255,0.25);
          background: linear-gradient(135deg, rgba(0,212,255,0.05), transparent);
          animation: teamSpin3D 20s linear infinite;
        }
        .team__3d-shape-2 {
          width: 70px; height: 70px;
          bottom: 12%; left: 3%;
          border: 1.5px dashed rgba(255,107,157,0.25);
          animation: teamSpin3D 15s linear infinite reverse;
        }
        @keyframes teamSpin3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .team__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          perspective: 1000px;
        }
        .team-card {
          padding: 2rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          height: 100%;
        }
        .team-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .team-card--3d:hover {
          transform: translateY(-8px) rotateX(6deg) rotateY(-4deg) scale(1.02);
          border-color: rgba(108, 99, 255, 0.45);
          box-shadow: 0 20px 45px rgba(0,0,0,0.5), 0 0 25px rgba(108, 99, 255, 0.2);
        }
        .team-card__top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .team-card__avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.15rem;
          color: #ffffff;
          box-shadow: 0 4px 16px rgba(108, 99, 255, 0.4);
          position: relative;
          transition: transform 0.35s ease;
        }
        .team-card--3d:hover .team-card__avatar {
          transform: scale(1.15) translateZ(18px);
        }
        .team-card__avatar-ring {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1.5px dashed rgba(0,212,255,0.6);
          opacity: 0;
          transition: opacity 0.3s;
          animation: avatarRingSpin 6s linear infinite;
        }
        .team-card--3d:hover .team-card__avatar-ring {
          opacity: 1;
        }
        @keyframes avatarRingSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .team-card__socials {
          display: flex;
          gap: 0.5rem;
        }
        .team-social {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94A3B8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.2s;
        }
        .team-social:hover {
          background: rgba(108, 99, 255, 0.25);
          color: #00D4FF;
          border-color: rgba(0, 212, 255, 0.4);
          transform: translateY(-2px);
        }
        .team-card__dept {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #6C63FF;
          margin-bottom: 0.35rem;
        }
        .team-card__name {
          font-size: 1.2rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 0.25rem;
          color: #F8FAFC;
        }
        .team-card__role {
          display: inline-block;
          font-size: 0.82rem;
          color: #00D4FF;
          font-weight: 600;
          margin-bottom: 0.85rem;
        }
        .team-card__bio {
          font-size: 0.88rem;
          color: #94A3B8;
          line-height: 1.65;
        }
        @media (max-width: 1024px) {
          .team__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .team__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
