import type { Project } from '../../data/projects';

/** Key features — 3–6 supported capabilities as clean cards. */
export function ProjectFeatures({ project }: { project: Project }) {
  return (
    <section aria-labelledby="features-title">
      <h2 id="features-title" className="project-page__h2">
        Key features
      </h2>
      <ul className="feature-grid">
        {project.features.map((feature, position) => (
          <li key={feature} className="feature-card">
            <span className="feature-card__index" aria-hidden="true">
              {String(position + 1).padStart(2, '0')}
            </span>
            <span className="feature-card__text">{feature}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
