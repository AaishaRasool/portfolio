import { skillGroups } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export function Skills() {
  return (
    <section className="section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          titleId="skills-title"
          index="04"
          label="Skills"
          title={
            <>
              The tools I <em>reach for</em>.
            </>
          }
          lead="Grouped by where they sit in the workflow — languages, data and backend, AI and NLP, application frameworks, and the tools around them."
        />

        <div className="skills__groups">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-group" key={group.label} delay={index * 70}>
              <h3 className="skill-group__label">{group.label}</h3>
              <ul className="skill-group__list">
                {group.skills.map((skill) => (
                  <li key={skill} className="skill">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
