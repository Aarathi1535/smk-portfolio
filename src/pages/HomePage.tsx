import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { Skills } from '../components/Skills';
import { CredentialsSection } from '../components/CredentialsSection';
import { Contact } from '../components/Contact';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <ExperienceTimeline />
      <FeaturedProjects />
      <Skills />
      <CredentialsSection />
      <Contact />
    </>
  );
}
