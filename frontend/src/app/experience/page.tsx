import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCES } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional software engineering, AI research, and data science internship timeline for Anwar Hussain Sofi.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Experience"
        title="Professional & Research Experience"
        description="Verified industry internships and graduate research roles across AI engineering, computer vision, data science, and web development."
      />

      <div className="mt-10 space-y-6 border-l border-border pl-6">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-xl border border-border bg-surface p-6"
          >
            <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-canvas" />
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="font-mono text-xs text-accent">{exp.employmentType}</span>
                <h2 className="mt-1 text-lg font-semibold text-foreground">{exp.role}</h2>
                <p className="text-sm font-medium text-muted">
                  {exp.organization} · {exp.location}
                </p>
              </div>
              <span className="rounded-md border border-border bg-canvas px-3 py-1 font-mono text-xs text-foreground">
                {exp.period}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">{exp.summary}</p>

            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-foreground">
              Responsibilities &amp; Contributions
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {exp.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] text-muted">
              Source: {exp.sourceDoc}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
