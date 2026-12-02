import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  /** Two-digit section number, e.g. "01". */
  index: string;
  label: string;
  title: ReactNode;
  lead?: string;
  /** Id of the heading, referenced by the section's aria-labelledby. */
  titleId?: string;
  className?: string;
};

/**
 * The editorial section header used across the home page:
 * number + label rule, large serif title, optional lead paragraph.
 */
export function SectionHeading({
  index,
  label,
  title,
  lead,
  titleId,
  className = '',
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-head${className ? ` ${className}` : ''}`.trim()}>
      <p className="section-head__eyebrow">
        <span className="section-head__index">{index}</span>
        <span className="section-head__rule" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2 id={titleId} className="section-head__title">
        {title}
      </h2>
      {lead ? <p className="section-head__lead">{lead}</p> : null}
    </Reveal>
  );
}
