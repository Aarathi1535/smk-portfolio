import { Award } from 'lucide-react';
import { ACHIEVEMENT, CERTIFICATIONS, LEADERSHIP_ACTIVITIES } from '../data/portfolio';
import './CredentialsSection.css';

export function CredentialsSection() {
  return (
    <>
      {/* Achievements */}
      <section id="achievements" className="section">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">05</span>
                <span>Recognition</span>
              </span>
            </div>
            <div>
              <h2 className="section-title">Achievements</h2>
            </div>
          </div>

          <div className="award-highlight">
            <p className="award-kicker">
              <Award size={15} />
              <span>2026</span>
            </p>
            <div>
              <h3 className="award-title">{ACHIEVEMENT.placement}</h3>
              <p className="award-event">{ACHIEVEMENT.event}</p>
            </div>
            <span className="award-domain">{ACHIEVEMENT.domain}</span>
          </div>
        </div>
      </section>

      {/* Certifications & Training */}
      <section id="certifications" className="section">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">06</span>
                <span>Credentials</span>
              </span>
            </div>
            <div>
              <h2 className="section-title">Certifications &amp; Training</h2>
            </div>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={`${cert.issuer}-${cert.title}`} className="cert-item">
                <p className="cert-title">{cert.title}</p>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Activities */}
      <section id="leadership" className="section">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-index">07</span>
                <span>Practice &amp; Service</span>
              </span>
            </div>
            <div>
              <h2 className="section-title">Leadership &amp; Activities</h2>
            </div>
          </div>

          <div className="leadership-grid">
            <div className="leadership-col">
              <h3 className="leadership-title">{LEADERSHIP_ACTIVITIES.ncc.title}</h3>
              <ul className="leadership-list">
                {LEADERSHIP_ACTIVITIES.ncc.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="leadership-col">
              <h3 className="leadership-title">{LEADERSHIP_ACTIVITIES.labs.title}</h3>
              <p className="leadership-desc">{LEADERSHIP_ACTIVITIES.labs.description}</p>
              <p className="leadership-platforms">
                {LEADERSHIP_ACTIVITIES.labs.platforms.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
