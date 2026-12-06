import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionFade } from "@/components/ui/MotionFade";
import { AWARDS_AND_HIGHLIGHTS, PROFILE, VISITOR_PATHWAYS } from "@/data/profile";
import { RESEARCH_STUDIES } from "@/data/research";
import { PUBLICATIONS } from "@/data/publications";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCES } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { SKILL_GROUPS } from "@/data/skills";

export default function HomePage() {
  const featuredResearch = RESEARCH_STUDIES.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <div>
      <HeroSection />

      {/* 1. Professional Introduction & Audience Pathways */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="01 · Professional Profile"
          title="Where rigorous AI research meets production software engineering"
          description={PROFILE.bioShort}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {VISITOR_PATHWAYS.map((pathway, idx) => (
            <MotionFade key={pathway.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {pathway.audience}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {pathway.headline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pathway.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-1.5 border-t border-border pt-4">
                  {pathway.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center justify-between text-xs font-medium text-foreground hover:text-accent"
                    >
                      <span>{l.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </MotionFade>
          ))}
        </div>
      </section>

      {/* 2. Research Interests */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading
            eyebrow="02 · Research & Technical Domains"
            title="Core areas of investigation and engineering"
          />
          <div className="mt-6 flex flex-wrap gap-2.5">
            {PROFILE.researchInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-lg border border-border bg-canvas px-3.5 py-1.5 text-xs font-medium text-foreground"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Research */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="03 · Featured Research"
            title="Spatially interpretable medical vision & multimodal clinical AI"
            description="Every quantitative metric below is traced directly to my thesis, revised manuscripts, or competition documentation."
          />
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            All research studies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredResearch.map((study) => (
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
                      width={640}
                      height={360}
                      className="h-44 w-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-accent/10 px-2 py-0.5 font-mono text-accent">
                      {study.status}
                    </span>
                    <span className="font-mono text-muted">{study.timeframe}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                    {study.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-4">
                    {study.overview}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {study.headlineMetrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="rounded-md border border-border bg-canvas p-2.5">
                        <div className="text-[11px] text-muted">{m.label}</div>
                        <div className="font-mono text-sm font-semibold text-foreground">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-border px-6 py-3.5">
                <Link
                  href={`/research/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  Read full methodology & results <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Selected Publications */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="04 · Publications & Thesis"
              title="Selected academic output"
            />
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View full bibliography <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 space-y-4">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.id}
                className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-4xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-accent">{pub.year}</span>
                    <span className="rounded border border-border bg-canvas px-2 py-0.5 text-muted">
                      {pub.type}
                    </span>
                    <span className="text-muted">{pub.status}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {pub.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{pub.authors}</p>
                  <p className="mt-1 text-xs italic text-muted">{pub.venue}</p>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent hover:bg-accent/20"
                    >
                      DOI
                    </a>
                  )}
                  <Link
                    href="/publications"
                    className="rounded-md border border-border bg-canvas px-3 py-1.5 text-xs text-foreground hover:border-accent/50"
                  >
                    BibTeX
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Engineering Projects + AI Lab & Assistant CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="05 · Engineering & Systems"
            title="Applied AI systems, full-stack platforms, and vision pipelines"
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Explore all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-accent">{project.category}</span>
                  <span className="text-muted">{project.status}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>
                <ul className="mt-4 space-y-1 text-xs text-foreground/90">
                  {project.keyResults.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 border-t border-border pt-3.5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  Inspect technical architecture <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link
            href="/demos"
            className="group rounded-xl border border-accent/30 bg-accent/5 p-6 transition-colors hover:border-accent"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-accent">
              <FlaskConical className="h-4 w-4" />
              INTERACTIVE AI LABORATORY
            </div>
            <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-accent">
              Test live OpenCV preprocessing, EMBRACE ablation explorer & VLM/FL prototypes
            </h3>
            <p className="mt-1 text-xs text-muted">
              Real server-side image processing and honest prototype boundaries with zero fabricated inference.
            </p>
          </Link>

          <Link
            href="/assistant"
            className="group rounded-xl border border-accent-violet/30 bg-accent-violet/5 p-6 transition-colors hover:border-accent-violet"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-accent-violet">
              <Sparkles className="h-4 w-4" />
              ANWAR AI — GROUNDED RAG ASSISTANT
            </div>
            <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-accent-violet">
              Ask questions about my thesis, publications, coursework & engineering stack
            </h3>
            <p className="mt-1 text-xs text-muted">
              Answers strictly from verified portfolio and thesis documents with inline source citations.
            </p>
          </Link>
        </div>
      </section>

      {/* 6 & 7. Experience & Education Snapshot */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                  <Briefcase className="h-4 w-4" /> 06 · Experience
                </div>
                <Link href="/experience" className="text-xs font-medium text-accent hover:underline">
                  Full timeline →
                </Link>
              </div>
              <div className="mt-6 space-y-4">
                {EXPERIENCES.slice(0, 4).map((exp) => (
                  <div key={exp.id} className="rounded-xl border border-border bg-surface p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{exp.role}</h3>
                      <span className="font-mono text-xs text-muted">{exp.period}</span>
                    </div>
                    <p className="text-xs font-medium text-accent">{exp.organization}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                  <GraduationCap className="h-4 w-4" /> 07 · Education
                </div>
                <Link href="/education" className="text-xs font-medium text-accent hover:underline">
                  Academic details →
                </Link>
              </div>
              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="rounded-xl border border-border bg-surface p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {edu.degree} — {edu.field}
                      </h3>
                      <span className="font-mono text-xs text-muted">{edu.period}</span>
                    </div>
                    <p className="text-xs font-medium text-accent">
                      {edu.institution} · {edu.country}
                    </p>
                    {edu.gpaOrScore && (
                      <p className="mt-1.5 font-mono text-xs text-foreground">{edu.gpaOrScore}</p>
                    )}
                    {edu.thesisTitle && (
                      <p className="mt-1.5 text-xs text-muted">
                        <span className="font-medium text-foreground">Thesis:</span> {edu.thesisTitle}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Technical Expertise */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="08 · Technical Expertise"
            title="Verified engineering and research stack"
          />
          <Link href="/skills" className="text-sm font-medium text-accent hover:underline">
            Full evidence matrix →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                {group.id === "ai-dl" && <Cpu className="h-4 w-4 text-accent" />}
                {group.id === "cv-medical" && <Layers className="h-4 w-4 text-accent" />}
                {group.id === "vlm-genai" && <Sparkles className="h-4 w-4 text-accent" />}
                {group.id === "swe-fullstack" && <BookOpen className="h-4 w-4 text-accent" />}
                {group.id === "data-infra" && <Layers className="h-4 w-4 text-accent" />}
                <span>{group.title}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <span
                    key={s.name}
                    className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs text-muted"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Awards & Achievements */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="09 · Awards & Scholarships"
            title="Verified honors and competitive recognition"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {AWARDS_AND_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                    <Award className="h-4 w-4" /> {item.year}
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-accent hover:underline"
                    >
                      Verify result ↗
                    </a>
                  )}
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted">{item.organization}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 & 11. Research Collaboration & Contact */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-accent/30 bg-surface p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                10 · Collaboration & Opportunities
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
                Open to AI/ML Engineering roles, Computer Vision R&D, and academic collaborations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {PROFILE.availability} Whether you are evaluating candidates for full-stack AI engineering,
                computer vision research, or international medical AI collaborations, I welcome a conversation.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-accent-strong"
              >
                <Mail className="h-4 w-4" /> Contact Me
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-canvas px-5 py-3 text-sm font-medium text-foreground hover:border-accent/50"
              >
                Review Full CV & References
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
