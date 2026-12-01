import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import './Footer.css';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-name">{PERSONAL_INFO.name}</p>
            <p className="footer-role">{PERSONAL_INFO.role}</p>
          </div>

          <div>
            <h3 className="footer-col-title">Project Case Studies</h3>
            <ul className="footer-list">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link to={`/projects/${project.slug}`} className="footer-link">
                    <span>{project.index}</span>
                    <span>{project.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Direct Channels</h3>
            <ul className="footer-list">
              <li>
                <a href={PERSONAL_INFO.emailHref} className="footer-link">
                  {PERSONAL_INFO.emailDisplay}
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.phoneHref} className="footer-link">
                  {PERSONAL_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
          <button type="button" onClick={scrollToTop} className="back-to-top">
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
