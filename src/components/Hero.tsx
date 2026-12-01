import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Fingerprint, Lock, Shield, User } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolio';
import './Hero.css';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          <div className="reveal">
            <div className="hero-lock-badge" aria-hidden="true">
              <Lock size={16} />
            </div>

            <p className="hero-greeting">I&apos;M {PERSONAL_INFO.name.toUpperCase()}</p>

            <h1 className="hero-headline">
              <span className="hero-title-outline">BUILDING INTELLIGENT</span>
              <br />
              <span className="hero-title-outline">SYSTEMS.</span>{' '}
              <span className="hero-title-solid">ENGINEERING</span>
              <br />
              <span className="hero-title-solid">THEM TO BE SECURE.</span>
            </h1>

            <div className="hero-bio-block">
              <p className="hero-role-sub">{PERSONAL_INFO.role}</p>
              <p className="hero-description">{PERSONAL_INFO.heroDescription}</p>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn btn-primary"
              >
                Explore Projects <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn btn-secondary"
              >
                Get in Touch
              </button>

              <div className="hero-text-links">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-text-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-text-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <figure className="hero-visual-stage reveal">
            <div className="hero-ornament-shield" aria-hidden="true">
              <span className="hex-shield-icon">
                <Shield size={16} />
              </span>
              <svg viewBox="0 0 100 80" className="dotted-loop-svg" fill="none">
                <path
                  d="M18 4 C 12 42, 48 62, 54 38 C 58 22, 34 24, 38 44 C 44 68, 80 70, 94 54"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="hero-ornament-pulse" aria-hidden="true">
              <Fingerprint size={18} />
            </div>

            <div className="hero-circle-backdrop">
              {!imgError ? (
                <img
                  src="/profile.jpg"
                  alt="Sai Mani Kumar Pemmanaboina"
                  className="hero-portrait-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero-portrait-fallback">
                  <User size={38} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span className="portrait-initials">{PERSONAL_INFO.shortName}</span>
                  <p className="portrait-hint">
                    Add your photo at <code>public/profile.jpg</code>
                  </p>
                </div>
              )}
            </div>

            <figcaption className="hero-portrait-caption">
              NFSU Gandhinagar · B.Tech–M.Tech ({EDUCATION.university.period})
            </figcaption>
          </figure>
        </div>

        <div className="hero-facts-bar" aria-label="Verified highlights">
          <div className="hero-fact-cell">
            <p className="hero-fact-val">914</p>
            <p className="hero-fact-label">Exam Instances (NextGen Eval)</p>
          </div>
          <div className="hero-fact-cell">
            <p className="hero-fact-val">98%</p>
            <p className="hero-fact-label">Evaluation Accuracy</p>
          </div>
          <div className="hero-fact-cell">
            <p className="hero-fact-val">West Zone 2nd</p>
            <p className="hero-fact-label">C-DAC BOSS OS Bug Bounty 2026</p>
          </div>
          <div className="hero-fact-cell">
            <p className="hero-fact-val">6</p>
            <p className="hero-fact-label">Security &amp; Cloud Certifications</p>
          </div>
        </div>
      </div>
    </section>
  );
}
