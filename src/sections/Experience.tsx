import { experiences } from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';
import { useReveal } from '../components/Reveal';

function ExperienceItem({ experience }: { experience: (typeof experiences)[number] }) {
  const ref = useReveal<HTMLLIElement>();

  return (
    <li ref={ref} className="timeline__item reveal">
      <span className="timeline__marker" aria-hidden="true" />
      <div className="timeline__meta">
        <span className="timeline__period">{experience.period}</span>
        {experience.duration && (
          <span className="timeline__duration">{experience.duration}</span>
        )}
      </div>
      <div className="timeline__body">
        <h3 className="timeline__company">{experience.company}</h3>
        <p className="timeline__role">{experience.role}</p>
        <p className="timeline__note">{experience.note}</p>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section
      className="section"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeading
          titleId="experience-title"
          index="03"
          label="Experience"
          title={
            <>
              Where I&apos;ve <em>worked</em>.
            </>
          }
          lead="Professional experience to date."
        />

        <ol className="timeline">
          {experiences.map((experience) => (
            <ExperienceItem key={experience.company} experience={experience} />
          ))}
        </ol>
      </div>
    </section>
  );
}
