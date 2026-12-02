import type { Project } from '../../data/projects';

/** Overview — what the project does, the problem it addresses, how it works. */
export function ProjectOverview({ project }: { project: Project }) {
  return (
    <section aria-labelledby="overview-title">
      <h2 id="overview-title" className="project-page__h2">
        Overview
      </h2>
      {project.overview.map((paragraph) => (
        <p key={paragraph} className="project-page__text">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
