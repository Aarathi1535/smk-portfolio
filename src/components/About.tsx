import { Cpu, Database, Lock, Radar } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import './About.css';

const EXPERTISE_PILLARS = [
  {
    title: 'AI & LLM Applications',
    desc: 'LLM-powered workflows, AI document processing, structured JSON outputs, and automated answer-sheet evaluation.',
    tone: 'ai' as const,
    icon: Cpu,
  },
  {
    title: 'Python Backend Systems',
    desc: 'FastAPI, REST APIs, data extraction and validation pipelines, authentication, logging, and PDF reporting.',
    tone: 'ai' as const,
    icon: Database,
  },
  {
    title: 'AppSec & Cloud Security',
    desc: 'SAST, SCA/SBOM, secret scanning, IaC security checks, and AWS IAM / CloudTrail risk correlation.',
    tone: 'cyber' as const,
    icon: Lock,
  },
  {
    title: 'SOC, Network & 5G Security',
    desc: 'Unified log ingestion, YAML detection rules, MITRE ATT&CK mapping, and 5G architecture lab analysis.',
    tone: 'cyber' as const,
    icon: Radar,
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-index">01</span>
            <span>About Me</span>
          </span>
          <h2 className="section-title">
            Engineering intelligent applications and securing what runs underneath.
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            <p className="about-lead">
              I am an Integrated B.Tech–M.Tech Computer Science and Engineering (Cyber Security)
              student at National Forensic Sciences University, Gandhinagar.
            </p>
            <p>
              My work sits at the intersection of practical AI engineering and defensive
              security—building reliable Python backends and LLM workflows while analyzing how
              applications, cloud infrastructure, and networks behave under real-world risk.
            </p>
            <p>
              On the AI and backend side, I have built automated answer-sheet evaluation pipelines,
              document processing workflows, and RESTful applications with structured logging and
              reporting. On the security side, my hands-on focus spans application security,
              DevSecOps automation, AWS posture correlation, SOC log analysis, and 5G telecom
              security research.
            </p>
          </div>

          <aside className="edu-card" aria-label="Education">
            <h3 className="edu-heading">Education</h3>

            <div className="edu-primary">
              <p className="edu-period">{EDUCATION.university.period}</p>
              <h4 className="edu-institution">{EDUCATION.university.institution}</h4>
              <p className="edu-degree">{EDUCATION.university.degree}</p>
              <span className="edu-grade">{EDUCATION.university.grade}</span>
            </div>

            <div className="edu-secondary">
              <p className="edu-secondary-inst">{EDUCATION.school.institution}</p>
              <p className="edu-secondary-meta">
                {EDUCATION.school.degree} · {EDUCATION.school.period} · {EDUCATION.school.grade}
              </p>
            </div>
          </aside>
        </div>

        <div className="expertise-grid" aria-label="Core Focus Areas">
          {EXPERTISE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="expertise-card">
                <span className={`expertise-icon expertise-icon--${pillar.tone}`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="expertise-title">{pillar.title}</h3>
                <p className="expertise-desc">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
