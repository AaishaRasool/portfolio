import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { Work } from '../sections/Work';
import { About } from '../sections/About';
import { Experience } from '../sections/Experience';
import { Skills } from '../sections/Skills';
import { Contact } from '../sections/Contact';
import { scrollToSection } from '../lib/scroll';
import { usePageMeta } from '../lib/usePageMeta';
import { site } from '../data/site';

export function Home() {
  const [params] = useSearchParams();
  const target = params.get('s');

  usePageMeta(`${site.name} — ${site.role}`, site.intro);

  // Arriving from another route with ?s=work — scroll to that section.
  useEffect(() => {
    if (!target) return;
    const frame = requestAnimationFrame(() => scrollToSection(target));
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
