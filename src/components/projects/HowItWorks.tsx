import type { Project } from '../../data/projects';

/** How it works — the application's workflow in simple, ordered steps. */
export function HowItWorks({ project }: { project: Project }) {
  return (
    <section aria-labelledby="how-title">
      <h2 id="how-title" className="project-page__h2">
        How it works
      </h2>
      <ol className="how-list">
        {project.howItWorks.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
