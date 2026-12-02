import { Link, Navigate, useParams } from 'react-router-dom';
import { adjacentProject, getProject } from '../data/projects';
import { usePageMeta } from '../lib/usePageMeta';
import { Reveal, useReveal } from '../components/Reveal';
import { ArrowLeft, ArrowRight } from '../components/Icons';
import { ProjectHeader } from '../components/projects/ProjectHeader';
import { ProjectOverview } from '../components/projects/ProjectOverview';
import { ProjectFeatures } from '../components/projects/ProjectFeatures';
import { HowItWorks } from '../components/projects/HowItWorks';
import { ProjectGallery } from '../components/projects/ProjectGallery';
import { ContributionSection } from '../components/projects/ContributionSection';
import { ProjectLinks } from '../components/projects/ProjectLinks';
import { TechnologyList } from '../components/projects/TechnologyList';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const { previous, next } = adjacentProject(slug ?? '');
  const pagerRef = useReveal<HTMLElement>(60);

  usePageMeta(
    project ? `${project.title} — Aaisha Ayaz` : 'Project — Aaisha Ayaz',
    project?.summary,
  );

  if (!project) return <Navigate to="/not-found" replace />;

  return (
    <article className="project-page">
      <header className="project-page__header">
        <div className="container">
          <Reveal className="project-page__head">
            <Link className="back-link" to="/?s=work">
              <ArrowLeft />
              All projects
            </Link>

            <ProjectHeader project={project} />
          </Reveal>
        </div>
      </header>

      <div className="container project-page__grid">
        <div className="project-page__main">
          <Reveal>
            <ProjectOverview project={project} />
          </Reveal>

          <Reveal delay={60}>
            <ProjectFeatures project={project} />
          </Reveal>

          <Reveal delay={60}>
            <HowItWorks project={project} />
          </Reveal>

          <Reveal delay={60}>
            <ProjectGallery project={project} />
          </Reveal>

          <Reveal delay={60}>
            <ContributionSection project={project} />
          </Reveal>
        </div>

        <aside className="project-page__aside">
          <Reveal className="meta-card">
            <h2 className="meta-card__title">Technologies</h2>
            <TechnologyList items={project.technologies} variant="list" />
          </Reveal>

          <Reveal className="meta-card" delay={80}>
            <ProjectLinks project={project} />
          </Reveal>
        </aside>
      </div>

      <nav
        ref={pagerRef}
        className="project-page__pager container reveal"
        aria-label="More projects"
      >
        <Link className="pager-link pager-link--previous" to={`/projects/${previous.slug}`}>
          <ArrowLeft />
          <span>
            <span className="pager-link__label">Previous</span>
            <span className="pager-link__title">{previous.title}</span>
          </span>
        </Link>
        <Link className="pager-link pager-link--next" to={`/projects/${next.slug}`}>
          <span>
            <span className="pager-link__label">Next</span>
            <span className="pager-link__title">{next.title}</span>
          </span>
          <ArrowRight />
        </Link>
      </nav>
    </article>
  );
}
