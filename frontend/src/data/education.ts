import type { CertificationOrTraining, EducationItem } from "@/types/portfolio";

export const EDUCATION: EducationItem[] = [
  {
    id: "ntut-phd",
    degree: "Doctor of Philosophy (Ph.D.)",
    field: "Electrical Engineering and Computer Science (International Student Special Program)",
    institution: "National Taipei University of Technology (NTUT / Taipei Tech)",
    country: "Taipei, Taiwan",
    period: "Fall 2026 – Present",
    status: "In Progress",
    notes:
      "Verified via official NTUT Student ID (電資學院外國學生專班) and Taiwan Resident Certificate issued August 2026. Specific dissertation topic and advisor details will be added once formalized.",
    coursework: [],
    sourceDoc: "NTUT-i_card.pdf, ARC_2027 (1).pdf",
  },
  {
    id: "ntou-msc",
    degree: "Master of Science (M.Sc.)",
    field: "International Master Program in Applied Artificial Intelligence",
    institution: "National Taiwan Ocean University (NTOU)",
    country: "Keelung, Taiwan",
    period: "September 2024 – June 2026",
    status: "Completed",
    gpaOrScore: "GPA 3.9 / 4.0 (Grade Average A, 29 Credits, Rank 3 / 3)",
    honors: [
      "NTOU Scholarship Holder (2024–2026) for academic excellence",
      "Thesis Grade: A (95 / 100 on Fall 2025/26 thesis evaluation)",
      "Excellent Award — 2025 Best AI Awards International Competition",
    ],
    thesisTitle:
      "Assessment of Cleavage-Stage Embryo Development Using Hetero Machine Learning Models",
    advisor: "Prof. Jung-Hua Wang (王榮華博士)",
    committee: ["Prof. Cheng-Yuan Liou", "Prof. Shaou-Gang Miaou"],
    coursework: [
      { name: "Machine Learning", code: "M1801T8K", credits: 3, grade: "A (85)" },
      { name: "Introduction to Machine Learning", code: "M670139F", credits: 3, grade: "A (90)" },
      { name: "Neural Networks", code: "M1801V94", credits: 3, grade: "A (87)" },
      { name: "Data Mining", code: "M5201N5J", credits: 3, grade: "A (89)" },
      { name: "Processors for Machine Learning", code: "M570139S", credits: 3, grade: "A (83)" },
      { name: "Reinforcement Learning", code: "M180157Z", credits: 3, grade: "A (82)" },
      { name: "AI in Biology and Medicine", code: "M18013R6", credits: 3, grade: "A (80)" },
      { name: "Artificial Intelligence of Things (AIoT)", code: "M18015NS", credits: 3, grade: "B (79)" },
      { name: "Academic Research Ethics", code: "M1801PPP", credits: 0, grade: "A (90)" },
      { name: "Master's Thesis", code: "M1812J25", credits: 3, grade: "A (95)" },
    ],
    sourceDoc: "NTOU_DD_11318004_en_0 (1).pdf, Transcript_NTOU.pdf, NTOU_TRANSCRIPT.pdf, Anwar_Thesis_Final_Version.pdf",
  },
  {
    id: "mgr-btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    institution: "Dr. M.G.R. Educational and Research Institute (Deemed to be University)",
    country: "Chennai, India",
    period: "2019 – May 2023",
    status: "Completed",
    gpaOrScore: "CGPA 8.12 / 10 (77.10%, 160 Credits — First Class with Distinction)",
    honors: [
      "First Class with Distinction (Conferred August 18, 2023)",
      "PMSSS Merit Scholarship (2019–2023) — AICTE, Government of India",
      "President, Computer Science Student Council & Class Representative",
      "Founder of student research & academic initiative ST-MIND",
      "1st Place, Digital India Week Quiz (2022)",
    ],
    thesisTitle: "AI-Based Interactive Student Educational Application (ST-MIND)",
    coursework: [
      { name: "Machine Learning", code: "BCS18E37", grade: "A" },
      { name: "Data Structures and Algorithms", code: "BIT18001", grade: "B / H (Lab)" },
      { name: "Database Management Systems", code: "BCS18004", grade: "A / S (Lab)" },
      { name: "Operating Systems & System Software", code: "BIT18002", grade: "A" },
      { name: "Data Warehousing and Data Mining", code: "BCS18010", grade: "S / A (Lab)" },
      { name: "Cloud Technology & Mobile App Development", code: "BIT18006 / BIT18L05", grade: "A / S (Lab)" },
      { name: "Computer Networks & Network Forensics", code: "BCS18007 / BCS18E19", grade: "S / A" },
      { name: "Basic Bioinformatics Lab", code: "BBT18OL4", grade: "S" },
    ],
    sourceDoc: "Degree BTech IT Anwar Hussain sofi (1).pdf, Transcript (1).pdf, Anwar_2026 (2).pdf",
  },
];

export const CERTIFICATIONS_AND_TRAINING: CertificationOrTraining[] = [
  {
    title: "2025 NCHU Semiconductor Summer School",
    issuer: "National Chung Hsing University (NCHU), Taiwan",
    date: "August 11 – August 22, 2025",
    details: [
      "Intensive 10-day program covering IC Design, Semiconductor Manufacturing, Materials, and Packaging & Testing.",
      "Hands-on laboratory sessions with Photomask Design, Scanning Electron Microscope (SEM), and Atomic Force Microscope (AFM).",
      "Technical lectures on Green Technology, Solar Cell Semiconductor Devices, and Future Semiconductor Technologies.",
    ],
  },
  {
    title: "Full-Stack Mobile App Development using Flutter & REST APIs",
    issuer: "C-DAC Mohali — FutureSkills PRIME (MeitY & NASSCOM, Govt. of India)",
    date: "2026",
    details: [
      "Completed hands-on bootcamp on Flutter mobile UI development integrated with REST APIs for backend connectivity.",
      "Built end-to-end mobile application architecture under India's FutureSkills PRIME digital skilling initiative.",
    ],
  },
  {
    title: "EF SET English Certificate — 69/100 (C1 Advanced)",
    issuer: "EF Standard English Test",
    date: "November 14, 2024",
    details: [
      "Overall: 69/100 (C1 Advanced CEFR).",
      "Section breakdown: Reading 80 (C2 Proficient), Writing 79 (C2 Proficient), Speaking 60 (B2 Upper Intermediate), Listening 55 (B2 Upper Intermediate).",
    ],
    verificationUrl: "https://cert.efset.org/aKmMq9",
  },
  {
    title: "AWS Certified AI Practitioner (AIF-C01)",
    issuer: "Amazon Web Services",
    date: "In Preparation (2026)",
    status: "In Progress",
    details: [
      "Actively preparing for AIF-C01 certification alongside AWS AI services work at TAO Digital Solutions.",
    ],
  },
  {
    title: "Python Pro Bootcamp & Data Science Specialization",
    issuer: "Udemy / Great Learning",
    date: "Completed",
    details: [
      "Completed Python Pro Bootcamp (Udemy) and Data Science Specialization (Great Learning) as documented on CV.",
    ],
  },
];
