export type Experience = {
  company: string;
  role: string;
  /** Date range shown as the primary line, e.g. "September 2025 – Present". */
  period: string;
  /** Optional secondary label — only shown when a real value exists. */
  duration?: string;
  note: string;
};

/**
 * Roles are kept exactly as supplied — no invented responsibilities or
 * dates. Roles are listed most recent first.
 */
export const experiences: Experience[] = [
  {
    company: 'C R Recruitment Partners',
    role: 'Recruitment Researcher',
    period: 'September 2025 – Present',
    note: 'Conduct candidate sourcing and recruitment research using LinkedIn and other sources. Responsibilities include identifying suitable candidates, collecting contact information and CVs, conducting cold calls, and following up with candidates regarding recruitment processes.',
  },
  {
    company: 'Jaaji Technologies',
    role: 'Application Development Intern',
    // TODO: replace with the actual internship dates once confirmed
    // (e.g. "March 2025 – June 2025"). Left generic rather than invented.
    period: 'Remote internship',
    duration: 'Approx. 3 months',
    note: 'Completed a remote application development internship focused on building a Python-based desktop application for software packaging and deployment, with mentor guidance — using Python, Tkinter, PyInstaller, WMI, JSON and Windows service management.',
  },
];
