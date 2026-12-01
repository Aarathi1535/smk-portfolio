import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import './ExperienceTimeline.css';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-index">02</span>
            <span>Experience</span>
          </span>
          <h2 className="section-title">Where I have worked and researched.</h2>
        </div>

        <div className="exp-grid">
          {EXPERIENCE.map((item) => (
            <article key={`${item.role}-${item.period}`} className="exp-card">
              <div className="exp-card-top">
                <p className="exp-period">{item.period}</p>
                <p className="exp-location">{item.location}</p>
              </div>

              <div>
                <h3 className="exp-role">{item.role}</h3>
                <p className="exp-org">
                  {item.organizationUrl ? (
                    <a
                      href={item.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-org-link"
                    >
                      <span>{item.organization}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    item.organization
                  )}
                </p>
              </div>

              <ul className="exp-bullets">
                {item.responsibilities.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
