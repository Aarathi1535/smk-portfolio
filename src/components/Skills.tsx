import { SKILL_GROUPS } from '../data/portfolio';
import './Skills.css';

const DOMAIN_MAP = [
  {
    title: 'AI / ML',
    code: 'DOMAIN_01',
    tone: 'ai',
    categories: ['AI & LLM Engineering'],
  },
  {
    title: 'Backend & Data',
    code: 'DOMAIN_02',
    tone: 'ai',
    categories: ['Programming & Automation', 'Backend Development'],
  },
  {
    title: 'Cloud & DevOps',
    code: 'DOMAIN_03',
    tone: 'cyber',
    categories: ['Cloud & Infrastructure'],
  },
  {
    title: 'Cybersecurity',
    code: 'DOMAIN_04',
    tone: 'cyber',
    categories: [
      'Application Security & DevSecOps',
      'Network & Cloud Security',
      'SOC & Threat Detection',
      'Security Tools',
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-index">04</span>
              <span>Technical Stack</span>
            </span>
          </div>
          <div>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-lead">
              Organized across AI/ML, Backend &amp; Data, Cloud &amp; DevOps, and Cybersecurity.
            </p>
          </div>
        </div>

        <div className="skills-domains">
          {DOMAIN_MAP.map((domain) => {
            const groups = SKILL_GROUPS.filter((g) => domain.categories.includes(g.category));
            return (
              <div
                key={domain.title}
                className={`skill-domain-card skill-domain-card--${domain.tone}`}
              >
                <h3 className="skill-domain-title">
                  <span>{domain.title}</span>
                  <span className="skill-domain-code">{domain.code}</span>
                </h3>

                <div className="skill-subgroups">
                  {groups.map((group) => (
                    <div key={group.category}>
                      <h4 className="skills-cat">{group.category}</h4>
                      <div className="skills-tags">
                        {group.items.map((item) => (
                          <span key={item} className="tag">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
