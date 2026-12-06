import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RESEARCH_STUDIES, RESEARCH_THEMES } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Academic research portfolio of Anwar Hussain Sofi: EMBRACE-MTL, SiameseCV, Embryologist AI Assistant (VLM), ST-MIND, and PhD research agenda.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Research Portfolio"
        title="Scientific Investigations & Methodology"
        description="Structured for professors, PhD supervisors, and research committees. Each study clearly distinguishes completed thesis research, submitted manuscripts, award-winning prototypes, and proposed doctoral directions."
      />

      <div className="mt-12 space-y-14">
        {RESEARCH_THEMES.map((theme) => {
          const studies = RESEARCH_STUDIES.filter((s) => s.theme === theme.id);
          return (
            <section key={theme.id} className="space-y-6">
              <div className="border-b border-border pb-3">
                <p className="font-mono text-xs text-accent">THEME {theme.code}</p>
                <h2 className="mt-1 text-xl font-semibold text-foreground">{theme.title}</h2>
                <p className="mt-1 text-sm text-muted">{theme.summary}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {studies.map((study) => (
                  <article
                    key={study.slug}
                    className="flex flex-col justify-between rounded-xl border border-border bg-surface overflow-hidden"
                  >
                    <div>
                      {study.figures[0] && (
                        <div className="border-b border-border bg-canvas">
                          <Image
                            src={study.figures[0].src}
                            alt={study.figures[0].alt}
                            width={720}
                            height={400}
                            className="h-48 w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="rounded bg-accent/10 px-2.5 py-0.5 font-mono text-accent">
                            {study.status}
                          </span>
                          <span className="font-mono text-muted">{study.timeframe}</span>
                        </div>
                        <h3 className="mt-3 text-lg font-semibold text-foreground">
                          {study.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted">{study.institution}</p>
                        {study.doi && (
                          <p className="mt-1 font-mono text-xs text-accent">DOI: {study.doi}</p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {study.overview}
                        </p>

                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          {study.headlineMetrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-lg border border-border bg-canvas p-2.5"
                            >
                              <div className="text-[11px] text-muted">{m.label}</div>
                              <div className="font-mono text-sm font-semibold text-foreground">
                                {m.value}
                              </div>
                              {m.context && (
                                <div className="text-[10px] text-muted">{m.context}</div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border px-6 py-4">
                      <Link
                        href={`/research/${study.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      >
                        Inspect full 19-part research breakdown <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
