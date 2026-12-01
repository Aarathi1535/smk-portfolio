import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolio';
import { ProjectDetailLayout } from '../components/ProjectDetailLayout';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} | Sai Mani Kumar Pemmanaboina`;
    }
    return () => {
      document.title = 'Sai Mani Kumar Pemmanaboina | AI & Backend Developer · Cybersecurity Engineer';
    };
  }, [project]);

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="section-title">Project not found</h1>
          <p className="section-lead" style={{ marginBottom: '1.5rem' }}>
            The requested project route does not exist.
          </p>
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
        </div>
      </section>
    );
  }

  return <ProjectDetailLayout project={project} />;
}
