/**
 * Everything on the home page that is not a public project case study.
 * Facts come from the redesign brief, the old Hugo config and the project
 * READMEs. Anything unconfirmed is marked TODO(frendy).
 */
import type { ReadoutData } from "@/components/ui/Readout";

export const profile = {
  name: "Frendy Heng",
  role: "ML Engineer",
  location: "Indonesia",
  email: "hengfrendy@gmail.com",
  siteUrl: "https://friendotjava.github.io",
  github: "https://github.com/FrienDotJava",
  linkedin: "https://www.linkedin.com/in/frendy-heng/",
  cv: "/cv/Frendy-Heng-CV.pdf",
  repo: "https://github.com/FrienDotJava/friendotjava.github.io",
  photo: { src: "/images/frendy-heng.webp", width: 480, height: 600 },
} as const;

export const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  label: "ML ENGINEER · INDONESIA",
  headline:
    "I build ML systems for industrial operations and document‑heavy workflows, and I measure whether they work.",
  intro:
    "I am an AI and ML intern at PT Merak Chemicals Indonesia. I build RAG and agentic systems, drift detection on plant sensor data, computer vision for engineering drawings, and the MLOps pipelines that keep models running. I am open to ML Engineer roles.",
};

/** Verified numbers only. See the redesign brief, section 5. */
export const headlineReadouts: ReadoutData[] = [
  {
    value: "<1 day",
    label: "Time to acknowledge a machine fault, down from about 1 week",
    note: "Early Warning System, 20 machines",
  },
  {
    value: "2026",
    label: "Best Improvement Project award across Kalbe Group",
    note: "for the Early Warning System",
  },
  {
    value: "3.95",
    label: "GPA out of 4.00, B.Comp.Sc. Informatics",
    note: "Universitas Atma Jaya Yogyakarta",
  },
];

export type InternalProject = {
  title: string;
  role: string;
  approach: string;
  tags: string[];
};

/** PT Merak Chemicals Indonesia. Role and approach only: no data, numbers or document names. */
export const internalWork: InternalProject[] = [
  {
    title: "HR assistant and autonomous agent",
    role: "Project manager and AI engineer",
    approach:
      "An agentic RAG assistant that answers employee questions from HR documents and, through tool calls, from the employee database. Guardrails and masking keep sensitive data out of answers. I use query rewriting, multi-hop retrieval and reranking, and compare frontier and open models through LiteLLM and OpenRouter.",
    tags: ["Agentic RAG", "Tool calling", "LiteLLM", "Flask", "PostgreSQL"],
  },
  {
    title: "Early drift detection on reactor sensor tags",
    role: "Data scientist",
    approach:
      "Catch drift in reactor sensor tags before it reaches alarm limits. I study how each tag behaves, compare statistical drift methods, and built a web dashboard in React and Node.js that is designed to extend to other equipment.",
    tags: ["Time series", "Statistical tests", "React", "Node.js"],
  },
  {
    title: "P&ID text and symbol detection with document search",
    role: "Model selection and text detection",
    approach:
      "Detect text and symbols on P&ID engineering drawings, so that clicking a detected tag searches related documents. I choose the detection models and work on text detection accuracy, because search quality depends on it.",
    tags: ["Computer vision", "Text detection", "Document search"],
  },
];

export type Job = {
  role: string;
  org: string;
  url: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "AI and Machine Learning Intern",
    org: "PT Merak Chemicals Indonesia",
    url: "https://www.mcci-id.com/",
    start: "Sep 2026",
    end: "Present",
    points: [
      "Project manager and AI engineer for an internal HR assistant, in a team of 3 running 3 AI projects.",
      "Data scientist on early drift detection for reactor sensor tags, with a React and Node.js web dashboard built to extend to other equipment.",
      "Own model selection and text detection accuracy for a P&ID drawing search tool.",
    ],
  },
  {
    role: "IT Intern",
    org: "PT Kalbe Morinaga Indonesia",
    url: "https://kalbenutritionals.com/id/produk-kami/morinaga",
    start: "Aug 2025",
    end: "Aug 2026",
    points: [
      "Built an Early Warning System in Laravel that tracks machine current on 20 machines and sends WhatsApp alerts. Fault acknowledgment dropped from about 1 week to under 1 day.",
      "The system won Best Improvement Project across Kalbe Group in 2026.",
      "Built a Smart Maintenance System for maintenance scheduling, and fixed scheduler bugs, added pagination and a filtered dashboard in the Work Request module.",
    ],
  },
  {
    role: "Machine Learning and Data Science Code Reviewer",
    org: "Dicoding Indonesia",
    url: "https://www.dicoding.com/",
    start: "Mar 2025",
    end: "Jun 2026",
    points: [
      "Reviewed about 50 to 60 student ML and data science submissions a month.",
      "Wrote feedback on data processing, model implementation and code quality, checked against the course requirements.",
    ],
  },
  {
    role: "Assistant Lecturer",
    org: "Universitas Atma Jaya Yogyakarta",
    url: "https://www.uajy.ac.id/",
    start: "Aug 2023",
    end: "Jun 2026",
    points: [
      "Ran lab sessions for Calculus, Linear Algebra, Data Structures, Object-Oriented Programming and Machine Learning.",
      "Wrote practice modules and lab materials, and graded assignments.",
    ],
  },
];

export const about = {
  bio: [
    "I graduated in Informatics from Universitas Atma Jaya Yogyakarta in 2026.",
    "My work sits where ML meets plant floors and paperwork: sensor data, machine alerts, engineering drawings and regulations.",
    "Several of my projects run where data cannot leave the site, so I care about local models, guardrails and dashboards people actually open.",
    "I measure what I build and write down where it falls short. In my thesis, the translation scores looked strong on the training domain and dropped on an outside benchmark, and I reported both.",
    "I also taught lab sessions for three years and reviewed student ML projects for Dicoding.",
  ],
  education: {
    degree: "B.Comp.Sc. Informatics",
    school: "Universitas Atma Jaya Yogyakarta",
    years: "2022 to 2026",
    gpa: "3.95 / 4.00",
    notes: [
      "A grades in Machine Learning, Data Structures, Object-Oriented Programming and Database",
      "Programming Study Club",
      "University Student Choir",
    ],
  },
  skills: [
    { group: "Models and training", items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "XGBoost", "Optuna"] },
    { group: "LLM and RAG", items: ["LangChain", "LangGraph", "LiteLLM", "ChromaDB", "Rerankers", "RAGAS"] },
    {
      group: "MLOps and serving",
      items: ["MLflow", "DVC", "FastAPI", "Docker", "GitHub Actions", "Evidently AI", "Great Expectations"],
    },
    { group: "Data and monitoring", items: ["SQL", "PostgreSQL", "Streamlit"] },
    { group: "Other", items: ["Next.js", "React", "Node.js", "Laravel", "Node-RED", "Ollama", "GCP"] },
  ],
  certifications: [
    "DataCamp Professional Data Scientist",
    "DataCamp Associate Data Scientist",
    "Dicoding Deep Learning",
    "Dicoding Applied Machine Learning",
  ],
};
