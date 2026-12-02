export type SkillGroup = {
  label: string;
  skills: string[];
};

/** Grouped for scanning — no proficiency bars, just clean categories. */
export const skillGroups: SkillGroup[] = [
  {
    label: 'Programming Languages',
    skills: ['Python', 'SQL', 'C', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    label: 'Data & Backend',
    skills: ['pandas', 'SQLite', 'SQL', 'REST API Integration'],
  },
  {
    label: 'AI & NLP',
    skills: ['NLP', 'BERT', 'Transformers', 'Embeddings', 'Retrieval-Augmented Generation (RAG)'],
  },
  {
    label: 'Frameworks & Application Development',
    skills: ['Streamlit', 'Tkinter', 'PyInstaller'],
  },
  {
    label: 'Tools & Design',
    skills: ['Git', 'GitHub', 'Figma'],
  },
];
