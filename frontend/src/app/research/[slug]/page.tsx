import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RESEARCH_STUDIES } from "@/data/research";
import {
  EmbraceAblationChart,
  SiameseComparisonChart,
} from "@/components/research/AblationCharts";

export function generateStaticParams() {
  return RESEARCH_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = RESEARCH_STUDIES.find((s) => s.slug === slug);
  if (!study) return { title: "Research Study" };
  return {
    title: study.shortTitle,
    description: study.overview,
  };
}

function ResearchBlock({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <p className="font-mono text-xs text-accent">{number}</p>
      <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = RESEARCH_STUDIES.find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/research"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Research Portfolio
      </Link>

      {/* 1. Title & Header */}
      <header className="mt-6 rounded-2xl border border-border bg-surface p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-accent/10 px-2.5 py-0.5 font-mono text-accent">
            {study.status}
          </span>
          <span className="font-mono text-muted">{study.timeframe}</span>
          {study.doi && (
            <a
              href={`https://doi.org/${study.doi}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-accent hover:underline"
            >
              DOI: {study.doi} ↗
            </a>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {study.title}
        </h1>
        <p className="mt-2 text-xs text-muted">{study.institution}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {study.headlineMetrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-border bg-canvas p-3">
              <div className="text-[11px] text-muted">{m.label}</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-foreground">
                {m.value}
              </div>
              {m.context && <div className="text-[11px] text-muted">{m.context}</div>}
            </div>
          ))}
        </div>
      </header>

      <div className="mt-8 space-y-6">
        <ResearchBlock number="02 · RESEARCH OVERVIEW" title="Overview">
          <p>{study.overview}</p>
        </ResearchBlock>

        <div className="grid gap-6 md:grid-cols-2">
          <ResearchBlock number="03 · MOTIVATION" title="Research Motivation">
            <p>{study.motivation}</p>
          </ResearchBlock>
          <ResearchBlock number="04 · PROBLEM STATEMENT" title="Problem Statement">
            <p>{study.problemStatement}</p>
          </ResearchBlock>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <ResearchBlock number="05 · RESEARCH QUESTIONS" title="Research Questions">
            <ul className="space-y-2">
              {study.researchQuestions.map((q) => (
                <li key={q}>• {q}</li>
              ))}
            </ul>
          </ResearchBlock>
          <ResearchBlock number="06 · OBJECTIVES" title="Objectives">
            <ul className="space-y-2">
              {study.objectives.map((o) => (
                <li key={o}>• {o}</li>
              ))}
            </ul>
          </ResearchBlock>
        </div>

        <ResearchBlock number="07 · RELATED WORK & GAP" title="Related Work and Research Gap">
          <p>{study.relatedWorkGap}</p>
        </ResearchBlock>

        <ResearchBlock number="08 · METHODOLOGY" title="Proposed Methodology">
          <ol className="list-decimal space-y-2 pl-5">
            {study.methodology.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
        </ResearchBlock>

        <ResearchBlock number="09 · SYSTEM ARCHITECTURE" title="Architecture Specification">
          <ul className="space-y-1.5 font-mono text-xs">
            {study.architectureSummary.map((line) => (
              <li key={line} className="rounded border border-border bg-canvas px-3 py-2 text-foreground">
                {line}
              </li>
            ))}
          </ul>
        </ResearchBlock>

        {study.figures.length > 0 && (
          <section className="rounded-xl border border-border bg-surface p-6">
            <p className="font-mono text-xs text-accent">SCIENTIFIC FIGURES &amp; VISUALIZATIONS</p>
            <h2 className="mt-1 text-lg font-semibold text-foreground">
              Architecture Diagrams &amp; Qualitative Results
            </h2>
            <div className="mt-4 space-y-6">
              {study.figures.map((fig) => (
                <figure key={fig.src} className="rounded-xl border border-border bg-canvas p-3">
                  <Image
                    src={fig.src}
                    alt={fig.alt}
                    width={1100}
                    height={680}
                    className="mx-auto max-h-[460px] w-auto rounded-lg object-contain"
                  />
                  <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                    {fig.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <ResearchBlock number="10 · DATASET DESCRIPTION" title="Dataset & Governance">
            <ul className="space-y-2">
              {study.datasetDescription.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
          </ResearchBlock>
          <ResearchBlock number="11 · EXPERIMENTAL SETUP" title="Hardware, Software & Protocol">
            <ul className="space-y-2">
              {study.experimentalSetup.map((e) => (
                <li key={e}>• {e}</li>
              ))}
            </ul>
          </ResearchBlock>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <ResearchBlock number="12 · MODELS & ALGORITHMS" title="Evaluated Configurations">
            <ul className="space-y-2">
              {study.modelsAndAlgorithms.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
          </ResearchBlock>
          <ResearchBlock number="13 · EVALUATION METRICS" title="Quantitative Metrics">
            <ul className="space-y-2">
              {study.evaluationMetrics.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
          </ResearchBlock>
        </div>

        <ResearchBlock number="14 · EXPERIMENTAL RESULTS" title="Reported Findings">
          <ul className="space-y-2 text-foreground/90">
            {study.experimentalResults.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </ResearchBlock>

        {(study.ablationRows || study.siameseComparisonRows) && (
          <section className="space-y-5 rounded-xl border border-border bg-surface p-6">
            <div>
              <p className="font-mono text-xs text-accent">15 · ABLATION &amp; COMPARATIVE STUDY</p>
              <h2 className="mt-1 text-lg font-semibold text-foreground">
                Quantitative Ablation Analysis
              </h2>
              {study.ablationSummary && (
                <p className="mt-2 text-sm text-muted">{study.ablationSummary}</p>
              )}
            </div>

            {study.ablationRows && (
              <>
                <EmbraceAblationChart rows={study.ablationRows} />
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border font-mono text-muted">
                      <tr>
                        <th className="py-2 pr-3">Config</th>
                        <th className="py-2 pr-3">Dice</th>
                        <th className="py-2 pr-3">IoU</th>
                        <th className="py-2 pr-3">Stage Acc</th>
                        <th className="py-2 pr-3">Stage F1</th>
                        <th className="py-2 pr-3">Sym Bal Acc</th>
                        <th className="py-2 pr-3">Sym F1</th>
                        <th className="py-2">QWK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border font-mono">
                      {study.ablationRows.map((row) => (
                        <tr key={row.config} className="text-foreground">
                          <td className="py-2 pr-3 font-sans font-medium">{row.config}</td>
                          <td className="py-2 pr-3">{row.dice?.toFixed(3) ?? "NA"}</td>
                          <td className="py-2 pr-3">{row.iou?.toFixed(3) ?? "NA"}</td>
                          <td className="py-2 pr-3">{row.stageAcc?.toFixed(3) ?? "NA"}</td>
                          <td className="py-2 pr-3">{row.stageF1 ?? "NA"}</td>
                          <td className="py-2 pr-3">{row.symBalAcc?.toFixed(3) ?? "NA"}</td>
                          <td className="py-2 pr-3">{row.symMacroF1?.toFixed(3) ?? "NA"}</td>
                          <td className="py-2">{row.qwk?.toFixed(3) ?? "NA"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {study.siameseComparisonRows && (
              <>
                <SiameseComparisonChart rows={study.siameseComparisonRows} />
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border font-mono text-muted">
                      <tr>
                        <th className="py-2 pr-3">Configuration</th>
                        <th className="py-2 pr-3">Dice</th>
                        <th className="py-2 pr-3">IoU</th>
                        <th className="py-2 pr-3">MAE(S)</th>
                        <th className="py-2 pr-3">MAE(R)</th>
                        <th className="py-2 pr-3">Grade Acc</th>
                        <th className="py-2">τ*</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border font-mono">
                      {study.siameseComparisonRows.map((row) => (
                        <tr key={row.configuration} className="text-foreground">
                          <td className="py-2 pr-3 font-sans font-medium">{row.configuration}</td>
                          <td className="py-2 pr-3">{row.dice.toFixed(3)}</td>
                          <td className="py-2 pr-3">{row.iou.toFixed(3)}</td>
                          <td className="py-2 pr-3">{row.maeS?.toFixed(3) ?? "—"}</td>
                          <td className="py-2 pr-3">{row.maeR?.toFixed(3) ?? "—"}</td>
                          <td className="py-2 pr-3">
                            {row.gradeAcc !== null ? `${row.gradeAcc.toFixed(2)}%` : "—"}
                          </td>
                          <td className="py-2">{row.threshold.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <ResearchBlock number="16 · LIMITATIONS" title="Methodological Limitations & Caveats">
            <ul className="space-y-2">
              {study.limitations.map((l) => (
                <li key={l}>• {l}</li>
              ))}
            </ul>
          </ResearchBlock>
          <ResearchBlock number="17 · CONTRIBUTIONS" title="Key Research Contributions">
            <ul className="space-y-2">
              {study.contributions.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </ResearchBlock>
        </div>

        <ResearchBlock number="18 · FUTURE WORK" title="Next Research Directions">
          <ul className="space-y-2">
            {study.futureWork.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </ResearchBlock>

        <ResearchBlock number="19 · PUBLICATIONS & REFERENCES" title="Key References">
          <ul className="space-y-1.5 text-xs">
            {study.references.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </ResearchBlock>
      </div>
    </div>
  );
}
