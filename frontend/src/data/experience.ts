import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tao-digital",
    role: "Junior Software Engineer (AI) – Intern",
    organization: "TAO Digital Solutions",
    location: "Taiwan / Remote",
    period: "October 2026 – Present",
    employmentType: "Internship",
    summary:
      "Developing and improving enterprise legacy modernization software and collaborating across cloud AI, computer vision, healthcare AI, and explainable AI initiatives.",
    responsibilities: [
      "Developed and enhanced the TAO Legacy Assessment Tool, including structured assessment workflows, risk scoring, analytical reporting, recommendations, and deployment documentation.",
      "Collaborated with the AI engineering team on AWS, computer vision, healthcare AI, and explainable AI (XAI) projects with rigorous result analysis and testing.",
      "Analyzing and restructuring existing software architectures to support modernization planning.",
      "Preparing for the AWS Certified AI Practitioner (AIF-C01) certification to deepen cloud generative AI deployment skills.",
    ],
    technologies: ["Python", "AWS AI Services", "Computer Vision", "Explainable AI", "Software Architecture", "Technical Documentation"],
    sourceDoc: "Anwar_2026 (2).pdf, Anwar_Sofi_Cover_Letter_ITRI.pdf",
  },
  {
    id: "ntou-research",
    role: "Graduate Researcher (M.Sc. Applied AI)",
    organization: "National Taiwan Ocean University — AI Research Center",
    location: "Keelung, Taiwan",
    period: "September 2024 – July 2026",
    employmentType: "Academic Research",
    summary:
      "Conducted two-center retrospective biomedical computer vision research under Prof. Jung-Hua Wang in collaboration with Taichung Veterans General Hospital and Chung Shan Medical University Hospital.",
    responsibilities: [
      "Designed and evaluated EMBRACE-MTL, a unified multi-task deep learning architecture for joint cytoplasmic-fragmentation segmentation, t2/t4 developmental-stage classification, and blastomere-symmetry grading across 9,137 embryo microscopy images.",
      "Developed SiameseCV (V1 & V2), a shared-weight paired-view consistency learning framework with weak interval supervision for interpretable fragmentation localization and continuous ratio estimation.",
      "Contributed Cleanlab data-cleaning pipelines and VLM integration to the award-winning Embryologist AI Assistant (BLIP + YOLO), earning the 2025 Best AI Awards Excellent Award.",
      "Executed controlled multi-task ablation studies (EXP1–EXP6), confusion matrix diagnostics, and reproducibility audits on RTX 2080 Ti / PyTorch 2.5.1 environments.",
    ],
    technologies: ["PyTorch", "ResNet-50", "U-Net Decoder", "OpenCV", "YOLO", "BLIP VLM", "Cleanlab", "Scikit-learn", "CUDA"],
    sourceDoc: "Anwar_Thesis_Final_Version.pdf, SiameseCV_Final_Submission_revised_tracked.docx, Golden_AI_Visionary.pptx",
  },
  {
    id: "codtech-ds",
    role: "Data Science Intern",
    organization: "Codtech IT Solutions Pvt. Ltd.",
    location: "India (Remote)",
    period: "April 2025 – August 2025",
    employmentType: "Internship",
    summary:
      "Built and deployed machine learning pipelines using Python and SQL to support data-driven business workflows.",
    responsibilities: [
      "Developed and deployed machine learning models using Python and SQL for structured business prediction problems.",
      "Implemented data preprocessing, feature cleaning, and model optimization pipelines.",
    ],
    technologies: ["Python", "SQL", "Scikit-learn", "Pandas", "Data Preprocessing"],
    sourceDoc: "Anwar_2026 (2).pdf",
  },
  {
    id: "lt-edutech",
    role: "Machine Learning Intern",
    organization: "L&T EduTech",
    location: "Chennai, India",
    period: "February 2023 – June 2023",
    employmentType: "Internship",
    summary:
      "Focused on neural networks, deep learning classifiers, dataset management, and real-time model evaluation.",
    responsibilities: [
      "Built and trained neural network and deep learning classifiers, strengthening algorithm development fundamentals.",
      "Performed dataset preparation, curation, and real-time model evaluation workflows.",
    ],
    technologies: ["Python", "Neural Networks", "Deep Learning", "TensorFlow", "Model Evaluation"],
    sourceDoc: "Anwar_2026 (2).pdf",
  },
  {
    id: "hypstuma",
    role: "Web Developer & Digital Marketing Intern",
    organization: "Hypstuma",
    location: "India",
    period: "March 2022 – June 2022",
    employmentType: "Internship",
    summary:
      "Designed, built, and deployed responsive web properties while managing end-to-end hosting and digital campaigns.",
    responsibilities: [
      "Designed and hosted responsive websites with HTML, CSS, Bootstrap, and backend web integration.",
      "Managed end-to-end deployment workflows and digital marketing execution.",
    ],
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "Web Deployment"],
    sourceDoc: "Anwar_2026 (2).pdf",
  },
];
