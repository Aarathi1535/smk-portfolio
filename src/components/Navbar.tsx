import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import './Navbar.css';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(location.pathname.startsWith('/projects') ? 'projects' : '');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="/" onClick={handleBrandClick} className="navbar-brand" aria-label="Home">
          <span>{PERSONAL_INFO.shortName}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`navbar-link ${activeSection === item.id ? 'is-active' : ''}`}
              style={{ background: 'none', border: 'none', padding: '0.25rem 0' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <div className="navbar-social-desktop">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-btn"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="btn btn-secondary navbar-cta"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="icon-btn navbar-menu-btn"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container">
            <nav className="mobile-drawer-links" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`mobile-drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                  style={{ background: 'none', borderLeft: 'none', borderRight: 'none', borderTop: 'none', textAlign: 'left' }}
                >
                  <span>{item.label}</span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>↗</span>
                </button>
              ))}
            </nav>

            <div className="mobile-drawer-social">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
