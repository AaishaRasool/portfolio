import { site } from '../data/site';
import { Reveal } from '../components/Reveal';
import { ScrollLink } from '../components/ScrollLink';
import { ArrowRight, DownloadIcon } from '../components/Icons';

const focusAreas = ['Python Development', 'Application Engineering', 'Intelligent Software'];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <Reveal className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            <span>{site.availability}</span>
          </Reveal>

          <Reveal className="hero__eyebrow" delay={60}>
            <span>{site.name}</span>
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            <span>Computer Science &amp; Engineering</span>
          </Reveal>

          <Reveal className="hero__title-wrap" delay={120}>
            <h1 id="hero-title" className="hero__title">
              Building practical software solutions with <em>Python</em>.
            </h1>
          </Reveal>

          <Reveal className="hero__intro" delay={200}>
            <p>{site.intro}</p>
          </Reveal>

          <Reveal className="hero__actions" delay={280}>
            <ScrollLink target="work" className="btn btn--primary">
              Explore My Work
              <ArrowRight />
            </ScrollLink>
            <a
              className="btn btn--ghost"
              href={`${import.meta.env.BASE_URL}${site.cv.href}`}
              download={site.cv.filename}
            >
              <DownloadIcon />
              Download CV
            </a>
            <ScrollLink target="contact" className="btn btn--quiet">
              Contact Me
            </ScrollLink>
          </Reveal>

          <Reveal className="hero__meta" delay={360}>
            <ul>
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="hero__portrait" delay={40}>
          <img
            src={`${import.meta.env.BASE_URL}portrait.png`}
            alt={`Portrait of ${site.name}`}
            width={960}
            height={1280}
            decoding="async"
          />
        </Reveal>
      </div>

      <div className="container hero__foot" aria-hidden="true">
        <span className="hero__scroll">Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
