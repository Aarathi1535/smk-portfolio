import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import './Contact.css';

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-editorial">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-index">08</span>
              <span>Contact</span>
            </span>
            <h2 className="contact-heading">{PERSONAL_INFO.contactHeading}</h2>
            <p className="contact-desc">{PERSONAL_INFO.contactDescription}</p>
          </div>

          <div className="contact-channels">
            <a href={PERSONAL_INFO.emailHref} className="contact-row">
              <span className="contact-row-left">
                <Mail size={16} />
                <span className="contact-row-label">Email</span>
              </span>
              <span className="contact-row-val">{PERSONAL_INFO.emailDisplay}</span>
            </a>

            <a href={PERSONAL_INFO.phoneHref} className="contact-row">
              <span className="contact-row-left">
                <Phone size={16} />
                <span className="contact-row-label">Phone</span>
              </span>
              <span className="contact-row-val">{PERSONAL_INFO.phoneDisplay}</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="contact-row-left">
                <Linkedin size={16} />
                <span className="contact-row-label">LinkedIn</span>
              </span>
              <span className="contact-row-val">
                sai-mani-kumar-pemmanaboina <ArrowUpRight size={14} style={{ display: 'inline' }} />
              </span>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="contact-row-left">
                <Github size={16} />
                <span className="contact-row-label">GitHub</span>
              </span>
              <span className="contact-row-val">
                github.com/saimani21 <ArrowUpRight size={14} style={{ display: 'inline' }} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
