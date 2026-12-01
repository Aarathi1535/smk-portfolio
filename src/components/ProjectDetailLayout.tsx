import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, GitBranch, Lock } from 'lucide-react';
import { ProjectData, PROJECTS } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import './ProjectDetailLayout.css';

interface ProjectDetailLayoutProps {
  project: ProjectData;
}

export function ProjectDetailLayout({ project }: ProjectDetailLayoutProps) {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];
  const domainTone = project.slug === 'nextgen-eval' ? 'ai' : 'cyber';

  return (
    <article
      className="detail-page"
      style={
        domainTone === 'cyber'
          ? ({
              '--accent': 'var(--cyber-accent)',
              '--accent-hover': 'var(--cyber-accent-hover)',
              '--accent-subtle': 'var(--cyber-subtle)',
              '--accent-border': 'var(--cyber-border)',
            } as React.CSSProperties)
          : undefined
      }
    >
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {project.name}
          </span>
        </nav>

        <header className="detail-header">
          <p className="detail-category">
            {project.index} · {project.category}
          </p>
          <h1 className="detail-title">{project.name}</h1>
          <p className="detail-subtitle">{project.subtitle}</p>
          <p className="detail-overview">{project.overview}</p>

          <div className="detail-header-actions">
            <Link to="/#projects" className="btn btn-ghost">
              <ArrowLeft size={15} />
              <span>Back to Projects</span>
            </Link>

            {project.externalLink ? (
              <a
                href={project.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {project.externalLink.type === 'documentation' ? (
                  <FileText size={15} />
                ) : (
                  <GitBranch size={15} />
                )}
                <span>{project.externalLink.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <span className="detail-private-note">
                <Lock size={13} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }} />
                Public repository not currently published
              </span>
            )}
          </div>
        </header>

        {project.metrics && project.metrics.length > 0 && (
          <section className="detail-metrics" aria-label="Verified Results">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="detail-metric-card">
                <p className="detail-metric-val">{metric.value}</p>
                <p className="detail-metric-label">{metric.label}</p>
                {metric.context && <p className="detail-metric-ctx">{metric.context}</p>}
              </div>
            ))}
          </section>
        )}

        <section className="detail-grid" aria-label="Problem Statement">
          <h2 className="detail-section-label">01 // Why I Built It</h2>
          <p className="detail-prose">{project.problemStatement}</p>
        </section>

        <section className="detail-grid" aria-label="Technical Approach">
          <h2 className="detail-section-label">02 // How I Built It</h2>
          <p className="detail-prose">{project.technicalApproach}</p>
        </section>

        <section className="detail-arch-block" aria-label="Technical Architecture">
          <div className="detail-arch-head">
            <h2 className="detail-arch-title">03 // System Architecture</h2>
            <p className="detail-arch-sub">{project.architectureSummary}</p>
          </div>
          <ArchitectureDiagram project={project} />
        </section>

        <section className="detail-grid" aria-label="Implementation Details">
          <h2 className="detail-section-label">04 // Implementation</h2>
          <ul className="detail-list">
            {project.implementationDetails.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="detail-grid" aria-label="Key Capabilities">
          <h2 className="detail-section-label">05 // Capabilities</h2>
          <ul className="detail-list">
            {project.capabilities.map((cap) => (
              <li key={cap}>{cap}</li>
            ))}
          </ul>
        </section>

        <section className="detail-grid" aria-label="Technology Stack">
          <h2 className="detail-section-label">06 // Technologies Used</h2>
          <div className="detail-tech-list">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <nav className="detail-pager" aria-label="Project Navigation">
          <Link to={`/projects/${prevProject.slug}`} className="pager-link">
            <span className="pager-dir">
              <ArrowLeft size={13} /> Previous Project
            </span>
            <span className="pager-name">
              {prevProject.index} · {prevProject.name}
            </span>
          </Link>

          <Link to={`/projects/${nextProject.slug}`} className="pager-link pager-link--next">
            <span className="pager-dir">
              Next Project <ArrowRight size={13} />
            </span>
            <span className="pager-name">
              {nextProject.index} · {nextProject.name}
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
