import { site } from '../data/site';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const facts: Array<{ label: string; value: string }> = [
  { label: 'Education', value: 'Computer Science & Engineering' },
  { label: 'Focus', value: 'Python, backend engineering, intelligent software' },
  { label: 'Practice', value: 'Data processing, desktop applications, NLP, AI document tools' },
  {
    label: 'Open to',
    value: 'Software development roles — available for opportunities in the UAE',
  },
  { label: 'Location', value: site.location },
];

export function About() {
  return (
    <section className="section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container about__grid">
        <SectionHeading
          titleId="about-title"
          index="02"
          label="About"
          title={
            <>
              A graduate who likes to <em>build</em>.
            </>
          }
        />

        <div className="about__body">
          <Reveal>
            <p className="about__lead">
              I&apos;m a Computer Science and Engineering graduate interested in Python
              development, backend engineering, and intelligent software applications.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p>
              Through academic projects and application development experience, I&apos;ve worked
              with Python, data processing, desktop application development, NLP, and AI-powered
              document tools.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p>
              I&apos;m continuously improving my development skills and looking for an opportunity
              to contribute to real-world software projects while growing as an engineer.
            </p>
          </Reveal>

          <Reveal className="about__facts" delay={220}>
            <dl>
              {facts.map((fact) => (
                <div key={fact.label} className="about__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
