import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "embrace-mtl",
    title: "EMBRACE-MTL Embryo Assessment System",
    category: "Medical AI",
    status: "M.Sc. Thesis & Submitted Manuscript",
    timeframe: "2024 – 2026",
    shortDescription:
      "Unified PyTorch multi-task system performing cytoplasmic-fragmentation segmentation, t2/t4 developmental-stage classification, and 3-class blastomere-symmetry grading from a single 299×299 embryo image.",
    keyResults: [
      "Dice 0.781 & IoU 0.677 on 914 held-out test images",
      "99.5% t2/t4 stage accuracy (AUC 1.000)",
      "90.1% balanced symmetry accuracy (QWK 0.859)",
    ],
    technologies: ["PyTorch", "ResNet-50", "C-MSFF", "U-Net Decoder", "OpenCV", "CUDA", "Scikit-learn"],
    repositoryUrl: "https://github.com/AnwarHussain-1011",
    repositoryNote: "GitHub profile verified; specific repository link pending public release.",
    image: "/images/research/embrace-architecture.png",
    overview:
      "End-to-end multi-task medical computer vision system trained and validated across 9,137 cleavage-stage embryo microscopy images from two medical centers (TCVGH & CSMUH).",
    problem:
      "Single-task segmentation models ignore global developmental context, while image-level classifiers fail to localize sparse cytoplasmic fragments (~2.2% of pixels).",
    motivation:
      "Provide embryologists with spatially inspectable fragmentation masks alongside developmental-stage and symmetry predictions in a single forward pass.",
    architecture: [
      "Shared ImageNet-pretrained ResNet-50 encoder (S0, L1–L4)",
      "Concatenation-Based Multi-Scale Feature Fusion (C-MSFF) combining L2/L3/L4 at 38×38",
      "Group-Normalized refinement tower (4× 3×3 Conv) + skip-connected U-Net-style decoder",
      "Independent 2-d Stage head and 3-d Symmetry head on globally pooled L4 features",
    ],
    dataset: "9,137 annotated cleavage-stage embryo images (7,309 train / 914 val / 914 test) from TCVGH (500×500) and CSMUH (800×800).",
    preprocessing: "Standardized resizing to 299×299 RGB with ImageNet normalization and stratified 6-group stage×symmetry sampling.",
    modelSelection: "Compared EXP1–EXP6 systematically on identical splits; compact EXP1 delivered the strongest multi-task balance.",
    trainingMethodology: "100 epochs, AdamW (1e-4), Cosine Annealing, batch size 8, AMP, compound segmentation loss (WBCE + Dice + Focal + Lovász + 5×Boundary).",
    evaluation: "Held-out test evaluation using Dice, IoU, Accuracy, Macro-F1, ROC-AUC, Balanced Accuracy, and Quadratic Weighted Kappa.",
    results: [
      "Fragmentation Segmentation: Dice 0.781, IoU 0.677",
      "Stage Classification: Accuracy 0.995, Macro-F1 0.994, AUC 1.000 (586/587 t2; 325/327 t4)",
      "Symmetry Grading: Balanced Accuracy 0.901, Macro-F1 0.907, QWK 0.859",
    ],
    implementation: [
      "PyTorch 2.5.1 + TorchVision 0.20.1 on Ubuntu 22.04.5 (RTX 2080 Ti, CUDA 12.4)",
      "Labelme 6.3.1 pixel annotation workflow",
    ],
    challenges: [
      "Extreme pixel sparsity (~2.2% foreground) and low-contrast irregular fragment contours.",
      "Negative transfer when adding heavier auxiliary modules (EXP2–EXP6).",
    ],
    limitations: [
      "Retrospective internal two-center evaluation; requires independent external validation before clinical use.",
    ],
    futureImprovements: [
      "Integrate calibrated uncertainty maps and extend to time-lapse morphokinetic sequences.",
    ],
  },
  {
    slug: "embryologist-ai-assistant",
    title: "Embryologist AI Assistant (YOLO + Cleanlab + BLIP VLM)",
    category: "Vision-Language Models",
    status: "2025 Best AI Awards — Excellent Award",
    timeframe: "2025",
    shortDescription:
      "Local multimodal clinical AI desktop suite combining YOLO classifiers/segmenters, Cleanlab text-pair denoising, and BLIP VLM to generate explainable TLI embryo reports and Direct Cleavage alerts.",
    keyResults: [
      "Excellent Award — 2025 Best AI Awards International Competition",
      "4 interactive modes: Re-annotation, TLI Image, TLI Video, Auto Report",
      "On-premise execution preserving patient privacy",
    ],
    technologies: ["BLIP (VLM)", "YOLO", "Cleanlab", "OpenCV", "PyQt5", "Pandas", "Labelme"],
    repositoryUrl: "https://github.com/AnwarHussain-1011/Golden_AI_Visionary",
    repositoryNote: "Competition showcase verified at ai-center.ntou.edu.tw/2025BestAIAwardsResult.",
    image: "/images/projects/embryologist-vlm-ui.jpg",
    overview:
      "Team-built multimodal clinical decision-support workstation developed at NTOU AI Research Center to translate quantitative embryo detections into clear semantic summaries for embryologists and patients.",
    problem:
      "Commercial time-lapse systems provide opaque scalar scores without readable morphological rationale, increasing embryologist workload and limiting patient understanding.",
    motivation:
      "Enable Shared Decision Making (SDM) by pairing visual fragmentation/symmetry masks with fluent VLM narratives and automated Excel reporting.",
    architecture: [
      "YOLO classification & segmentation extract Dev stage, Frag ratio, and Sym metrics",
      "Automated rule-to-text generator + Cleanlab denoising filter (Anwar's documented contribution)",
      "BLIP Vision-Language Model fine-tuned with human-in-the-loop re-annotation",
      "PyQt5 desktop UI supporting TLI image/video scrubbing and Direct Cleavage (DC) alerts",
    ],
    dataset: "Hospital-provided Time-Lapse Imaging (TLI) embryo frames and sequences.",
    preprocessing: "YOLO mask extraction, ratio calculation, and Cleanlab filtering of noisy generated image–text pairs.",
    modelSelection: "YOLO for fast detection/segmentation paired with BLIP for semantic captioning.",
    trainingMethodology: "Two-stage self-enhancing VLM pipeline with label-correction feedback loop.",
    evaluation: "Evaluated by international jury at the 2025 Best AI Awards Competition (Excellent Award).",
    results: [
      "Awarded Excellent Award (2025 Best AI Awards International Competition).",
      "Automated extraction of cleavage timestamps, fragmentation level, symmetry grade, and Direct Cleavage alerts into Excel reports.",
    ],
    implementation: ["PyQt5 desktop UI, OpenCV overlays, Pandas/NumPy Excel export, local offline execution."],
    challenges: ["Noisy automatically generated image–text pairs mitigated via Cleanlab and interactive re-annotation UI."],
    limitations: ["Reverse Cleavage (RC) alerting and multi-hospital prospective validation remain future work."],
    futureImprovements: ["Add Reverse Cleavage (RC) detection and expand multi-clinic TLI validation."],
  },
  {
    slug: "intelligent-ivf-embryo-vlm-assessment",
    title: "Intelligent IVF Embryo Assessment Using Vision-Language Models (VLMs) and Deep Learning",
    category: "Vision-Language Models",
    status: "Research & Multimodal Exploration",
    timeframe: "2025 – 2026",
    shortDescription:
      "AI-assisted IVF embryo assessment framework integrating Vision-Language Models and deep learning to interpret cleavage-stage embryo microscopy images, exploring Moondream, BLIP, Qwen-VL, Qwen2.5-VL, LLaVA, InternVL, Phi-3.5-Vision, Florence-2, and Llama 3.2 Vision.",
    keyResults: [
      "Analyzed cleavage-stage embryo morphology and developmental characteristics",
      "Generated image-based descriptions of blastomere count, cell arrangement, symmetry, and cytoplasmic fragmentation",
      "Explored VLM-based visual question answering and structured clinical image descriptions",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Computer Vision",
      "Deep Learning",
      "Image Segmentation",
      "VLMs",
      "Medical Image Analysis",
    ],
    repositoryUrl: "https://github.com/AnwarHussain-1011",
    repositoryNote: "GitHub profile verified; multimodal evaluation experiments.",
    overview:
      "Developed an AI-assisted IVF embryo assessment framework integrating Vision-Language Models and deep learning techniques to interpret cleavage-stage embryo microscopy images. Explored multiple multimodal architectures, including Moondream, BLIP, Qwen-VL, Qwen2.5-VL, TinyVLM, LLaVA, InternVL, MiniCPM-V, Phi-3.5-Vision, PaliGemma, Florence-2, SmolVLM, and Llama 3.2 Vision.",
    problem:
      "Conventional embryo assessment relies heavily on subjective visual inspection, while single-score AI models lack natural-language explanations of blastomere count, cell arrangement, symmetry, and cytoplasmic fragmentation.",
    motivation:
      "Design an AI-assisted decision-support workflow to help embryologists review embryo morphology more efficiently and support informed IVF embryo assessment.",
    architecture: [
      "Computer vision and image segmentation modules for morphological feature extraction",
      "Multimodal Vision-Language Model (VLM) pipeline for visual question answering and structured clinical descriptions",
      "Evaluated architectures: Moondream, BLIP, Qwen-VL, Qwen2.5-VL, TinyVLM, LLaVA, InternVL, MiniCPM-V, Phi-3.5-Vision, PaliGemma, Florence-2, SmolVLM, and Llama 3.2 Vision",
    ],
    dataset: "Cleavage-stage embryo microscopy images.",
    preprocessing: "Standardized microscopy image preparation and segmentation-assisted region analysis.",
    modelSelection:
      "Comparative exploration across 13 open-source Vision-Language Models paired with deep learning segmentation.",
    trainingMethodology:
      "Prompted and adapted multimodal VLM workflows alongside deep learning morphological assessment.",
    evaluation:
      "Qualitative and structured evaluation of blastomere count, cell arrangement, symmetry, and fragmentation descriptions.",
    results: [
      "Generated structured image-based descriptions covering blastomere count, cell arrangement, symmetry, and cytoplasmic fragmentation.",
      "Established a decision-support workflow for VLM-based visual question answering on cleavage-stage embryos.",
    ],
    implementation: [
      "Python + PyTorch multimodal VLM experimentation and computer vision integration.",
    ],
    challenges: [
      "Aligning fine-grained biomedical microscopy features with general-purpose VLM visual encoders.",
    ],
    limitations: [
      "Designed as an AI-assisted research and decision-support workflow; clinical deployment requires prospective validation.",
    ],
    futureImprovements: [
      "Standardize quantitative VLM benchmarking and integrate calibrated uncertainty indicators.",
    ],
  },
  {
    slug: "siamesecv-fragmentation",
    title: "SiameseCV Cross-View Fragmentation Engine",
    category: "Computer Vision",
    status: "Revised Research System",
    timeframe: "2024 – 2026",
    shortDescription:
      "Shared-weight paired-view consistency network jointly predicting cytoplasmic fragmentation masks and continuous ratios using both dense masks and weak A–D interval labels.",
    keyResults: [
      "V2 Dice 0.751 & IoU 0.616 (development eval)",
      "Direct ratio MAE(R) 0.036 across [0, 1]",
      "Outperformed ResNet50-U-Net, CBAM, MHA, DenseNet-121 & TransBridge",
    ],
    technologies: ["PyTorch", "ResNet-50", "Siamese Consistency", "Weak Supervision", "GroupNorm", "Lovász Loss"],
    repositoryUrl: "https://github.com/AnwarHussain-1011",
    repositoryNote: "GitHub profile verified; specific repository link pending release.",
    image: "/images/research/segmentation-qualitative.png",
    overview:
      "Dual-objective segmentation and continuous regression engine trained with photometric cross-view consistency and interval-constrained weak supervision.",
    problem:
      "Dense pixel annotations are scarce while microscopy appearance varies across illumination, contrast, and blur.",
    motivation:
      "Leverage abundant grade-only records alongside dense masks while enforcing representation and prediction invariance under photometric perturbations.",
    architecture: [
      "Shared ResNet-50 encoder evaluated on two photometrically perturbed views",
      "Layer 2–4 concatenation fusion feeding dual GroupNorm towers",
      "Skip-connected segmentation decoder + scalar regression head + training-only 64-d projection head",
    ],
    dataset: "Two-center cleavage-stage embryo microscopy images (dense masks + A–D grade-only samples).",
    preprocessing: "Aspect-ratio-preserving resize & centered zero padding to 299×299; shared geometric flips/rotations + asymmetric photometric jitter/blur/posterization.",
    modelSelection: "Benchmarked against 7 alternative architectures (V1, Boundary+Lovász, ResNet50-U-Net, CBAM, MHA, DenseNet-121, TransBridge).",
    trainingMethodology: "60 epochs, AdamW (1e-4), compound segmentation loss + contour area coupling + 3-level MSE consistency + interval hinge range loss.",
    evaluation: "Per-image Dice, IoU, MAE(S), MAE(R), and 4-category A–D accuracy.",
    results: [
      "SiameseCV V2: Dice 0.751, IoU 0.616, MAE(S) 0.037, MAE(R) 0.036, Grade Acc 70.49% (τ*=0.350).",
      "SiameseCV V1: Dice 0.741, IoU 0.607, MAE(R) 0.036, Grade Acc 72.13% (τ*=0.250).",
    ],
    implementation: ["Single-view inference pipeline discarding auxiliary projection/consistency branches at test time."],
    challenges: ["Reconciling archived dataset manifests and threshold sensitivity across A–D interval boundaries."],
    limitations: ["Reported metrics are development-evaluation estimates rather than independent external test results."],
    futureImprovements: ["Lock single data manifest with embryo-level splitting and multi-seed confidence intervals."],
  },
  {
    slug: "tao-legacy-assessment-tool",
    title: "TAO Legacy Assessment Tool",
    category: "AI Systems Engineering",
    status: "Industry Internship Contribution (Oct 2026 – Present)",
    timeframe: "Oct 2026 – Present",
    shortDescription:
      "Enterprise software modernization assessment workflow supporting legacy application evaluation, structured risk scoring, technical recommendations, and deployment documentation at TAO Digital Solutions.",
    keyResults: [
      "Structured assessment & risk-scoring workflows",
      "Actionable modernization recommendations & deployment docs",
      "Cross-team collaboration with AWS & XAI engineering",
    ],
    technologies: ["Python", "AWS AI Services", "Risk Scoring", "Workflow Design", "Technical Documentation"],
    repositoryNote: "Proprietary enterprise project at TAO Digital Solutions (source code private).",
    overview:
      "Contributed to TAO Digital Solutions' Legacy Assessment Tool to streamline how engineering teams evaluate legacy enterprise applications for cloud and AI-ready modernization.",
    problem:
      "Legacy software modernization requires systematic discovery of architectural bottlenecks, operational risks, and phased remediation paths before engineering execution.",
    motivation:
      "Standardize assessment workflows, risk quantification, and deployment documentation so business and engineering stakeholders align quickly.",
    architecture: [
      "Modular assessment intake & structural analysis pipeline",
      "Risk-scoring logic & modernization recommendation generator",
      "Deployment & operational documentation templates",
    ],
    dataset: "Internal enterprise legacy application metadata and assessment criteria (proprietary).",
    preprocessing: "Structured intake normalization and dependency/risk categorization.",
    modelSelection: "Rule-guided scoring and analytical evaluation aligned with enterprise cloud/AI readiness.",
    trainingMethodology: "Iterative engineering validation and cross-team review.",
    evaluation: "Tested across internal modernization planning workflows.",
    results: [
      "Delivered improved assessment workflows, risk scoring, analytical recommendations, and deployment documentation.",
    ],
    implementation: ["Developed during Junior Software Engineer (AI) Internship at TAO Digital Solutions."],
    challenges: ["Balancing technical rigor with clear executive/business readability for modernization roadmaps."],
    limitations: ["Proprietary internal system; public code and metrics cannot be disclosed."],
    futureImprovements: ["Automated cloud-readiness telemetry ingestion and AWS AI service integration."],
  },
  {
    slug: "st-mind-educational-app",
    title: "ST-MIND Interactive Student Educational Application",
    category: "Educational AI",
    status: "Published (JICR, April 2023)",
    timeframe: "2022 – 2023",
    shortDescription:
      "AI-based interactive educational application published in the Journal of Interdisciplinary Cycle Research (2023) alongside a student-led academic research initiative.",
    keyResults: [
      "Published in JICR Vol. XV, No. IV, pp. 88–92 (ISSN: 0022-1945)",
      "Founded student research initiative ST-MIND",
    ],
    technologies: ["Python", "Applied AI", "Web / Application Engineering"],
    repositoryUrl: "https://github.com/AnwarHussain-1011",
    repositoryNote: "GitHub profile verified; undergraduate source archive pending upload.",
    overview:
      "Undergraduate capstone engineering and research project creating an interactive AI-supported study application for students at Dr. M.G.R. Educational and Research Institute.",
    problem: "Undergraduate students lacked unified, interactive AI-assisted learning support for structured academic revision.",
    motivation: "Combine applied AI with student-centered UX and peer research mentorship.",
    architecture: ["Interactive student query & educational content workflow documented in JICR 2023."],
    dataset: "Academic course study materials.",
    preprocessing: "Curriculum structuring and topic indexing.",
    modelSelection: "Applied AI interactive educational workflow.",
    trainingMethodology: "Iterative prototype development and academic evaluation.",
    evaluation: "Published in Journal of Interdisciplinary Cycle Research, April 2023.",
    results: ["Peer-reviewed journal publication (pp. 88–92, ISSN: 0022-1945)."],
    implementation: ["Developed as B.Tech Information Technology capstone & student council initiative."],
    challenges: ["Archived codebase not yet migrated to current GitHub workspace."],
    limitations: ["Original 2023 artifact metrics pending retrieval from university archive."],
    futureImprovements: ["Rebuild with modern FastAPI + grounded RAG citation pipeline."],
  },
  {
    slug: "anwar-ai-research-platform",
    title: "Anwar AI — Grounded Portfolio RAG & Interactive Vision Laboratory",
    category: "Generative AI & RAG",
    status: "Live Portfolio Platform",
    timeframe: "2026",
    shortDescription:
      "Full-stack Next.js 15 + FastAPI platform featuring a citation-grounded portfolio RAG assistant, real OpenCV image-processing lab, interactive EMBRACE-MTL metric explorer, and honest VLM/FL prototype endpoints.",
    keyResults: [
      "Citation-grounded retrieval across verified portfolio & thesis documents",
      "Real server-side OpenCV image processing (grayscale, Canny, CLAHE, Otsu, Sobel)",
      "Strict security validation, rate limiting & zero fabricated AI outputs",
    ],
    technologies: ["Next.js 15", "TypeScript", "FastAPI", "Python", "OpenCV", "Scikit-learn", "Pydantic", "Docker"],
    repositoryUrl: "https://github.com/AnwarHussain-1011",
    overview:
      "Purpose-built full-stack AI engineering showcase uniting clean academic presentation with a modular FastAPI backend for grounded retrieval, OpenCV computer vision processing, and interactive research exploration.",
    problem:
      "Standard static portfolios fail to demonstrate real backend engineering, input validation, grounded retrieval discipline, and scientific honesty.",
    motivation:
      "Demonstrate principal-level full-stack + AI systems engineering while strictly enforcing factual integrity and zero hallucinated metrics.",
    architecture: [
      "Next.js App Router frontend with server/client separation, Recharts visualizations, Zod + React Hook Form",
      "FastAPI backend with modular routes (/assistant, /vision, /documents, /contact, /portfolio)",
      "TF-IDF / semantic retrieval with optional OpenAI-compatible synthesis & prompt-injection defense",
      "Real OpenCV pipeline for uploaded microscopy/image transformations with byte & MIME validation",
    ],
    dataset: "Verified portfolio knowledge corpus derived strictly from inspected primary documents.",
    preprocessing: "Document chunking with source provenance metadata and strict sanitization.",
    modelSelection: "Deterministic grounded retrieval fallback + optional configurable OpenAI-compatible LLM/VLM.",
    trainingMethodology: "Automated unit & API testing via Vitest and Pytest + HTTPX.",
    evaluation: "Automated frontend build, TypeScript checks, ESLint, Vitest, Ruff, and Pytest verification.",
    results: ["Fully functional local full-stack deployment with Docker Compose and CI workflows."],
    implementation: ["Monorepo with Next.js 15 frontend, FastAPI backend, SQLite/PostgreSQL persistence, and GitHub Actions CI."],
    challenges: ["Ensuring graceful degradation when external LLM/VLM keys are unconfigured without faking inference."],
    limitations: ["Generative LLM/VLM synthesis requires user-provided API credentials in .env."],
    futureImprovements: ["Add Qdrant vector indexing and PyTorch ONNX embryo model weights once publicly released."],
  },
];
