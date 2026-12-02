import type { Project } from '../../data/projects';
import { TechnologyList } from './TechnologyList';

/**
 * Project header — name, category, short description and the technology
 * highlights, sitting inside the existing `.project-page__header` shell.
 * The back link lives in the page itself so it stays above everything.
 */
export function ProjectHeader({ project }: { project: Project }) {
  return (
    <>
      <p className="project-page__eyebrow">
        <span className="project-page__index">{project.index}</span>
        <span className="project-page__rule" aria-hidden="true" />
        <span>Case study</span>
      </p>

      <h1 className="project-page__title">{project.title}</h1>
      <p className="project-page__lead">{project.summary}</p>
      <p className="project-page__category">{project.category}</p>

      <TechnologyList items={project.technologies} variant="tags" />
    </>
  );
}
