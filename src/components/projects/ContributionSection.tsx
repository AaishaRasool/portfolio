import type { Project } from '../../data/projects';

/** My contribution — honest description of Aaisha's involvement. */
export function ContributionSection({ project }: { project: Project }) {
  return (
    <section aria-labelledby="contribution-title">
      <h2 id="contribution-title" className="project-page__h2">
        My contribution
      </h2>
      {project.contribution.map((paragraph) => (
        <p key={paragraph} className="project-page__text">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
