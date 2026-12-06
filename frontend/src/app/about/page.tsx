import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AWARDS_AND_HIGHLIGHTS, PROFILE, REFERENCES } from "@/data/profile";

export const metadata: Metadata = {
  title: "About & Research Philosophy",
  description:
    "Academic journey, engineering background, and research philosophy of Anwar Hussain Sofi.",
};

const PHILOSOPHY_PILLARS = [
  {
    step: "01",
    title: "Problem Formulation & Clinical/Domain Grounding",
    detail:
      "Every research project begins by inspecting real failure modes—such as observer variability in cleavage-stage embryo grading or foreground sparsity (~2.2%) in fragmentation masks—rather than fitting a benchmark to an arbitrary model.",
  },
  {
    step: "02",
    title: "Literature Synthesis & Gap Identification",
    detail:
      "Distinguish what prior work achieves from what remains unsolved. In reproductive AI, image-level viability scores lacked spatial evidence, while standalone segmenters lacked developmental-stage and symmetry context.",
  },
  {
    step: "03",
    title: "Controlled Experimental Design & Ablation Discipline",
    detail:
      "Compare architectural additions against a clean baseline under identical dataset splits and hyperparameters (as in EMBRACE-MTL EXP1–EXP6), keeping only mechanisms that genuinely improve task balance.",
  },
  {
    step: "04",
    title: "Reproducibility, Transparency & Honest Reporting",
    detail:
      "Document IRB approvals, exact splits, hardware/software versions, single-run limitations, and unresolved manifest discrepancies openly—treating AI as decision support rather than autonomous authority.",
  },
  {
    step: "05",
    title: "Software Engineering & Practical Translation",
    detail:
      "Bridge experimental PyTorch models with usable, privacy-respecting interfaces (PyQt5 local VLM workstations, FastAPI REST services, Next.js frontends, and enterprise legacy modernization tools).",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="About"
        title={`${PROFILE.name} (${PROFILE.chineseName})`}
        description={PROFILE.bioShort}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-foreground">Academic & Professional Trajectory</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            After earning my B.Tech in Information Technology with First Class with Distinction
            (CGPA 8.12/10) at Dr. M.G.R. Educational and Research Institute in Chennai under an AICTE
            PMSSS merit scholarship, I moved to Taiwan for the International Master Program in Applied
            Artificial Intelligence at National Taiwan Ocean University (NTOU), graduating in June 2026
            with a 3.9/4.0 GPA.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            During my Master&apos;s research with Prof. Jung-Hua Wang, I worked closely on retrospective
            two-center embryo microscopy datasets from Taichung Veterans General Hospital and Chung Shan
            Medical University Hospital, developing SiameseCV and EMBRACE-MTL and contributing to the
            2025 Best AI Awards-winning Embryologist AI Assistant. I am now continuing doctoral studies
            in Electrical Engineering and Computer Science at NTUT while interning as a Junior Software
            Engineer (AI) at TAO Digital Solutions.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-foreground">Leadership & Recognition</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-muted">
            <li>• President, Computer Science Student Council &amp; B.Tech Class Representative.</li>
            <li>• Founder of the student research and academic initiative ST-MIND (published in JICR, 2023).</li>
            <li>• EF SET English Proficiency: 69/100 (C1 Advanced; Reading 80 C2, Writing 79 C2).</li>
            <li>• Active participant in leadership workshops, semiconductor lab training (NCHU 2025), and community blood donation drives.</li>
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs font-mono text-accent">Outside Research</p>
            <p className="mt-1 text-xs text-muted">
              {PROFILE.outsideResearch.join(" · ")} —{" "}
              <span className="italic text-foreground">&ldquo;{PROFILE.motto}&rdquo;</span>
            </p>
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs font-mono text-accent">Verified Awards</p>
            <ul className="mt-2 space-y-1 text-xs text-muted">
              {AWARDS_AND_HIGHLIGHTS.map((a) => (
                <li key={a.title}>
                  <span className="font-semibold text-foreground">{a.year}:</span> {a.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Research Philosophy */}
      <section className="mt-14">
        <SectionHeading
          eyebrow="Methodology"
          title="Research Philosophy"
          description="How I formulate scientific questions, design controlled experiments, evaluate models honestly, and translate research into dependable software."
        />

        <div className="mt-8 space-y-4">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="rounded-xl border border-border bg-surface p-5 flex gap-4 items-start"
            >
              <span className="font-mono text-sm font-semibold text-accent shrink-0 pt-0.5">
                {pillar.step}
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{pillar.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic References */}
      <section className="mt-14">
        <h2 className="text-lg font-semibold text-foreground">Academic References (Listed on CV)</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {REFERENCES.map((ref) => (
            <div key={ref.email} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="text-sm font-semibold text-foreground">{ref.name}</h3>
              <p className="text-xs text-accent">{ref.title}</p>
              <p className="mt-1 text-xs text-muted">
                {ref.department}, {ref.institution}
              </p>
              <p className="mt-2 text-xs text-muted">Expertise: {ref.expertise}</p>
              <a
                href={`mailto:${ref.email}`}
                className="mt-2 inline-block font-mono text-xs text-accent hover:underline"
              >
                {ref.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/research"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-accent-strong"
        >
          Explore Research Studies
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent/50"
        >
          Contact Me
        </Link>
      </div>
    </div>
  );
}
