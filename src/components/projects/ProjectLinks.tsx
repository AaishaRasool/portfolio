import type { Project } from '../../data/projects';

/**
 * Project links card — repository link when it is public, an honest
 * "access available upon request" note when it is private, plus a live
 * deployment row when the project is deployed. Every row uses the same
 * `.meta-card__links` anchor markup — no new button styles.
 */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <h2 className="meta-card__title">Links</h2>
      <ul className="meta-card__links">
        <li>
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noreferrer noopener">
              <span>Repository</span>
              <span>GitHub</span>
            </a>
          ) : (
            <span className="meta-card__pending">
              <span>Repository</span>
              <span>Private</span>
            </span>
          )}
        </li>

        {project.deployed && (
          <li>
            <a href={project.deployed} target="_blank" rel="noreferrer noopener">
              <span>Live site</span>
              <span>Render</span>
            </a>
          </li>
        )}
      </ul>

      {!project.repo && project.repoNote && (
        <p className="meta-card__note">{project.repoNote}</p>
      )}
    </>
  );
}
