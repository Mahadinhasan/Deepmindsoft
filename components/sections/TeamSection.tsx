'use client';
import { useSiteData } from '@/lib/DataContext';

export default function TeamSection() {
  const { data } = useSiteData();
  const teamMembers = data.teamMembers || [];

  return (
    <section id="team" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Leadership & Engineering</div>
          <h2 className="section-title">
            Meet the Minds Behind <span className="gradient-text">deepmind soft</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A passionate team of domain veterans, distributed systems architects, and creative technologists committed to engineering excellence.
          </p>
        </div>

        <div className="team__grid">
          {teamMembers.map((member: any) => (
            <div key={member.id} className="team-card glass-card">
              <div className="team-card__top">
                <div className="team-card__avatar">
                  <span>{member.initials || 'DM'}</span>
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
          ))}
        </div>
      </div>

      <style jsx>{`
        .team__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .team-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s;
        }
        .team-card:hover {
          transform: translateY(-5px);
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 16px 40px rgba(108, 99, 255, 0.15);
        }
        .team-card__top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .team-card__avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
          color: #ffffff;
          box-shadow: 0 4px 16px rgba(108, 99, 255, 0.35);
        }
        .team-card__socials {
          display: flex;
          gap: 0.5rem;
        }
        .team-social {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94A3B8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.2s;
        }
        .team-social:hover {
          background: rgba(108, 99, 255, 0.2);
          color: #8B83FF;
          border-color: rgba(108, 99, 255, 0.4);
        }
        .team-card__dept {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #6C63FF;
          margin-bottom: 0.35rem;
        }
        .team-card__name {
          font-size: 1.15rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 0.25rem;
          color: #F8FAFC;
        }
        .team-card__role {
          display: inline-block;
          font-size: 0.8rem;
          color: #00D4FF;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }
        .team-card__bio {
          font-size: 0.85rem;
          color: #64748B;
          line-height: 1.6;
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
