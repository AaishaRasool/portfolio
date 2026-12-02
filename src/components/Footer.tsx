import { site } from '../data/site';
import { scrollToTop } from '../lib/scroll';
import { Reveal } from './Reveal';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <Reveal className="container footer__grid">
        <div>
          <p className="footer__mark">{site.name}</p>
          <p className="footer__tag">{site.headline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__links">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer noopener">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>Email</a>
            </li>
            <li>
              <a
                href={`${import.meta.env.BASE_URL}${site.cv.href}`}
                download={site.cv.filename}
              >
                CV
              </a>
            </li>
          </ul>
        </nav>
      </Reveal>

      <Reveal className="container footer__base" delay={80}>
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="footer__note">Designed &amp; built with care — React, Vite &amp; TypeScript.</p>
        <button type="button" className="footer__top" onClick={scrollToTop}>
          Back to top
        </button>
      </Reveal>
    </footer>
  );
}
