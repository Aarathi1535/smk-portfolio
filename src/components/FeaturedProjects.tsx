import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, GitBranch } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import './FeaturedProjects.css';

type ProjectFilter = 'all' | 'ai' | 'appsec' | 'cloud-soc';

const FILTERS: Array<{ id: ProjectFilter; label: string }> = [
  { id: 'all', label: 'All (4)' },
  { id: 'ai', label: 'AI & Backend' },
  { id: 'appsec', label: 'AppSec & DevSecOps' },
  { id: 'cloud-soc', label: 'Cloud & SOC' },
];

export function FeaturedProjects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const nextGen = PROJECTS[0];
  const secureScan = PROJECTS[1];
  const cloudSecure = PROJECTS[2];
  const finSoc = PROJECTS[3];

  const showNextGen = filter === 'all' || filter === 'ai';
  const showSecureScan = filter === 'all' || filter === 'appsec';
  const showCloudSoc = filter === 'all' || filter === 'cloud-soc';

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-index">03</span>
              <span>Selected Systems</span>
            </span>
          </div>
          <div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-lead">
              AI evaluation pipelines, DevSecOps scanning infrastructure, cloud posture
              correlation, and security operations tooling—each built and documented end-to-end.
            </p>
          </div>
        </div>

        <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by domain">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`filter-tab ${filter === f.id ? 'is-active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-editorial">
          {/* 01: NextGen Eval (AI Accent & Pipeline) */}
          {showNextGen && <article className="project-ai-spread">
            <div>
              <div className="project-index-line">
                <span className="project-cat-ai">
                  {nextGen.index} · {nextGen.category}
                </span>
                <span className="project-badge-ai">Case Study · AI</span>
              </div>

              <h3 className="project-title-lg">
                <Link to={`/projects/${nextGen.slug}`} className="project-title-link">
                  {nextGen.name}
                </Link>
              </h3>
              <p className="project-subtitle">{nextGen.subtitle}</p>
              <p className="project-overview">{nextGen.overview}</p>

              {nextGen.metrics && (
                <div className="project-metrics-strip" aria-label="Verified System Metrics">
                  {nextGen.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="metric-val">{m.value}</p>
                      <p className="metric-label">{m.label}</p>
                      {m.context && <p className="metric-ctx">{m.context}</p>}
                    </div>
                  ))}
                </div>
              )}

              <div className="project-tags">
                {nextGen.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <Link to={`/projects/${nextGen.slug}`} className="btn btn-primary">
                  View Project Details <ArrowRight size={15} />
                </Link>
                {nextGen.externalLink && (
                  <a
                    href={nextGen.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <FileText size={15} />
                    <span>{nextGen.externalLink.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>

            <div>
              <ArchitectureDiagram project={nextGen} compact />
              <p className="figure-caption">
                FIG_01 // Two-stage PDF extraction &amp; Gemini LLM evaluation pipeline
              </p>
            </div>
          </article>}

          {/* 02: SecureScan (Cybersecurity Accent & Terminal Scan Motif) */}
          {showSecureScan && <article className="project-cyber-panel">
            <div>
              <div className="project-index-line">
                <span className="project-cat-cyber">
                  {secureScan.index} · {secureScan.category}
                </span>
                <span className="project-badge-cyber">Case Study · AppSec</span>
              </div>

              <h3 className="project-title-lg">
                <Link to={`/projects/${secureScan.slug}`} className="project-title-link">
                  {secureScan.name}
                </Link>
              </h3>
              <p className="project-subtitle">{secureScan.subtitle}</p>
              <p className="project-overview">{secureScan.overview}</p>

              <div className="project-tags">
                {secureScan.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <Link to={`/projects/${secureScan.slug}`} className="btn btn-primary">
                  Explore Project <ArrowRight size={15} />
                </Link>
                {secureScan.externalLink && (
                  <a
                    href={secureScan.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <GitBranch size={15} />
                    <span>{secureScan.externalLink.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>

            <div className="cyber-terminal" aria-label="SecureScan Pipeline Stages">
              <div className="cyber-terminal-bar">
                <span className="cyber-terminal-cmd">$ securescan --pipeline</span>
                <span>POLICY_GATES</span>
              </div>
              <div className="cyber-terminal-body">
                {secureScan.architectureStages.map((stage, idx) => (
                  <div key={stage.id} className="cyber-trace-row">
                    <span>{stage.title}</span>
                    <span className="cyber-trace-num">0{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>}

          {/* 03 & 04: CloudSecure & FinSOC */}
          {showCloudSoc && <div className="project-secondary-grid">
            {/* 03: CloudSecure */}
            <article className="project-topo-card">
              <div>
                <div className="project-index-line">
                  <span className="project-cat-cyber">
                    {cloudSecure.index} · {cloudSecure.category}
                  </span>
                  <span className="project-badge-cyber">Case Study · CloudSec</span>
                </div>

                <h3 className="project-title-md">
                  <Link to={`/projects/${cloudSecure.slug}`} className="project-title-link">
                    {cloudSecure.name}
                  </Link>
                </h3>
                <p className="project-subtitle">{cloudSecure.subtitle}</p>
                <p className="project-overview">{cloudSecure.overview}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div className="mini-flow-strip" aria-label="CloudSecure correlation flow">
                  <span>Terraform</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>Asset Map</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>IAM &amp; CloudTrail</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>Risk Report</span>
                </div>

                <div className="project-tags" style={{ marginBottom: 0 }}>
                  {cloudSecure.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link to={`/projects/${cloudSecure.slug}`} className="btn btn-secondary">
                    View Project Details <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>

            {/* 04: FinSOC */}
            <article className="project-topo-card">
              <div>
                <div className="project-index-line">
                  <span className="project-cat-cyber">
                    {finSoc.index} · {finSoc.category}
                  </span>
                  <span className="project-badge-cyber">Case Study · SOC</span>
                </div>

                <h3 className="project-title-md">
                  <Link to={`/projects/${finSoc.slug}`} className="project-title-link">
                    {finSoc.name}
                  </Link>
                </h3>
                <p className="project-subtitle">{finSoc.subtitle}</p>
                <p className="project-overview">{finSoc.overview}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div className="mini-flow-strip" aria-label="FinSOC detection flow">
                  <span>Sysmon / Suricata</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>SQLite</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>YAML Rules</span>
                  <span className="mini-flow-arrow">→</span>
                  <span>MITRE ATT&amp;CK</span>
                </div>

                <div className="project-tags" style={{ marginBottom: 0 }}>
                  {finSoc.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link to={`/projects/${finSoc.slug}`} className="btn btn-secondary">
                    View Project Details <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          </div>}
        </div>
      </div>
    </section>
  );
}
