import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import { ArrowLeft } from '../components/Icons';

export function NotFound() {
  usePageMeta('Page not found — Aaisha Ayaz');

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <p className="not-found__code">404</p>
        <h1 id="not-found-title" className="not-found__title">
          Page not <em>found</em>.
        </h1>
        <p className="not-found__text">
          The page you&apos;re looking for doesn&apos;t exist, or it has moved somewhere else.
        </p>
        <Link className="btn btn--primary" to="/">
          <ArrowLeft />
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
