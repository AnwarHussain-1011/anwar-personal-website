export type VisitorPathway = {
  id: string;
  audience: string;
  headline: string;
  summary: string;
  links: { label: string; href: string }[];
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  kind: "github" | "linkedin" | "scholar" | "dblp" | "orcid" | "facebook" | "email" | "award";
};

export type ReferenceContact = {
  name: string;
  title: string;
  department: string;
  institution: string;
  expertise: string;
  email: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  sourceDoc: string;
};

export type CourseItem = {
  name: string;
  code?: string;
  credits?: number;
  grade?: string;
};

export type EducationItem = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  country: string;
  period: string;
  status: "Completed" | "In Progress";
  gpaOrScore?: string;
  honors?: string[];
  thesisTitle?: string;
  advisor?: string;
  committee?: string[];
  coursework: CourseItem[];
  notes?: string;
  sourceDoc: string;
};

export type CertificationOrTraining = {
  title: string;
  issuer: string;
  date: string;
  details: string[];
  verificationUrl?: string;
  status?: string;
};

export type ResearchThemeId =
  | "computer-vision-medical-ai"
  | "multimodal-vlm"
  | "generative-llm-rag"
  | "federated-privacy-ai";

export type ResearchStatus =
  | "Published"
  | "Completed Thesis"
  | "Manuscript Submitted / Preprint"
  | "Manuscript Revised"
  | "Award-Winning Prototype"
  | "Proposed Direction";

export type MetricEntry = {
  label: string;
  value: string;
  context?: string;
};

export type AblationRow = {
  config: string;
  description: string;
  dice: number | null;
  iou: number | null;
  stageAcc: number | null;
  stageF1: number | null;
  symBalAcc: number | null;
  symMacroF1: number | null;
  qwk: number | null;
  note?: string;
};

export type SiameseComparisonRow = {
  configuration: string;
  design: string;
  dice: number;
  iou: number;
  maeS: number | null;
  maeR: number | null;
  gradeAcc: number | null;
  threshold: number;
};

export type ResearchStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  theme: ResearchThemeId;
  status: ResearchStatus;
  timeframe: string;
  institution: string;
  doi?: string;
  headlineMetrics: MetricEntry[];
  overview: string;
  motivation: string;
  problemStatement: string;
  researchQuestions: string[];
  objectives: string[];
  relatedWorkGap: string;
  methodology: string[];
  architectureSummary: string[];
  datasetDescription: string[];
  experimentalSetup: string[];
  modelsAndAlgorithms: string[];
  evaluationMetrics: string[];
  experimentalResults: string[];
  ablationSummary?: string;
  ablationRows?: AblationRow[];
  siameseComparisonRows?: SiameseComparisonRow[];
  limitations: string[];
  contributions: string[];
  futureWork: string[];
  figures: { src: string; caption: string; alt: string }[];
  references: string[];
  tags: string[];
};

export type PublicationType = "Journal Article" | "Preprint / Manuscript" | "Master's Thesis";

export type PublicationItem = {
  id: string;
  year: string;
  title: string;
  authors: string;
  venue: string;
  type: PublicationType;
  status: string;
  doi?: string;
  issn?: string;
  pages?: string;
  abstract: string;
  researchTopic: string;
  externalUrl?: string;
  bibtex: string;
  verificationNote?: string;
};

export type ProjectCategory =
  | "Medical AI"
  | "Computer Vision"
  | "Vision-Language Models"
  | "AI Systems Engineering"
  | "Generative AI & RAG"
  | "Educational AI";

export type ProjectItem = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: string;
  timeframe: string;
  shortDescription: string;
  keyResults: string[];
  technologies: string[];
  repositoryUrl?: string;
  repositoryNote?: string;
  demoUrl?: string;
  image?: string;
  overview: string;
  problem: string;
  motivation: string;
  architecture: string[];
  dataset: string;
  preprocessing: string;
  modelSelection: string;
  trainingMethodology: string;
  evaluation: string;
  results: string[];
  implementation: string[];
  challenges: string[];
  limitations: string[];
  futureImprovements: string[];
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: { name: string; evidence: string }[];
};
