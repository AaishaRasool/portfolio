/**
 * All project content lives here, so the detail pages share one structure
 * and no page ever duplicates copy.
 *
 * Nothing on this site is invented: descriptions, features, technologies and
 * contribution notes were checked against each repository's README/source
 * before being written. Screenshots are left as empty `src` values (rendered
 * as labelled placeholders) until real captures are dropped into
 * `public/screenshots/`.
 */

export type Screenshot = {
  /** Path relative to `public/` — leave as '' to show a labelled placeholder. */
  src: string;
  /** Describes the image for screen readers. */
  alt: string;
  /** Short caption shown beneath the image. */
  caption: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Category line shown in the page header, e.g. "Python | Data Engineering". */
  category: string;
  /** Short professional description — header lead, card copy and meta description. */
  summary: string;
  /** Overview: what it does, the problem it addresses, its purpose. */
  overview: string[];
  /** 3–5 key features supported by the actual implementation. */
  features: string[];
  /** The application's workflow, in simple steps. */
  howItWorks: string[];
  /** Technologies actually used, displayed as badges and as an aside list. */
  technologies: string[];
  screenshots: Screenshot[];
  /** Honest description of Aaisha's involvement. */
  contribution: string[];
  /** GitHub repository URL — empty string when the repository is not public. */
  repo: string;
  /** Shown in place of a link when `repo` is empty. */
  repoNote?: string;
  /** Live deployment URL — rendered as an extra row in the Links card. */
  deployed?: string;
};

export const projects: Project[] = [
  {
    slug: 'ai-pdf-assistant',
    index: '01',
    title: 'AI Document Intelligence Assistant',
    category: 'Artificial Intelligence | Generative AI | RAG',
    summary:
      'An AI-powered document intelligence application designed to extract information from PDF documents and answer questions about their content using document processing, TF-IDF retrieval and retrieval-augmented generation with Google Gemini.',
    overview: [
      'The assistant lets users upload PDF documents and ask questions about their content — turning static documents into something you can converse with.',
      'Text is extracted with PyMuPDF and split into overlapping chunks; the chunks most relevant to the question are retrieved with TF-IDF and cosine similarity, then handed to Gemini to generate answers grounded in the document, with source references shown alongside.',
    ],
    features: [
      'PDF document upload, including multiple documents.',
      'Text extraction and overlapping-chunk processing with PyMuPDF.',
      'Relevant-passage retrieval using TF-IDF and cosine similarity.',
      'Gemini-generated answers grounded in the retrieved content.',
      'Source references (document names and page numbers) and a way to clear the indexed collection.',
    ],
    howItWorks: [
      'Upload PDF documents through the Streamlit interface.',
      'Extract the text and split it into overlapping chunks.',
      'Retrieve the chunks most relevant to the question using TF-IDF and cosine similarity.',
      'Send the retrieved context to Gemini.',
      'Generate an answer grounded in the uploaded documents, with source references displayed.',
    ],
    technologies: ['Python', 'Streamlit', 'PyMuPDF', 'Scikit-learn', 'Google GenAI', 'RAG'],
    screenshots: [
      {
        src: 'screenshots/ai-pdf-assistant-1.png',
        caption: 'PDF upload interface',
        alt: 'PDF upload interface of the AI Document Intelligence Assistant',
      },
      {
        src: 'screenshots/ai-pdf-assistant-2.png',
        caption: 'Document question-and-answer interface',
        alt: 'Question-and-answer interface for asking questions of an uploaded document',
      },
    ],
    contribution: [
      'I implemented the Streamlit interface, the PDF upload and text extraction, the lightweight retrieval step that selects the relevant passages, and the Gemini API integration that turns them into answers.',
      'The workflow stays intentionally simple — TF-IDF and cosine-similarity retrieval rather than a vector database or frameworks such as LangChain or LangGraph.',
    ],
    repo: 'https://github.com/AaishaRasool/AI-Document-Intelligence-Assistant',
    deployed: 'https://ai-document-intelligence-assistant-7bhn.onrender.com',
  },
  {
    slug: 'job-tracker',
    index: '02',
    title: 'Job Listings Tracker',
    category: 'Python | Data Engineering | Data Analytics',
    summary:
      'A Python-based job listings analytics application that fetches job listings from the Arbeitnow API, processes data using pandas, stores it in SQLite, and displays insights through a Streamlit dashboard.',
    overview: [
      'The Job Listings Tracker pulls job listings from the free Arbeitnow API and turns them into a clean, queryable dataset — addressing the problem of job data scattered across pages that is hard to compare or track over time.',
      'A modular Python pipeline fetches, cleans and stores the data in SQLite, and a Streamlit dashboard presents KPIs, trends and rankings so the stored data can be explored at a glance.',
    ],
    features: [
      'Job listing retrieval through REST API integration with the Arbeitnow API — no API key required.',
      'Data cleaning and de-duplication with pandas.',
      'SQLite storage with duplicate-safe inserts and ingest run logging.',
      'SQL-based data querying with parameterised, aggregated queries.',
      'Interactive Streamlit dashboard with KPIs, daily trends, top companies and top locations.',
    ],
    howItWorks: [
      'Fetch — download a page of listings from the Arbeitnow API with requests.',
      'Transform — clean the raw JSON with pandas: drop broken rows, convert timestamps, de-duplicate the batch.',
      'Store — insert the clean rows into SQLite, skipping anything already saved, and log every run.',
      'Display — the Streamlit app queries the database and shows KPIs, trends, top companies and locations.',
    ],
    technologies: ['Python', 'pandas', 'SQLite', 'SQL', 'Streamlit', 'REST API integration'],
    screenshots: [
      {
        src: 'screenshots/job-tracker-1.png',
        caption: 'Main Streamlit dashboard',
        alt: 'Main Streamlit dashboard of the Job Listings Tracker showing job listing KPIs',
      },
      {
        src: 'screenshots/job-tracker-2.png',
        caption: 'Job listings table',
        alt: 'Table of job listings retrieved and stored by the Job Listings Tracker',
      },
      {
        src: 'screenshots/job-tracker-3.png',
        caption: 'Analytics and summary charts',
        alt: 'Analytics and summary charts of the stored job listing data',
      },
    ],
    contribution: [
      "I built the project's data pipeline end to end: integrating the Arbeitnow API, extracting and transforming the responses with pandas, designing the SQLite storage and the SQL queries behind it, and developing the Streamlit dashboard that presents the results.",
    ],
    repo: 'https://github.com/AaishaRasool/Job-tracker',
    deployed: 'https://job-tracker-tojh.onrender.com',
  },
  {
    slug: 'socialpulse',
    index: '03',
    title: 'SocialPulse',
    category: 'Python | NLP | Machine Learning | Sentiment Analysis',
    summary:
      'An NLP-based sentiment and emotion analysis application that processes social media and review data using machine learning and transformer-based models.',
    overview: [
      'SocialPulse analyses text and user feedback with natural language processing — individual text inputs, YouTube comments, and Amazon product reviews — and classifies the sentiment behind them.',
      'Results are presented through visual analytics: sentiment distribution charts and summary statistics, so patterns in the feedback are easy to see.',
    ],
    features: [
      'YouTube comment analysis — retrieve and analyse comments from videos.',
      'Individual text analysis — classify single inputs by sentiment.',
      'Amazon product review analysis through the Unwrangle API, subject to valid API access and session cookies.',
      'Sentiment classification into positive, negative and neutral.',
      'Visual analytics — sentiment distribution charts and summary statistics.',
    ],
    howItWorks: [
      'Provide input: individual text, a YouTube video, or an Amazon product page.',
      'Retrieve the content — YouTube comments via the Google API client; Amazon reviews via the Unwrangle API (requires valid credentials).',
      'Process the text with NLP preprocessing.',
      'Classify sentiment with a transformer-based model (BERT).',
      'Display the results as charts and summary statistics.',
    ],
    technologies: [
      'Python',
      'NLP',
      'BERT / Transformers',
      'Streamlit',
      'APIs',
      'BeautifulSoup',
      'Data visualization',
    ],
    screenshots: [
      {
        src: 'screenshots/socialpulse-1.png',
        caption: 'Main application interface',
        alt: 'Main interface of the SocialPulse sentiment analysis application',
      },
      {
        src: 'screenshots/socialpulse-2.png',
        caption: 'Sentiment analysis results',
        alt: 'Sentiment analysis results produced by SocialPulse',
      },
      {
        src: 'screenshots/socialpulse-3.png',
        caption: 'Emotion analysis or visualization results',
        alt: 'Emotion analysis or sentiment visualisation results from SocialPulse',
      },
    ],
    contribution: [
      'This project built on earlier work and involved AI assistance rather than being created entirely on my own.',
      'My contribution focused on the sentiment analysis workflow — text processing, model-backed classification and the visualisation of results. The original Amazon integration, including its cookie/API-based approach, was preserved as it was and not rewritten.',
    ],
    repo: 'https://github.com/AaishaRasool/SocialPulse',
  },
  {
    slug: 'setup-file-generator',
    index: '04',
    title: 'Setup File Generator',
    category: 'Python | Desktop Application | Application Development',
    summary:
      'A Python desktop application developed to simplify software deployment and executable packaging. It includes a Tkinter interface, configuration persistence, directory selection, validation, executable generation using PyInstaller, and Windows service management.',
    overview: [
      'The Setup File Generator helps users configure and generate application setup packages through a graphical interface — addressing the repetitive manual work involved in preparing Windows application deployments.',
      'It brings directory selection, JSON-persisted configuration, Windows service and IIS control, input validation, and PyInstaller-based executable generation together in one desktop tool.',
    ],
    features: [
      'Desktop interface built with Python Tkinter.',
      'Directory browsing and configuration with JSON-based persistence.',
      'Windows service management using WMI, with IIS service control.',
      'Executable generation using PyInstaller.',
      'Input validation and error handling.',
    ],
    howItWorks: [
      'Open the Tkinter interface and browse to the application directories.',
      'Enter the configuration details, validated as you go.',
      'Persist the settings as JSON so they survive between runs.',
      'Manage Windows services (WMI) and IIS as part of the setup workflow.',
      'Generate the executable package with PyInstaller.',
    ],
    technologies: ['Python', 'Tkinter', 'PyInstaller', 'WMI', 'JSON', 'Windows'],
    screenshots: [
      {
        src: 'screenshots/setup-file-generator-1.png',
        caption: 'Main Tkinter application window',
        alt: 'Main window of the Setup File Generator Tkinter application',
      },
      {
        src: 'screenshots/setup-file-generator-2.png',
        caption: 'Configuration interface',
        alt: 'Configuration interface of the Setup File Generator',
      },
      {
        src: 'screenshots/setup-file-generator-3.png',
        caption: 'Application packaging or executable generation screen',
        alt: 'Executable generation screen of the Setup File Generator',
      },
    ],
    contribution: [
      'This project was completed as part of an application development internship at Jaaji Technologies, with guidance from a mentor — it was not developed independently as a production product.',
      'Within that guided task my work covered the Tkinter interface, directory browsing and configuration handling, the Windows service and IIS controls, input validation, and the PyInstaller packaging workflow.',
    ],
    repo: 'https://github.com/AaishaRasool/Setup-File-Generator',
  },
];

export function getProject(slug?: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Previous / next project in a loop around the list. */
export function adjacentProject(slug: string): { previous: Project; next: Project } {
  const found = projects.findIndex((project) => project.slug === slug);
  const index = found === -1 ? 0 : found;
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
