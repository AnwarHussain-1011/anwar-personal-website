import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-dl",
    title: "Artificial Intelligence & Deep Learning",
    description:
      "Core neural network architectures, multi-task optimization, imbalanced learning, and reproducible model evaluation.",
    skills: [
      { name: "PyTorch & TorchVision", evidence: "EMBRACE-MTL & SiameseCV (M.Sc. Thesis, PyTorch 2.5.1)" },
      { name: "TensorFlow & Keras", evidence: "L&T EduTech Internship & CV coursework" },
      { name: "ResNet-50 & Inception-ResNet-V2", evidence: "EMBRACE-MTL backbone & CV experiments" },
      { name: "U-Net & Multi-Scale Fusion", evidence: "C-MSFF + U-Net-style decoder in EMBRACE-MTL" },
      { name: "Multi-Task & Imbalanced Learning", evidence: "Compound WBCE + Dice + Focal + Lovász + Boundary losses" },
      { name: "Scikit-learn & Model Evaluation", evidence: "Codtech Internship, ROC-AUC, QWK, confusion analysis" },
    ],
  },
  {
    id: "cv-medical",
    title: "Computer Vision & Medical Image Analysis",
    description:
      "Pixel-level segmentation, object detection, morphological quantification, and clinical image processing.",
    skills: [
      { name: "OpenCV & Image Processing", evidence: "Embryo preprocessing, TLI overlays & AI Lab pipeline" },
      { name: "YOLOv12 / YOLO & SAHI", evidence: "Embryologist AI Assistant & CV specialization" },
      { name: "Semantic Segmentation", evidence: "Cytoplasmic fragmentation masks (Dice 0.781, IoU 0.677)" },
      { name: "Consistency & Weak Supervision", evidence: "SiameseCV V2 photometric cross-view learning" },
      { name: "Labelme & Cleanlab", evidence: "9,137-image annotation & automated text-pair cleaning" },
      { name: "Explainable & Spatial AI", evidence: "Spatially inspectable clinical masks & TAO XAI collaboration" },
    ],
  },
  {
    id: "vlm-genai",
    title: "Multimodal VLMs & Generative AI",
    description:
      "Vision-language interpretation, grounded retrieval-augmented generation, and AI workflow orchestration.",
    skills: [
      { name: "Vision-Language Models (BLIP)", evidence: "Embryologist AI Assistant (2025 Best AI Awards)" },
      { name: "Retrieval-Augmented Generation (RAG)", evidence: "Anwar AI grounded research assistant" },
      { name: "Explainable Clinical Reporting", evidence: "TLI frame-to-text generation & Shared Decision Making" },
      { name: "AWS AI Services (AIF-C01 Prep)", evidence: "TAO Digital Solutions AI collaboration & certification prep" },
    ],
  },
  {
    id: "swe-fullstack",
    title: "Software Engineering & Full-Stack Web",
    description:
      "Typed frontend interfaces, Python backend APIs, mobile REST integration, and desktop clinical tools.",
    skills: [
      { name: "Python (Proficient)", evidence: "Primary language across research, FastAPI, data & ML" },
      { name: "TypeScript & JavaScript", evidence: "CV skills & Next.js / React portfolio engineering" },
      { name: "FastAPI, Flask & Django", evidence: "Python web backends, REST APIs & portfolio backend" },
      { name: "React, Next.js & Tailwind CSS", evidence: "Responsive full-stack portfolio & web UIs" },
      { name: "Flutter & REST APIs", evidence: "C-DAC Mohali FutureSkills PRIME bootcamp (2026)" },
      { name: "PyQt5 Desktop Engineering", evidence: "Embryologist AI Assistant local clinical workstation" },
      { name: "C, C++ & Java", evidence: "GitHub Profile README & B.Tech transcript (OOP in C++, Java)" },
      { name: "HTML/CSS & Bootstrap", evidence: "Hypstuma Web Developer Internship" },
    ],
  },
  {
    id: "data-infra",
    title: "Data Analytics, Environments & Tools",
    description:
      "Data manipulation, BI reporting, GPU experimentation environments, and version-controlled delivery.",
    skills: [
      { name: "SQL & Database Management", evidence: "Codtech Data Science Internship & NTOU/B.Tech DBMS" },
      { name: "Pandas & NumPy", evidence: "Dataset curation, stratification & Excel clinical exports" },
      { name: "Tableau, Power BI & Excel (VBA)", evidence: "Data analytics stack documented on CV" },
      { name: "Python Simulation & System Modeling", evidence: "CV skills & quantitative modeling workflows" },
      { name: "Git / GitHub & Linux (Ubuntu)", evidence: "Daily research & RTX 2080 Ti training environment" },
      { name: "Docker & CI/CD", evidence: "Containerized portfolio & FastAPI deployment architecture" },
    ],
  },
];
