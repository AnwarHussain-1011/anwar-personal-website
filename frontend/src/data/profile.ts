import type { ReferenceContact, SocialLink, VisitorPathway } from "@/types/portfolio";

export const PROFILE = {
  name: "Anwar Hussain Sofi",
  chineseName: "蘇安華",
  initials: "AHS",
  primaryPositioning: "AI Engineer | Researcher | Applied Artificial Intelligence",
  headline: "Building Intelligent Systems Through Research and Engineering",
  subheadline:
    "Computer Vision · Medical Image Analysis · Deep Learning · Multimodal VLMs · Applied AI Systems",
  statement:
    "Building intelligent, scalable AI systems through rigorous research, advanced machine learning, computer vision, and production-grade software engineering.",
  bioShort:
    "Master's graduate in Applied Artificial Intelligence from National Taiwan Ocean University (GPA 3.9/4.0), currently pursuing PhD studies in Electrical Engineering and Computer Science at National Taipei University of Technology (NTUT) and contributing as a Junior Software Engineer (AI) Intern at TAO Digital Solutions. My work bridges spatially interpretable biomedical computer vision, multi-task learning, vision-language systems, and full-stack AI engineering.",
  location: "Keelung & Taipei, Taiwan",
  email: "sofianwar2001@gmail.com",
  phone: "+886-0903-813082",
  whatsapp: "+91 9103005922 (WhatsApp: 9103005922)",
  orcid: "0000-0003-1769-7396",
  availability:
    "Open to AI/ML Engineering roles, Computer Vision & Research Engineer positions, PhD research collaborations, and R&D opportunities.",
  outsideResearch: ["Photography", "Traveling", "Cooking"],
  motto: "Dream big, work hard, stay humble.",
  researchInterests: [
    "Computer Vision",
    "Image Processing",
    "Medical Image Analysis",
    "Deep Learning",
    "Multi-Task Learning",
    "Multimodal AI",
    "Vision-Language Models (VLMs)",
    "Large Language Models (LLMs)",
    "Generative AI",
    "Retrieval-Augmented Generation (RAG)",
    "Agentic AI",
    "Federated & Privacy-Preserving ML",
    "Imbalanced Learning",
    "AIoT & Edge Intelligence",
    "AI Systems Engineering",
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/AnwarHussain-1011",
    handle: "AnwarHussain-1011",
    kind: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anwar-hussain-sofi-b26a201a7/",
    handle: "anwar-hussain-sofi-b26a201a7",
    kind: "linkedin",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=2xVOXYoAAAAJ&hl=en",
    handle: "2xVOXYoAAAAJ",
    kind: "scholar",
  },
  {
    label: "DBLP",
    href: "https://dblp.org/pid/442/7759.html",
    handle: "pid/442/7759",
    kind: "dblp",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0003-1769-7396",
    handle: "0000-0003-1769-7396",
    kind: "orcid",
  },
  {
    label: "2025 Best AI Awards",
    href: "https://ai-center.ntou.edu.tw/2025BestAIAwardsResult",
    handle: "Excellent Award",
    kind: "award",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/anwarhussainsofi.anwarhussainsofi",
    handle: "anwarhussainsofi",
    kind: "facebook",
  },
  {
    label: "Email",
    href: "mailto:sofianwar2001@gmail.com",
    handle: "sofianwar2001@gmail.com",
    kind: "email",
  },
];

export const VISITOR_PATHWAYS: VisitorPathway[] = [
  {
    id: "recruiters",
    audience: "For Recruiters & Hiring Managers",
    headline: "Production AI, software engineering & measurable delivery",
    summary:
      "Review my AI engineering experience at TAO Digital Solutions and Codtech IT Solutions, full-stack technical skills, verified CV, and end-to-end engineering projects.",
    links: [
      { label: "Experience Timeline", href: "/experience" },
      { label: "Skills Matrix", href: "/skills" },
      { label: "View / Download CV", href: "/cv" },
    ],
  },
  {
    id: "professors",
    audience: "For Professors & PhD Supervisors",
    headline: "Rigorous methodology, ablations & clinical AI transparency",
    summary:
      "Inspect my M.Sc. thesis on cleavage-stage embryo assessment, EMBRACE-MTL & SiameseCV experimental formulations, multi-center IRB-approved studies, and publications.",
    links: [
      { label: "Research Studies", href: "/research" },
      { label: "Publications & Thesis", href: "/publications" },
      { label: "Academic Background", href: "/education" },
    ],
  },
  {
    id: "interviewers",
    audience: "For Technical Interviewers",
    headline: "Architectures, APIs, OpenCV pipelines & grounded RAG",
    summary:
      "Examine module-level neural network designs, FastAPI + Next.js system architecture, and live interactive demonstrations in the AI Laboratory and Anwar AI Assistant.",
    links: [
      { label: "AI Laboratory", href: "/demos" },
      { label: "Engineering Projects", href: "/projects" },
      { label: "Anwar AI Assistant", href: "/assistant" },
    ],
  },
  {
    id: "collaborators",
    audience: "For Research Collaborators",
    headline: "Open problems in medical CV, VLMs & privacy-preserving ML",
    summary:
      "Explore open research questions, limitations requiring external multi-center validation, and collaboration pathways across biomedical AI and multimodal systems.",
    links: [
      { label: "Research Philosophy", href: "/about" },
      { label: "EMBRACE-MTL Study", href: "/research/embrace-mtl" },
      { label: "Initiate Collaboration", href: "/contact" },
    ],
  },
];

export const REFERENCES: ReferenceContact[] = [
  {
    name: "Prof. Jung-Hua Wang (王榮華)",
    title: "Full Professor & Director, AI Research Center",
    department: "Department of Electrical Engineering",
    institution: "National Taiwan Ocean University (NTOU)",
    expertise: "Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision",
    email: "jhwang@mail.ntou.edu.tw",
  },
  {
    name: "Prof. Chin-Chun Chang",
    title: "Full Professor",
    department: "Department of Computer Science and Engineering",
    institution: "National Taiwan Ocean University (NTOU)",
    expertise: "Computer Vision and Machine Learning",
    email: "cvml@mail.ntou.edu.tw",
  },
];

export const AWARDS_AND_HIGHLIGHTS = [
  {
    year: "2025",
    title: "Excellent Award — Best AI Awards International Competition",
    organization: "National Taiwan Ocean University / International Competition",
    description:
      "Recognized for 'Embryologist AI Assistant: Interpretation of Reproductive Medical Images via Vision-Language Model (VLM)', integrating YOLO detection/segmentation, Cleanlab data cleaning, and BLIP semantic reporting.",
    link: "https://ai-center.ntou.edu.tw/2025BestAIAwardsResult",
  },
  {
    year: "2024–2026",
    title: "NTOU Graduate Scholarship",
    organization: "National Taiwan Ocean University, Taiwan",
    description:
      "Awarded for academic excellence during the International Master Program in Applied Artificial Intelligence (GPA 3.9/4.0, Grade Average A).",
  },
  {
    year: "2019–2023",
    title: "PMSSS Merit Scholarship (AICTE)",
    organization: "All India Council for Technical Education (Govt. of India)",
    description:
      "Fully funded merit scholarship supporting B.Tech in Information Technology (graduated First Class with Distinction, CGPA 8.12/10).",
  },
  {
    year: "2022",
    title: "1st Place — Digital India Week Quiz",
    organization: "Dr. M.G.R. Educational and Research Institute",
    description: "First place recognition during Digital India Week technical competition.",
  },
];
