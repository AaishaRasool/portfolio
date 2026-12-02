import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { ArrowUpRight } from './Icons';
import { useReveal } from './Reveal';

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const ref = useReveal<HTMLDivElement>(delay);

  return (
    <div ref={ref} className="reveal">
      <Link to={`/projects/${project.slug}`} className="project-card">
        <span className="project-card__index" aria-hidden="true">
          {project.index}
        </span>

        <div className="project-card__body">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__summary">{project.summary}</p>
        </div>

        <ul className="tag-list">
          {project.technologies.map((technology) => (
            <li key={technology} className="tag">
              {technology}
            </li>
          ))}
        </ul>

        <span className="project-card__cta">
          Read the case study
          <ArrowUpRight />
        </span>
      </Link>
    </div>
  );
}
