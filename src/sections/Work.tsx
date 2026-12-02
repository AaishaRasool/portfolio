import { projects } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

export function Work() {
  return (
    <section className="section section--work" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          titleId="work-title"
          index="01"
          label="Selected work"
          title={
            <>
              Projects built with <em>intent</em>.
            </>
          }
          lead="Four projects spanning data analytics, desktop tooling, natural language processing and document intelligence."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} delay={index * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
