import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const textSections: { label: string; value: string }[] = [
    { label: "01 · Overview", value: project.overview },
    { label: "02 · Problem Being Solved", value: project.problem },
    { label: "03 · Motivation", value: project.motivation },
    { label: "05 · Dataset", value: project.dataset },
    { label: "06 · Data Preprocessing", value: project.preprocessing },
    { label: "07 · Model Selection", value: project.modelSelection },
    { label: "08 · Training Methodology", value: project.trainingMethodology },
    { label: "09 · Evaluation Metrics", value: project.evaluation },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
      </Link>

      <header className="mt-6 rounded-2xl border border-border bg-surface p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-accent/10 px-2.5 py-0.5 font-mono text-accent">
            {project.category}
          </span>
          <span className="font-mono text-muted">{project.status}</span>
          <span className="font-mono text-muted">· {project.timeframe}</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
          {project.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.repositoryUrl || project.repositoryNote) && (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4 text-xs">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent/10 border border-accent/40 px-3 py-1.5 font-medium text-accent hover:bg-accent/20"
              >
                GitHub Profile <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repositoryNote && (
              <span className="text-muted">{project.repositoryNote}</span>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
          <Image
            src={project.image}
            alt={project.title}
            width={1100}
            height={650}
            className="mx-auto max-h-[440px] w-auto rounded-lg object-contain"
          />
        </div>
      )}

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {textSections.map((sec) => (
          <section key={sec.label} className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs text-accent">{sec.label}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{sec.value}</p>
          </section>
        ))}
      </div>

      <div className="mt-6 space-y-5">
        <section className="rounded-xl border border-border bg-surface p-6">
          <h2 className="font-mono text-xs text-accent">04 · Technical Architecture</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {project.architecture.map((a) => (
              <li key={a}>• {a}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface p-6">
          <h2 className="font-mono text-xs text-accent">10 · Results &amp; 11 · Implementation</h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground/90">
            {project.results.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            {project.implementation.map((imp) => (
              <li key={imp}>• {imp}</li>
            ))}
          </ul>
        </section>

        <div className="grid gap-5 md:grid-cols-3">
          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs text-accent">12 · Challenges</h2>
            <ul className="mt-2 space-y-1.5 text-xs text-muted">
              {project.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs text-accent">13 · Limitations</h2>
            <ul className="mt-2 space-y-1.5 text-xs text-muted">
              {project.limitations.map((l) => (
                <li key={l}>• {l}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs text-accent">14 · Future Improvements</h2>
            <ul className="mt-2 space-y-1.5 text-xs text-muted">
              {project.futureImprovements.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
