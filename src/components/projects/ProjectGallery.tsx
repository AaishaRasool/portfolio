import { useEffect, useRef, useState } from 'react';
import type { Project, Screenshot } from '../../data/projects';

const shotUrl = (src: string) => `${import.meta.env.BASE_URL}${src}`;

/**
 * Screenshot gallery — 2–4 frames per project at a consistent 16:10 ratio.
 * Real images open in a native <dialog> lightbox; missing images render a
 * clearly labelled placeholder naming exactly which capture to take.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const [active, setActive] = useState<Screenshot | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (active && !node.open) node.showModal();
    if (!active && node.open) node.close();
  }, [active]);

  return (
    <section aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="project-page__h2">
        Screenshots
      </h2>

      <div className="gallery">
        {project.screenshots.map((shot, position) => (
          <figure className="gallery__item" key={shot.caption}>
            {shot.src ? (
              <button
                type="button"
                className="gallery__zoom"
                onClick={() => setActive(shot)}
                aria-label={`View larger: ${shot.caption}`}
              >
                <span className="gallery__frame">
                  <img src={shotUrl(shot.src)} alt={shot.alt} loading="lazy" />
                </span>
              </button>
            ) : (
              <span
                className="gallery__frame gallery__frame--pending"
                role="img"
                aria-label={`Screenshot to be added: ${shot.caption}`}
              >
                <span className="gallery__pending-label">Screenshot to be added</span>
                <span className="gallery__pending-name">{shot.caption}</span>
              </span>
            )}

            <figcaption className="gallery__caption">
              <span className="gallery__number" aria-hidden="true">
                {String(position + 1).padStart(2, '0')}
              </span>
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className="gallery__dialog"
        ref={dialog}
        aria-label={active ? active.alt : 'Screenshot'}
        onClose={() => setActive(null)}
        onCancel={() => setActive(null)}
      >
        {active && (
          <>
            <img src={shotUrl(active.src)} alt={active.alt} />
            <div className="gallery__dialog-bar">
              <span>{active.caption}</span>
              <button type="button" className="gallery__dialog-close" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
