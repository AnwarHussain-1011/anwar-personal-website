import type { PublicationItem } from "@/types/portfolio";

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "embrace-arXiv-2026",
    year: "2026",
    title: "EMBRACE: A Multi-task Framework for Comprehensive Quality Assessment in Cleavage-stage Embryo",
    authors: "Anwar Hussain Sofi, Jung-Hua Wang, et al. (exact preprint author list pending confirmation)",
    venue: "arXiv Preprint · Also submitted (under slightly expanded title) to Computer Methods and Programs in Biomedicine (July 2026)",
    type: "Preprint / Manuscript",
    status: "arXiv Preprint / Journal Manuscript Submitted (July 2026)",
    doi: "10.48550/arXiv.2607.10093",
    abstract:
      "Cleavage-stage embryo assessment in In Vitro Fertilization requires joint evaluation of cytoplasmic fragmentation, developmental stage, and blastomere symmetry. We present EMBRACE-MTL, a unified partially shared multi-task deep learning framework combining an ImageNet-pretrained ResNet-50 backbone, Concatenation-Based Multi-Scale Feature Fusion (C-MSFF), a U-Net-style Group-Normalized segmentation decoder, and independent classification heads. Evaluated on 9,137 annotated cleavage-stage embryo images from two medical centers (7,309 train / 914 val / 914 held-out test), EMBRACE-MTL achieves Dice 0.781 and IoU 0.677 for fragmentation segmentation, 0.995 accuracy (AUC 1.000) for t2/t4 stage classification, and 0.901 balanced accuracy (QWK 0.859) for three-class blastomere-symmetry grading.",
    researchTopic: "Medical Computer Vision · Multi-Task Learning · IVF Embryology",
    externalUrl: "https://doi.org/10.48550/arXiv.2607.10093",
    bibtex: `@misc{sofi2026embrace,
  title={EMBRACE: A Multi-task Framework for Comprehensive Quality Assessment in Cleavage-stage Embryo},
  author={Sofi, Anwar Hussain and Wang, Jung-Hua},
  year={2026},
  eprint={2607.10093},
  archivePrefix={arXiv},
  doi={10.48550/arXiv.2607.10093}
}`,
    verificationNote:
      "CV lists submitted title 'EMBRACE: An Interpretable Multi-Task Framework for Cleavage-Stage Embryo Assessment through Joint Cytoplasmic Fragmentation Segmentation and Morphological Classification' (CMPB, July 2026); prompt & profile note list arXiv DOI 10.48550/arXiv.2607.10093.",
  },
  {
    id: "ntou-msc-thesis-2026",
    year: "2026",
    title: "Assessment of Cleavage-Stage Embryo Development Using Hetero Machine Learning Models",
    authors: "Anwar Hussain Sofi (蘇安華) · Advisor: Prof. Jung-Hua Wang (王榮華)",
    venue: "National Taiwan Ocean University (NTOU), International Master Program in Applied Artificial Intelligence",
    type: "Master's Thesis",
    status: "Completed & Defended (July 10, 2026)",
    abstract:
      "Master's thesis developing SiameseCV and EMBRACE-MTL for spatially interpretable cleavage-stage embryo assessment from static microscopy images across two hospital cohorts (TCVGH IRB SE24039A, CSMUH IRB CS2-24136). Demonstrates that partial feature sharing via C-MSFF, a U-Net-style Group-Normalized decoder, compound boundary-aware segmentation loss, and task-specific classification heads outperform heavier auxiliary configurations (EXP2–EXP6) on overall multi-task balance.",
    researchTopic: "Biomedical Deep Learning · Multi-Task Segmentation & Grading",
    bibtex: `@mastersthesis{sofi2026assessment,
  title={Assessment of Cleavage-Stage Embryo Development Using Hetero Machine Learning Models},
  author={Sofi, Anwar Hussain},
  school={National Taiwan Ocean University},
  address={Keelung, Taiwan},
  year={2026},
  month={July}
}`,
  },
  {
    id: "siamesecv-manuscript-2026",
    year: "2026",
    title: "SiameseCV: Cross-View Consistency Learning for Interpretable Cytoplasmic Fragmentation Assessment in Cleavage-Stage Embryos",
    authors: "Anwar Hussain Sofi, Jung-Hua Wang, Ming-Jer Chen, Tsung-Hsien Lee, Yu-Chiao Yi",
    venue: "Manuscript (Revised Draft — target venue pending submission confirmation)",
    type: "Preprint / Manuscript",
    status: "Revised Manuscript (Development Evaluation)",
    abstract:
      "SiameseCV is a shared-weight paired-view consistency framework for joint pixel-level cytoplasmic-fragmentation segmentation and continuous fragmentation-ratio estimation from static cleavage-stage embryo images. SiameseCV V2 combines an ImageNet-pretrained ResNet-50 encoder, Layer 2–4 multi-scale fusion, task-specific segmentation and regression towers, cross-view consistency objectives across probability maps, scalar ratios, and 64-d projected embeddings, and interval-constrained weak supervision for grade-only samples. Under development evaluation, V2 achieved Dice 0.751, IoU 0.616, MAE(S) 0.037, MAE(R) 0.036, and 70.490% four-category accuracy at τ* = 0.350.",
    researchTopic: "Cross-View Consistency · Weakly Supervised Medical Segmentation",
    bibtex: `@unpublished{sofi2026siamesecv,
  title={SiameseCV: Cross-View Consistency Learning for Interpretable Cytoplasmic Fragmentation Assessment in Cleavage-Stage Embryos},
  author={Sofi, Anwar Hussain and Wang, Jung-Hua and Chen, Ming-Jer and Lee, Tsung-Hsien and Yi, Yu-Chiao},
  year={2026},
  note={Revised manuscript; development evaluation}
}`,
  },
  {
    id: "st-mind-jicr-2023",
    year: "2023",
    title: "AI-Based Interactive Student Educational Application (ST-MIND)",
    authors: "Anwar Hussain Sofi (co-author ordering pending verification against published JICR PDF)",
    venue: "Journal of Interdisciplinary Cycle Research, Vol. XV, No. IV",
    type: "Journal Article",
    status: "Published (April 2023)",
    issn: "0022-1945",
    pages: "88–92",
    abstract:
      "Presents ST-MIND, an AI-based interactive educational software application designed during undergraduate IT studies to support student learning workflows, resource interaction, and academic engagement.",
    researchTopic: "Applied AI · Educational Technology",
    bibtex: `@article{sofi2023stmind,
  title={AI-Based Interactive Student Educational Application (ST-MIND)},
  author={Sofi, Anwar Hussain},
  journal={Journal of Interdisciplinary Cycle Research},
  volume={XV},
  number={IV},
  pages={88--92},
  year={2023},
  month={April},
  issn={0022-1945}
}`,
    verificationNote:
      "Published details (journal, April 2023, Vol. XV, No. IV, pp. 88–92, ISSN 0022-1945) verified in Anwar_2026 (2).pdf; full co-author list pending PDF upload.",
  },
];
