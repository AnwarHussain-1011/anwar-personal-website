import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AWARDS_AND_HIGHLIGHTS, PROFILE, REFERENCES } from "@/data/profile";
import { EDUCATION } from "@/data/education";
import { EXPERIENCES } from "@/data/experience";
import { PUBLICATIONS } from "@/data/publications";
import { SKILL_GROUPS } from "@/data/skills";
import { PrintCvButton } from "@/components/ui/PrintCvButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "Interactive and downloadable Curriculum Vitae for Anwar Hussain Sofi.",
};

export default function CvPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 no-print">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title={PROFILE.name}
          description={PROFILE.primaryPositioning}
        />
        <div className="flex flex-wrap gap-2">
          <a
            href="/cv/Anwar_Hussain_Sofi_CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-accent-strong"
          >
            <Download className="h-4 w-4" /> Download PDF
          </a>
          <a
            href="/cv/Anwar_Hussain_Sofi_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-accent/50"
          >
            <ExternalLink className="h-4 w-4" /> View PDF
          </a>
          <PrintCvButton />
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-accent/25 bg-accent/5 px-4 py-3 text-xs text-muted no-print">
        Note: The attached PDF at <code className="font-mono text-foreground">/cv/Anwar_Hussain_Sofi_CV.pdf</code> is
        sourced directly from <code className="font-mono text-foreground">Anwar_2026 (2).pdf</code>. The structured
        view below also incorporates verified transcripts, ORCID/DBLP/Scholar links, and Fall 2026 NTUT enrollment.
      </div>

      <article className="mt-8 space-y-8 rounded-2xl border border-border bg-surface p-8">
        {/* Header */}
        <header className="border-b border-border pb-6">
          <h2 className="text-2xl font-bold text-foreground">
            {PROFILE.name} ({PROFILE.chineseName})
          </h2>
          <p className="mt-1 text-sm text-accent">{PROFILE.primaryPositioning}</p>
          <p className="mt-2 text-xs text-muted">
            {PROFILE.location} · {PROFILE.email} · {PROFILE.phone} · ORCID: {PROFILE.orcid}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{PROFILE.bioShort}</p>
        </header>

        {/* Education */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Education</h3>
          <div className="mt-3 space-y-3">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="flex flex-col justify-between gap-1 sm:flex-row">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {edu.degree} — {edu.field}
                  </p>
                  <p className="text-xs text-muted">
                    {edu.institution}, {edu.country}
                  </p>
                  {edu.thesisTitle && (
                    <p className="text-xs text-muted">Thesis: {edu.thesisTitle}</p>
                  )}
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-xs text-foreground">{edu.period}</p>
                  {edu.gpaOrScore && (
                    <p className="font-mono text-xs text-accent">{edu.gpaOrScore}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Publications &amp; Thesis
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            {PUBLICATIONS.map((p) => (
              <li key={p.id}>
                <span className="font-medium text-foreground">{p.title}</span>
                <span className="text-xs text-muted">
                  {" "}
                  — {p.venue} ({p.year}, {p.status})
                  {p.doi ? ` · DOI: ${p.doi}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Experience
          </h3>
          <div className="mt-3 space-y-4">
            {EXPERIENCES.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {e.role} — <span className="font-normal text-muted">{e.organization}</span>
                  </p>
                  <span className="font-mono text-xs text-muted">{e.period}</span>
                </div>
                <ul className="mt-1 space-y-1 text-xs text-muted">
                  {e.responsibilities.slice(0, 2).map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Technical Skills
          </h3>
          <div className="mt-3 space-y-1.5 text-xs text-muted">
            {SKILL_GROUPS.map((g) => (
              <p key={g.id}>
                <span className="font-semibold text-foreground">{g.title}:</span>{" "}
                {g.skills.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Honors &amp; Awards
          </h3>
          <ul className="mt-2 space-y-1 text-xs text-muted">
            {AWARDS_AND_HIGHLIGHTS.map((a) => (
              <li key={a.title}>
                • <span className="font-semibold text-foreground">{a.year}</span> — {a.title} ({a.organization})
              </li>
            ))}
          </ul>
        </section>

        {/* References */}
        <section>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            References
          </h3>
          <div className="mt-2 grid gap-4 sm:grid-cols-2 text-xs text-muted">
            {REFERENCES.map((r) => (
              <div key={r.email}>
                <p className="font-semibold text-foreground">{r.name}</p>
                <p>{r.title}, {r.institution}</p>
                <p className="font-mono text-accent">{r.email}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
