import type { ResearchStudy } from "@/types/portfolio";

export const RESEARCH_THEMES = [
  {
    id: "computer-vision-medical-ai" as const,
    code: "A",
    title: "Computer Vision & Medical Image Analysis",
    summary:
      "Spatially inspectable deep learning for cleavage-stage IVF embryo microscopy: joint cytoplasmic fragmentation segmentation, developmental-stage classification, and blastomere symmetry grading under severe foreground sparsity and class imbalance.",
  },
  {
    id: "multimodal-vlm" as const,
    code: "B",
    title: "Multimodal AI & Vision-Language Models",
    summary:
      "Integrating computer vision detectors and segmenters with Vision-Language Models (BLIP) and label-noise filtering (Cleanlab) to produce clinically interpretable semantic descriptions for Shared Decision Making.",
  },
  {
    id: "generative-llm-rag" as const,
    code: "C",
    title: "Generative AI, LLMs & Grounded Retrieval",
    summary:
      "Source-grounded Retrieval-Augmented Generation (RAG), automated educational knowledge tools (ST-MIND), and enterprise AI workflow systems with strict hallucination guardrails.",
  },
  {
    id: "federated-privacy-ai" as const,
    code: "D",
    title: "Privacy-Preserving & Multi-Center Clinical AI (Future Agenda)",
    summary:
      "Ongoing and proposed doctoral directions addressing multi-hospital domain shift, prospective external validation, uncertainty calibration, and privacy-preserving distributed training across fertility centers.",
  },
];

export const RESEARCH_STUDIES: ResearchStudy[] = [
  {
    slug: "embrace-mtl",
    title: "EMBRACE-MTL: Multi-Task Framework for Comprehensive Quality Assessment in Cleavage-Stage Embryos",
    shortTitle: "EMBRACE-MTL",
    theme: "computer-vision-medical-ai",
    status: "Manuscript Submitted / Preprint",
    timeframe: "2024 – July 2026",
    institution: "National Taiwan Ocean University · TCVGH (IRB SE24039A) & CSMUH (IRB CS2-24136)",
    doi: "10.48550/arXiv.2607.10093",
    headlineMetrics: [
      { label: "Fragmentation Dice", value: "0.781", context: "Held-out test set (n=914)" },
      { label: "Fragmentation IoU", value: "0.677", context: "Held-out test set (n=914)" },
      { label: "t2/t4 Stage Accuracy", value: "0.995", context: "Macro-F1 0.994 · AUC 1.000" },
      { label: "Symmetry Bal. Acc.", value: "0.901", context: "Macro-F1 0.907 · QWK 0.859" },
    ],
    overview:
      "EMBRACE-MTL is a unified, partially shared multi-task deep learning framework developed for my M.Sc. thesis at National Taiwan Ocean University. From a single 299×299 static cleavage-stage embryo microscopy image, it simultaneously produces (1) a pixel-level cytoplasmic-fragmentation segmentation mask, (2) a binary t2/t4 developmental-stage classification, and (3) a three-class blastomere-symmetry grade (Symmetric, Asymmetric, Discarded).",
    motivation:
      "In clinical In Vitro Fertilization (IVF) and ICSI workflows, embryologists evaluate developmental stage, cytoplasmic fragmentation, and blastomere symmetry together. Manual visual assessment suffers from inter- and intra-observer variability, especially when fragments are small, irregular, low-contrast, or partially obscured. Standalone image-level classifiers lack spatial evidence showing where fragmentation was detected, while standalone segmentation models lack developmental-stage and symmetry context.",
    problemStatement:
      "How can a single, compact static-image deep learning framework jointly learn boundary-sensitive pixel-level fragmentation localization and global embryo-level stage/symmetry classification without negative transfer or redundant multi-model inference?",
    researchQuestions: [
      "RQ1 (Unified Multi-Task Assessment): Can EMBRACE-MTL jointly produce spatial fragmentation evidence and embryo-level morphology predictions from a single static embryo image?",
      "RQ2 (Multi-Scale Feature Fusion): Can Concatenation-Based Multi-Scale Feature Fusion (C-MSFF) support boundary-sensitive cytoplasmic-fragmentation segmentation?",
      "RQ3 (Task-Balance Evaluation): Do auxiliary mechanisms (Siamese consistency, uncertainty weighting, cross-task attention, CORAL, domain-adversarial learning, ASPP, deep supervision) improve or weaken balance across all three tasks?",
      "RQ4 (Imbalance Handling): Can compound segmentation loss and frequency-aware classification losses handle both sparse fragment pixels (~2.2% foreground) and imbalanced morphology classes?",
    ],
    objectives: [
      "Design a shared ResNet-50 encoder with diverged task-specific pathways tailored to pixel-level vs. image-level representations.",
      "Implement C-MSFF to combine L2 (38×38), L3 (19×19), and L4 (10×10) representations without premature additive compression.",
      "Formulate a 5-component compound segmentation loss targeting sparsity, overlap, hard pixels, IoU, and irregular contours.",
      "Systematically evaluate EXP1–EXP6 under a locked stratified 80/10/10 split (9,137 annotated images) to select the most balanced architecture.",
    ],
    relatedWorkGap:
      "Prior embryo-AI studies largely center on image-level viability/blastocyst prediction, time-lapse morphokinetic pipelines, or single-task segmentation. Even interpretable fragmentation models such as AttnRegDeepLab and our preliminary SiameseCV remain limited to fragmentation alone and do not jointly predict t2/t4 stage and blastomere symmetry within one forward pass.",
    methodology: [
      "Standardize TCVGH (500×500) and CSMUH (800×800) embryo images to 299×299×3 RGB with ImageNet normalization and stratified 80/10/10 partitioning (seed 42).",
      "Extract hierarchical features S0 (64@150×150), L1 (256@75×75), L2 (512@38×38), L3 (1024@19×19), and L4 (2048@10×10) via an ImageNet-pretrained ResNet-50 backbone.",
      "Fuse L2, L3, and L4 via independent 1×1 convolutions (to 256 channels), bilinear alignment to 38×38, channel concatenation (768@38×38), and 1×1 compression into Fs (256@38×38).",
      "Refine Fs through four 3×3 Conv + GroupNorm(32) + ReLU blocks and decode via a U-Net-style decoder with L1 and S0 skip connections to produce a 299×299 fragmentation probability map.",
      "Pool L4 via Global Average Pooling (2048-d) → FC(2048→256) + ReLU + Dropout(0.3) → separate linear heads for t2/t4 stage (2-d) and symmetry grading (3-d).",
      "Optimize total objective L_total = L_seg + 0.5·L_stage + 0.5·L_sym, where L_seg = L_WBCE(pos_weight≈45.86) + L_Dice + L_Focal(γ=2) + L_Lovász + 5·L_Boundary.",
    ],
    architectureSummary: [
      "Input: 3@299×299 RGB microscopy image",
      "Shared Backbone: ImageNet-pretrained ResNet-50 (S0: 64@150×150, L1: 256@75×75, L2: 512@38×38, L3: 1024@19×19, L4: 2048@10×10)",
      "C-MSFF Module: Parallel 1×1 projections of L2/L3/L4 → Concat(768@38×38) → 1×1 Compress → Fs(256@38×38)",
      "Segmentation Tower & Decoder: 4× [3×3@256 + GN(32) + ReLU] → Decoder Block 2 (skip L1) → Decoder Block 1 (skip S0) → Prediction Head (1@299×299)",
      "Classification Heads: GAP(L4) → FC(2048→256) + ReLU + Dropout(0.3) → Stage Head (2-d) & Symmetry Head (3-d)",
    ],
    datasetDescription: [
      "Total annotated dataset: 9,137 cleavage-stage embryo microscopy images across two Taiwanese medical centers.",
      "Training split: 7,309 images (t2_sym: 2,986 | t2_discarded: 1,314 | t2_asym: 393 | t4_sym: 1,129 | t4_discarded: 1,194 | t4_asym: 294).",
      "Validation split: 914 images (t2_sym: 374 | t2_discarded: 164 | t2_asym: 49 | t4_sym: 141 | t4_discarded: 149 | t4_asym: 37).",
      "Held-out Test split: 914 images (672 TCVGH + 242 CSMUH; identical stratified distribution to validation).",
      "IRB Approvals: Taichung Veterans General Hospital (SE24039A) and Chung Shan Medical University Hospital (CS2-24136). Pixel masks annotated using Labelme 6.3.1.",
    ],
    experimentalSetup: [
      "Hardware: Intel Core i9-9900K (3.60 GHz), 32 GB DDR4 RAM, NVIDIA GeForce RTX 2080 Ti (11 GB VRAM), Ubuntu 22.04.5 LTS.",
      "Software: Python 3.11.15, PyTorch 2.5.1, TorchVision 0.20.1, CUDA 12.4, cuDNN 9.1.0, OpenCV, Scikit-learn.",
      "Training: AdamW (lr = 1e-4, weight_decay = 1e-4), Cosine Annealing over 100 epochs, batch size 8, AMP enabled, seed 42.",
      "Inference: Single forward pass per 299×299 image; segmentation threshold τ = 0.5.",
    ],
    modelsAndAlgorithms: [
      "EXP1 (EMBRACE-MTL Baseline): Compact shared ResNet-50 + C-MSFF + U-Net-style GN decoder + fixed loss weights (1.0 / 0.5 / 0.5).",
      "EXP2: Added two-view Siamese consistency + trainable uncertainty-based task weighting.",
      "EXP3: Added Cross-Task Attention (CTA) + CORAL ordinal symmetry regression.",
      "EXP4: Added Gradient-Reversal Domain-Adversarial Neural Network (DANN) across hospital centers.",
      "EXP5: Combined auxiliary configuration (evaluated per-hospital on TCVGH and CSMUH separately).",
      "EXP6: Extended combined configuration with Atrous Spatial Pyramid Pooling (ASPP), deep supervision, and LR warm-up.",
    ],
    evaluationMetrics: [
      "Segmentation: Dice Coefficient (0.781), Intersection over Union / IoU (0.677).",
      "Developmental Stage (t2/t4): Accuracy (0.995), Macro-F1 (0.994), ROC-AUC (1.000).",
      "Blastomere Symmetry (3-class): Balanced Accuracy (0.901), Macro-F1 (0.907), Quadratic Weighted Kappa / QWK (0.859), and per-class F1 (Symmetric 0.949, Asymmetric 0.881, Discarded 0.892).",
    ],
    experimentalResults: [
      "Fragmentation segmentation achieved Dice 0.781 and IoU 0.677 on the 914-image held-out test set despite ~2.2% positive pixel sparsity.",
      "Developmental-stage head correctly classified 586/587 t2 embryos and 325/327 t4 embryos (Accuracy 0.995, Macro-F1 0.994, AUC 1.000).",
      "Symmetry grading achieved Balanced Accuracy 0.901, Macro-F1 0.907, and QWK 0.859 (493/515 Symmetric, 71/86 Asymmetric, 277/313 Discarded; main error pair was borderline Symmetric vs. Discarded).",
      "Compact EXP1 outperformed more complex variants (EXP2–EXP6) on overall multi-task balance.",
    ],
    ablationSummary:
      "Controlled ablation across EXP1–EXP6 under an identical 80/10/10 split demonstrated that increasing architectural or loss complexity did not consistently improve all three tasks. For example, EXP3 slightly lifted Stage Acc (0.997) and QWK (0.873) but reduced Symmetry Balanced Accuracy from 0.901 to 0.876 and Dice from 0.781 to 0.772. EXP4 (DANN) suppressed center cues and dropped Dice to 0.769 and QWK to 0.841.",
    ablationRows: [
      {
        config: "EXP1 (EMBRACE-MTL)",
        description: "Compact baseline (C-MSFF + GN Decoder + Fixed 1.0/0.5/0.5)",
        dice: 0.781,
        iou: 0.677,
        stageAcc: 0.995,
        stageF1: 0.994,
        symBalAcc: 0.901,
        symMacroF1: 0.907,
        qwk: 0.859,
      },
      {
        config: "EXP2",
        description: "Siamese consistency + Uncertainty weighting",
        dice: 0.758,
        iou: 0.646,
        stageAcc: 0.995,
        stageF1: 0.994,
        symBalAcc: 0.902,
        symMacroF1: 0.906,
        qwk: 0.869,
      },
      {
        config: "EXP3",
        description: "Cross-task attention (CTA) + CORAL ordinal loss",
        dice: 0.772,
        iou: 0.664,
        stageAcc: 0.997,
        stageF1: 0.996,
        symBalAcc: 0.876,
        symMacroF1: 0.872,
        qwk: 0.873,
      },
      {
        config: "EXP4",
        description: "Domain-adversarial neural network (DANN)",
        dice: 0.769,
        iou: null,
        stageAcc: 0.996,
        stageF1: 0.995,
        symBalAcc: 0.891,
        symMacroF1: 0.901,
        qwk: 0.841,
      },
      {
        config: "EXP5 (TCVGH)",
        description: "Combined auxiliary config — TCVGH subset",
        dice: 0.711,
        iou: null,
        stageAcc: 0.999,
        stageF1: null,
        symBalAcc: 0.828,
        symMacroF1: null,
        qwk: 0.777,
        note: "Per-hospital evaluation",
      },
      {
        config: "EXP5 (CSMUH)",
        description: "Combined auxiliary config — CSMUH subset",
        dice: 0.761,
        iou: null,
        stageAcc: 0.988,
        stageF1: null,
        symBalAcc: 0.899,
        symMacroF1: null,
        qwk: 0.836,
        note: "Per-hospital evaluation",
      },
      {
        config: "EXP6 (Enhanced)",
        description: "Combined + ASPP + Deep supervision + Warm-up",
        dice: 0.764,
        iou: 0.653,
        stageAcc: 0.992,
        stageF1: 0.9912,
        symBalAcc: 0.861,
        symMacroF1: 0.836,
        qwk: 0.868,
      },
    ],
    limitations: [
      "Internal two-center retrospective evaluation (both TCVGH and CSMUH contributed to training); lacks independent external fertility-center validation.",
      "Single-run experimental estimates (seed 42) without multi-seed confidence intervals or formal paired significance tests.",
      "Static-image scope restricted to t2/t4 stages; does not model continuous time-lapse morphokinetics or later cleavage/blastocyst stages.",
      "EMBRACE-MTL is strictly a research and clinical decision-support prototype—not an autonomous embryo-selection system and does not predict implantation or live birth.",
    ],
    contributions: [
      "Unified partially shared multi-task architecture combining spatial fragmentation evidence with embryo-level t2/t4 stage and 3-class symmetry predictions.",
      "Empirical evidence via C-MSFF and compound loss design handling extreme pixel sparsity (~2.2% foreground).",
      "Rigorous ablation across EXP1–EXP6 showing compact task-specific divergence outperforms uncalibrated auxiliary complexity.",
    ],
    futureWork: [
      "Prospective external validation across independent clinics, microscopes, and incubators with strict patient/embryo-level split verification.",
      "Multi-embryologist consensus annotation and inter-rater agreement benchmarking.",
      "Probability calibration and uncertainty estimation to flag ambiguous boundaries for human review.",
      "Extension to time-lapse sequences for cleavage timing and abnormal division detection.",
    ],
    figures: [
      {
        src: "/images/research/embrace-architecture.png",
        caption: "Figure 1. EMBRACE-MTL architecture showing Shared ResNet-50 Backbone, Concatenation-Based Multi-Scale Feature Fusion (C-MSFF), U-Net-style Segmentation Decoder, and independent Stage & Symmetry classification heads.",
        alt: "EMBRACE-MTL neural network architecture diagram",
      },
      {
        src: "/images/research/cleavage-stages.png",
        caption: "Figure 2. Representative cleavage-stage embryo development from 1-cell (cs1) through 8-cell (cs8) microscopy frames.",
        alt: "Cleavage-stage embryo development sequence cs1 to cs8",
      },
      {
        src: "/images/research/symmetry-classes.png",
        caption: "Figure 3. Representative cleavage-stage embryo classes for blastomere-symmetry grading: (a) Symmetric, (b) Asymmetric, and (c) Discarded.",
        alt: "Embryo blastomere symmetry classes: symmetric, asymmetric, discarded",
      },
      {
        src: "/images/research/segmentation-qualitative.png",
        caption: "Figure 4. Qualitative segmentation example (Dice 0.926, IoU 0.862, Stage 0 [GT:0], Symmetry 2 [GT:2]): expert annotation (left, red) vs. EMBRACE-MTL prediction (right, green).",
        alt: "EMBRACE-MTL qualitative fragmentation segmentation overlay",
      },
      {
        src: "/images/research/ablation-qualitative.png",
        caption: "Figure 5. Qualitative comparison across EMBRACE-MTL (EXP1) and ablation configurations EXP2–EXP6 on a representative cleavage-stage embryo.",
        alt: "Qualitative ablation comparison EXP1 through EXP6",
      },
    ],
    references: [
      "Alpha Scientists in Reproductive Medicine & ESHRE (2011), Istanbul consensus workshop on embryo assessment, Human Reproduction, 26(6):1270–1283.",
      "He et al. (2016), Deep residual learning for image recognition, CVPR.",
      "Ronneberger et al. (2015), U-Net: Convolutional networks for biomedical image segmentation, MICCAI.",
      "Berman et al. (2018), The Lovász-Softmax loss, CVPR.",
      "Kervadec et al. (2021), Boundary loss for highly unbalanced segmentation, Medical Image Analysis.",
    ],
    tags: ["PyTorch", "Multi-Task Learning", "ResNet-50", "C-MSFF", "Medical Image Segmentation", "IVF Embryology"],
  },
  {
    slug: "siamesecv",
    title: "SiameseCV: Cross-View Consistency Learning for Interpretable Cytoplasmic Fragmentation Assessment",
    shortTitle: "SiameseCV",
    theme: "computer-vision-medical-ai",
    status: "Manuscript Revised",
    timeframe: "2024 – 2026",
    institution: "NTOU · Lee Women's Hospital · CSMUH · TCVGH",
    headlineMetrics: [
      { label: "SiameseCV V2 Dice", value: "0.751", context: "Development eval (τ* = 0.350)" },
      { label: "SiameseCV V2 IoU", value: "0.616", context: "Development eval" },
      { label: "Direct Ratio MAE(R)", value: "0.036", context: "Continuous [0,1] regression" },
      { label: "4-Class Accuracy", value: "70.49%", context: "V2 · 72.13% in V1" },
    ],
    overview:
      "SiameseCV is a shared-weight paired-view consistency learning framework developed as the foundational stage of my embryo-AI research. From a single static cleavage-stage microscopy image, SiameseCV jointly outputs a pixel-level cytoplasmic-fragmentation probability map and a direct continuous fragmentation ratio in [0, 1], while leveraging both densely masked embryos and weakly labeled grade-only embryos (A–D intervals) during training.",
    motivation:
      "Dense pixel-level fragmentation masks are expensive to annotate, whereas categorical A–D fragmentation grades (<10%, 10–25%, 25–50%, >50%) are much more abundant but lack spatial evidence. Moreover, microscopy images vary in contrast, brightness, and focus blur, requiring predictions invariant to photometric appearance perturbations.",
    problemStatement:
      "How can we jointly learn spatial fragmentation segmentation and continuous ratio estimation under limited dense masks, appearance shifts, and interval-only weak labels without fabricating pseudo-masks or artificial point targets?",
    researchQuestions: [
      "Can processing two spatially aligned but photometrically perturbed views through shared parameters stabilize segmentation, regression, and latent features?",
      "How can Layer 2–4 multi-scale fusion and task-specific towers balance local boundary segmentation with global ratio estimation?",
      "Can grade-only images improve continuous regression via interval-constrained hinge penalties without synthesizing unverified dense masks?",
    ],
    objectives: [
      "Implement shared-weight paired-view consistency across segmentation probability maps, continuous ratios, and 64-d projected embeddings.",
      "Couple segmentation and reference ratio via contour-restricted soft area supervision on densely annotated images.",
      "Incorporate grade-only images strictly through interval-constrained range loss L_range = ReLU(a_g − r̂) + ReLU(r̂ − b_g).",
    ],
    relatedWorkGap:
      "Prior work such as AttnRegDeepLab coordinated segmentation and regression via staged decoupled optimization and directional feature injection. SiameseCV explores single-stage joint optimization stabilized by symmetric cross-view consistency and parallel Layer 2–4 fusion.",
    methodology: [
      "Shared geometric augmentation (flips + rotation) followed by two distinct photometric pipelines: View A (moderate color jitter) and View B (stronger jitter + Gaussian blur, grayscale, and 4-bit posterization).",
      "SiameseCV V2 backbone: ImageNet-pretrained ResNet-50 feeding Layer 2–4 parallel 1×1 projections (256 ch), bilinear alignment to 38×38, concatenation (768 ch), and 1×1 compression to Fs.",
      "Task-specific segmentation tower (4× 3×3 Conv + GroupNorm(32) + ReLU + 2-stage skip decoder) and separate regression tower (4× 3×3 Conv + GAP + FC(256→64) + Dropout(0.3) + Sigmoid).",
      "Training-only projection head on L4 (2048→128→64) enforcing MSE cross-view feature consistency alongside segmentation and regression consistency.",
      "Single-view inference: paired views, consistency terms, and projection head are dropped completely at test time.",
    ],
    architectureSummary: [
      "Shared Encoder: ImageNet-pretrained ResNet-50 evaluated twice with identical weights θ",
      "Fusion Neck: Layer 2–4 1×1 projection → spatial alignment → concat → 1×1 compression",
      "Dual Towers: Independent 4-block GN(32) convolutional towers for Segmentation vs. Direct Regression",
      "Losses (Dense): Weighted BCE + Dice + Focal + Lovász-hinge + Boundary + L1/SmoothL1 + Contour Area Coupling + 3-level Cross-View Consistency",
      "Losses (Weak Grade-Only): Interval-constrained range penalty across A [0,0.10), B [0.10,0.25), C [0.25,0.50), D [0.50,1.00]",
    ],
    datasetDescription: [
      "Retrospective cleavage-stage embryo images from Taichung Veterans General Hospital (TCVGH, IRB SE24039A) and Chung Shan Medical University Hospital (CSMUH, IRB CS2-24136).",
      "Comprises densely annotated images (RGB + fragmentation mask + embryo contour mask) and grade-only images (operational A–D fragmentation bands).",
      "Methodological audit note (documented in manuscript): archived project manifests showed inconsistent sample counts across scripts and lacked patient/embryo-level split verification; therefore reported results are explicitly framed as development estimates rather than independent confirmatory test performance.",
    ],
    experimentalSetup: [
      "Hardware & Stack: Intel Core i9-9900K, RTX 2080 Ti, 32 GB RAM, Ubuntu 22.04.5, Python 3.11.15, PyTorch 2.5.1, CUDA 12.4.",
      "Optimization: 60 epochs, AdamW (lr 1e-4, weight decay 1e-4), dense batch size 4, grade-only batch size 8, AMP.",
      "Threshold scan: τ ∈ [0.10, 0.90] in 0.05 steps; SiameseCV V2 evaluated at τ* = 0.350.",
    ],
    modelsAndAlgorithms: [
      "SiameseCV V2 (Cross-view consistency + Layer 2–4 fusion + task-specific towers)",
      "SiameseCV V1 (Prior shared-weight paired-view baseline)",
      "Comparative baselines: EXP2 Boundary+Lovász, EXP7 ResNet50-U-Net, EXP1 CBAM, EXP6 MHA, EXP2d DenseNet-121, EXP10 TransBridge",
    ],
    evaluationMetrics: [
      "Dice, IoU (mean per-image overlap)",
      "MAE(S): Mean Absolute Error of segmentation-derived ratio inside expert contour",
      "MAE(R): Mean Absolute Error of direct regression scalar output",
      "4-Category Grade Accuracy (mapping continuous ratio into A–D bands)",
    ],
    experimentalResults: [
      "SiameseCV V2 achieved the highest segmentation overlap among evaluated development configurations: Dice 0.751, IoU 0.616, MAE(S) 0.037, MAE(R) 0.036, 4-class accuracy 70.490% (τ* = 0.350).",
      "SiameseCV V1 achieved Dice 0.741, IoU 0.607, MAE(S) 0.048, MAE(R) 0.036, and the highest 4-class accuracy of 72.130% (τ* = 0.250).",
      "EXP2 Boundary+Lovász achieved the lowest MAE(S) of 0.034 (Dice 0.738, IoU 0.606).",
      "On an N=122 development confusion analysis (earlier checkpoint 67.21% accuracy), 38 of 40 errors occurred between adjacent grades (mainly B→A and C→B near interval boundaries).",
    ],
    ablationSummary:
      "Comparative architecture study across 8 configurations showed SiameseCV V2 achieved the strongest Dice (0.751) and IoU (0.616), outperforming ResNet50-U-Net (0.723), CBAM (0.737), MHA (0.708), DenseNet-121 (0.706), and TransBridge (0.652).",
    siameseComparisonRows: [
      { configuration: "SiameseCV V2", design: "Cross-view consistency, L2–L4 fusion, dual towers", dice: 0.751, iou: 0.616, maeS: 0.037, maeR: 0.036, gradeAcc: 70.49, threshold: 0.35 },
      { configuration: "SiameseCV V1", design: "Previous shared-weight paired-view design", dice: 0.741, iou: 0.607, maeS: 0.048, maeR: 0.036, gradeAcc: 72.13, threshold: 0.25 },
      { configuration: "EXP2 Boundary+Lovász", design: "Boundary- and overlap-oriented supervision", dice: 0.738, iou: 0.606, maeS: 0.034, maeR: 0.04, gradeAcc: 68.85, threshold: 0.25 },
      { configuration: "EXP1 CBAM", design: "Channel & spatial attention", dice: 0.737, iou: 0.601, maeS: 0.038, maeR: 0.045, gradeAcc: 63.11, threshold: 0.1 },
      { configuration: "EXP7 ResNet50-U-Net", design: "Conventional encoder–decoder baseline", dice: 0.723, iou: 0.585, maeS: null, maeR: null, gradeAcc: null, threshold: 0.15 },
      { configuration: "EXP6 MHA", design: "Multi-head self-attention", dice: 0.708, iou: 0.572, maeS: 0.036, maeR: 0.04, gradeAcc: 60.66, threshold: 0.1 },
      { configuration: "EXP2d DenseNet-121", design: "Alternative convolutional backbone", dice: 0.706, iou: 0.574, maeS: 0.058, maeR: 0.048, gradeAcc: 62.3, threshold: 0.35 },
      { configuration: "EXP10 TransBridge", design: "Transformer-based feature bridge", dice: 0.652, iou: 0.509, maeS: 0.049, maeR: 0.082, gradeAcc: 49.18, threshold: 0.1 },
    ],
    limitations: [
      "Development-level evaluation: threshold scanning on the reporting split and un-reconciled archived data manifests prevent claiming independent test generalization.",
      "Two archived V2 training paths differed in regression objective and scheduler details; exact checkpoint provenance must be locked for confirmatory publication.",
      "Single-run estimates without multi-seed confidence intervals or formal embryologist reader studies.",
      "Evaluates fragmentation morphology only; extended in EMBRACE-MTL to jointly assess stage and symmetry.",
    ],
    contributions: [
      "Shared-weight photometric cross-view consistency formulation for medical image fragmentation segmentation and continuous regression.",
      "Interval-constrained weak supervision integrating grade-only samples without pseudo-mask fabrication.",
      "Transparent reproducibility audit explicitly separating development-level findings from confirmatory clinical claims.",
    ],
    futureWork: [
      "Locked data manifest with strict patient/embryo-level partitioning and duplicate checks.",
      "Validation-only threshold selection and multi-seed uncertainty quantification.",
      "Multi-rater annotation adjudication across clinical centers.",
    ],
    figures: [
      {
        src: "/images/research/segmentation-qualitative.png",
        caption: "Representative cytoplasmic-fragmentation segmentation overlay comparing expert reference (red) and model prediction (green).",
        alt: "Cytoplasmic fragmentation segmentation overlay",
      },
    ],
    references: [
      "Lee M-J, Wu C-H, Wang J-H et al. (2025), AttnRegDeepLab: a two-stage decoupled framework for interpretable embryo fragmentation grading, arXiv:2511.18454.",
      "Tarvainen & Valpola (2017), Mean teachers are better role models, NeurIPS.",
      "Wu & He (2018), Group normalization, ECCV.",
      "Berman et al. (2018), The Lovász-Softmax loss, CVPR.",
    ],
    tags: ["Siamese Learning", "Cross-View Consistency", "Weak Supervision", "ResNet-50", "Medical Segmentation"],
  },
  {
    slug: "embryologist-vlm",
    title: "Embryologist AI Assistant: Interpretation of Reproductive Medical Images via Vision-Language Model (VLM)",
    shortTitle: "Embryologist AI Assistant (VLM)",
    theme: "multimodal-vlm",
    status: "Award-Winning Prototype",
    timeframe: "2025",
    institution: "AI Research Center, National Taiwan Ocean University (Advisor: Prof. Jung-Hua Wang)",
    headlineMetrics: [
      { label: "Competition Recognition", value: "Excellent Award", context: "2025 Best AI Awards International Competition" },
      { label: "Core VLM Backbone", value: "BLIP + YOLO", context: "Detection, segmentation & semantic text" },
      { label: "Data Quality Pipeline", value: "Cleanlab", context: "Automated image–text pair cleaning" },
      { label: "Deployment Mode", value: "Local Desktop", context: "PyQt5 · zero cloud patient-data upload" },
    ],
    overview:
      "Developed collaboratively at the NTOU AI Research Center (team: 吳昌鴻, 張詠晴, 李明哲, 徐歆皓, Anwar Hussain Sofi; supervised by Prof. Jung-Hua Wang), Embryologist AI Assistant combines YOLO classifiers/segmenters, Cleanlab automated text-pair cleaning, and a BLIP Vision-Language Model inside an interactive PyQt5 workstation to interpret Time-Lapse Imaging (TLI) embryo images and videos and generate human-readable clinical summaries for Shared Decision Making (SDM).",
    motivation:
      "Commercial time-lapse incubation platforms (such as Vitrolife reports) often summarize embryo development with opaque single scores that lack semantic explainability, increasing cognitive load for embryologists and making it difficult for patients without medical backgrounds to understand embryo status.",
    problemStatement:
      "How can automated deep-learning morphology extractors be paired with Vision-Language Models and automated label-cleaning pipelines to generate transparent, frame-by-frame linguistic descriptions, abnormal division alerts, and structured clinical summaries locally?",
    researchQuestions: [
      "Can automated image–text pairs generated from YOLO classifiers/segmenters be denoised with Cleanlab to train a reliable domain-specific BLIP VLM?",
      "Can integrating Dev-stage, Fragmentation ratio, Symmetry metrics, Direct Cleavage (DC) alerts, and VLM captions improve transparency for both embryologists and patients?",
    ],
    objectives: [
      "Build an automated image–text pair construction and Cleanlab data-cleaning workflow (my primary team responsibility per project documentation).",
      "Integrate four operational modes: Label Re-annotation UI, Static TLI Image Interpretation, Frame-by-Frame TLI Video Interpretation with Direct Cleavage alerts, and Automated Summary Report / Excel export.",
      "Support strictly local on-premise execution to avoid patient privacy leakage.",
    ],
    relatedWorkGap:
      "Commercial TLI scorecards lack human-readable morphological narratives and do not combine cleavage timing landmarks with fragmentation grading, symmetry grading, and abnormal division alerts inside an editable, self-improving local interface.",
    methodology: [
      "Stage I — Automated Dataset Construction: Hospital TLI imagery → YOLO classifier & segmenter extract Dev stage, Fragmentation mask/ratio, and Symmetry metrics → rule-structured textual descriptions → Cleanlab noise filtering (Anwar's documented contribution) to build clean image–text pairs.",
      "Stage II — VLM Training & Self-Enhancement: Fine-tune BLIP on cleaned pairs with a human-in-the-loop label-correction UI enabling iterative self-enhancement.",
      "Application Interface (PyQt5): Provides interactive timeline scrubbing across TLI videos, Direct Cleavage (DC) warnings, and automated summary report & Excel export.",
    ],
    architectureSummary: [
      "Computer Vision Modules: YOLO classification & segmentation (Dev stage, Frag ratio & grade, Sym area/contour similarity)",
      "Data Curation: Labelme + Cleanlab automated text-pair cleaning",
      "Multimodal VLM: BLIP image-to-text generation for embryo morphology descriptions",
      "Desktop UI: PyQt5 multi-mode application (Re-annotation, TLI Image, TLI Video + DC Alert, Auto Report & Excel Export)",
    ],
    datasetDescription: [
      "Time-Lapse Imaging (TLI) embryo sequences and frames provided by collaborating reproductive clinics.",
      "Automated image–text pairs cleaned via Cleanlab prior to BLIP fine-tuning.",
    ],
    experimentalSetup: [
      "Models: YOLO (classification/segmentation) and BLIP (Vision-Language Model).",
      "Data & UI Stack: OpenCV, Pandas, NumPy, Labelme, Cleanlab, PyQt5.",
      "Privacy Architecture: Local installation without cloud upload of patient images.",
    ],
    modelsAndAlgorithms: [
      "YOLO developmental-stage classifier & fragmentation/symmetry segmenters",
      "Cleanlab confident-learning text/label noise filtering",
      "BLIP Vision-Language Model with self-enhancing feedback loop",
    ],
    evaluationMetrics: [
      "Competition Jury Evaluation: Awarded Excellent Award at the 2025 Best AI Awards International Competition.",
      "Demonstrated functional outputs include T2/T5/T8 frame-level Dev, Frag (e.g., 6.19%–15.33%), Sym (area & contour similarity), and BLIP natural-language summaries.",
    ],
    experimentalResults: [
      "Won Excellent Award at the 2025 Best AI Awards International Competition (verified via NTOU AI Center results page).",
      "Delivered working multi-mode prototype supporting static image interpretation, video timeline scrubbing, Direct Cleavage (DC) alerts, and automated Excel summary generation.",
    ],
    limitations: [
      "Direct Cleavage (DC) detection is implemented; Reverse Cleavage (RC) detection is planned as future work.",
      "Requires expanded multi-clinic TLI datasets and prospective clinical field testing before hospital deployment.",
    ],
    contributions: [
      "Cleanlab-based automated cleaning of generated medical image–text pairs for VLM training.",
      "Explainable multimodal clinical interface uniting segmentation masks, quantitative ratios, abnormal cleavage alerts, and natural-language summaries for Shared Decision Making.",
    ],
    futureWork: [
      "Extend abnormal division alerting from Direct Cleavage (DC) to Reverse Cleavage (RC).",
      "Expand multi-hospital TLI dataset coverage and conduct clinical usability/field validation.",
    ],
    figures: [
      {
        src: "/images/projects/embryologist-vlm-pipeline.png",
        caption: "System workflow: Automated YOLO annotation + Cleanlab text cleaning (Stage I), BLIP self-enhancing training (Stage II), and clinical reporting modules.",
        alt: "Embryologist AI Assistant VLM pipeline diagram",
      },
      {
        src: "/images/projects/embryologist-vlm-ui.jpg",
        caption: "TLI Image Interpretation Mode showing Dev stage (T8), Fragmentation mask (15.33%, Level B), Symmetry mask (Level B), and BLIP description.",
        alt: "Embryologist AI Assistant static TLI image UI",
      },
      {
        src: "/images/projects/embryologist-vlm-video.jpg",
        caption: "TLI Video Frame-by-Frame Mode with interactive progress slider, abnormal cleavage alert control, and Excel export.",
        alt: "Embryologist AI Assistant video analysis UI",
      },
    ],
    references: [
      "NTOU AI Research Center — 2025 Best AI Awards Results (https://ai-center.ntou.edu.tw/2025BestAIAwardsResult).",
      "Golden_AI_Visionary.pptx & Embryologist AI Assistant VLM presentation slides (2025).",
    ],
    tags: ["Vision-Language Models", "BLIP", "YOLO", "Cleanlab", "Medical AI", "PyQt5"],
  },
  {
    slug: "st-mind",
    title: "ST-MIND: AI-Based Interactive Student Educational Application",
    shortTitle: "ST-MIND",
    theme: "generative-llm-rag",
    status: "Published",
    timeframe: "2022 – April 2023",
    institution: "Dr. M.G.R. Educational and Research Institute, Chennai, India",
    headlineMetrics: [
      { label: "Publication Venue", value: "JICR 2023", context: "Vol. XV, No. IV, pp. 88–92" },
      { label: "ISSN", value: "0022-1945", context: "Published April 2023" },
      { label: "Domain", value: "EdTech AI", context: "Interactive student learning" },
    ],
    overview:
      "ST-MIND is an AI-based interactive educational application developed during my B.Tech in Information Technology and published in the Journal of Interdisciplinary Cycle Research (April 2023). Alongside building the application, I founded the student-led ST-MIND initiative to foster undergraduate research and academic collaboration.",
    motivation:
      "Students often struggle to navigate fragmented academic materials and lack interactive, adaptive guidance outside scheduled lectures.",
    problemStatement:
      "Design an accessible, interactive educational software platform leveraging applied AI to support personalized student study workflows and academic engagement.",
    researchQuestions: [
      "How can an interactive AI-assisted student platform streamline academic resource access and improve learner engagement?",
    ],
    objectives: [
      "Design and implement an interactive student-facing AI educational application.",
      "Document system architecture and findings in a peer-reviewed journal publication.",
    ],
    relatedWorkGap:
      "Static learning management portals rarely provide interactive, student-centered guidance tailored to undergraduate IT curricula.",
    methodology: [
      "Designed full-stack student interaction workflows and AI-assisted study modules during undergraduate capstone work.",
      "Published empirical system report in Journal of Interdisciplinary Cycle Research (Vol. XV, No. IV, pp. 88–92, April 2023).",
    ],
    architectureSummary: [
      "Interactive student-facing application layer paired with AI-assisted educational workflows (detailed architecture archive pending upload from B.Tech repository).",
    ],
    datasetDescription: ["Curated academic/curriculum study materials used for interactive student queries."],
    experimentalSetup: ["Undergraduate engineering capstone environment (Dr. M.G.R. Educational and Research Institute, 2023)."],
    modelsAndAlgorithms: ["Applied AI interactive educational workflow (specific algorithm archive pending confirmation)."],
    evaluationMetrics: ["Peer-reviewed publication acceptance in Journal of Interdisciplinary Cycle Research (April 2023)."],
    experimentalResults: [
      "Published as 'AI-Based Interactive Student Educational Application (ST-MIND)', JICR, Vol. XV, No. IV, pp. 88–92, April 2023.",
    ],
    limitations: [
      "Full-text PDF and source repository of the 2023 undergraduate paper are not yet attached in the current workspace and are flagged for archival upload.",
    ],
    contributions: [
      "Undergraduate journal publication and student-led academic initiative (ST-MIND).",
    ],
    futureWork: [
      "Modernize interactive educational workflows using source-cited RAG and grounded LLM agents.",
    ],
    figures: [],
    references: [
      "AI-Based Interactive Student Educational Application (ST-MIND), Journal of Interdisciplinary Cycle Research, Vol. XV, No. IV, pp. 88–92, April 2023, ISSN: 0022-1945.",
    ],
    tags: ["Educational AI", "Published Paper", "Applied AI", "Student Initiative"],
  },
  {
    slug: "future-clinical-federated-ai",
    title: "Future Research Agenda: Multi-Center Calibration, Uncertainty & Privacy-Preserving Clinical AI",
    shortTitle: "Future Research Agenda",
    theme: "federated-privacy-ai",
    status: "Proposed Direction",
    timeframe: "2026 – Proposed",
    institution: "National Taiwan Ocean University · Future Research",
    headlineMetrics: [
      { label: "Status", value: "Proposed", context: "Grounded in M.Sc. thesis Future Work" },
      { label: "Focus 1", value: "External Validation", context: "Multi-center & multi-device shift" },
      { label: "Focus 2", value: "Uncertainty", context: "Calibrated human-AI deferral" },
      { label: "Focus 3", value: "Privacy & VLM", context: "Federated & temporal modeling" },
    ],
    overview:
      "Building directly on the limitations identified in EMBRACE-MTL and SiameseCV (Chapter 6.2 of my M.Sc. thesis) as well as my doctoral enrollment at NTUT (College of EECS), this research agenda targets trustworthy, multi-center, privacy-preserving medical computer vision and multimodal clinical decision support.",
    motivation:
      "Retrospective two-center models cannot safely generalize across unseen fertility clinics, microscope optics, or patient cohorts without external validation, uncertainty calibration, and privacy-preserving data collaboration.",
    problemStatement:
      "How can multi-task medical vision and vision-language models achieve calibrated reliability across heterogeneous clinical devices without centralizing sensitive patient microscopy data?",
    researchQuestions: [
      "How do cross-clinic domain shifts (microscopes, incubators, illumination) affect dense fragmentation boundaries vs. global morphology classification?",
      "Can uncertainty-aware calibration reliably defer ambiguous embryo boundaries to human embryologists while mitigating automation bias?",
      "How can privacy-preserving / federated training combine multi-hospital reproductive imaging cohorts under strict IRB governance?",
    ],
    objectives: [
      "Conduct patient/embryo-level external validation across independent clinical centers.",
      "Integrate calibrated probability and spatial uncertainty estimation into multi-task vision and VLM pipelines.",
      "Extend static cleavage-stage modeling to time-lapse morphokinetic sequences.",
    ],
    relatedWorkGap:
      "Most medical AI systems report internal held-out metrics without prospective human–AI disagreement studies, device-wise calibration, or privacy-preserving multi-site training.",
    methodology: [
      "Multi-embryologist consensus and adjudication protocols to separate model error from reference-standard ambiguity.",
      "Probabilistic calibration & selective deferral for low-confidence masks and borderline symmetry cases.",
      "Privacy-preserving distributed learning across institutional archives without raw image transfer.",
    ],
    architectureSummary: [
      "Proposed modular research framework extending EMBRACE-MTL & Embryologist VLM with uncertainty heads and temporal encoders.",
    ],
    datasetDescription: [
      "Proposed multi-center prospective evaluation cohorts under institutional IRB protocols (no fabricated results).",
    ],
    experimentalSetup: ["Proposed doctoral research framework — experiments not yet executed."],
    modelsAndAlgorithms: ["Uncertainty-calibrated Multi-Task CNN/ViT, Temporal Morphokinetic Encoders, Privacy-Preserving / Federated Aggregation, Multimodal VLMs."],
    evaluationMetrics: ["Expected Calibration Error (ECE), Selective Risk-Coverage, Inter-rater Kappa, Prospective Workflow Time & Agreement."],
    experimentalResults: [
      "Proposed research direction — no experimental claims made prior to execution.",
    ],
    limitations: [
      "Currently a proposed doctoral research agenda grounded in verified M.Sc. thesis Section 6.2 future directions.",
    ],
    contributions: [
      "Clear translational roadmap from retrospective embryo AI research to calibrated, multi-center clinical decision support.",
    ],
    futureWork: [
      "Formalize doctoral dissertation proposal at NTUT.",
    ],
    figures: [],
    references: [
      "Anwar Hussain Sofi (2026), Assessment of Cleavage-Stage Embryo Development Using Hetero Machine Learning Models, Chapter 6.2 Future Work, NTOU.",
    ],
    tags: ["Proposed Direction", "External Validation", "Uncertainty Calibration", "Privacy-Preserving ML", "Time-Lapse AI"],
  },
];
