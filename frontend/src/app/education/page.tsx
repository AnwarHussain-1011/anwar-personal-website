import type { Metadata } from "next";
import { ExternalLink, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CERTIFICATIONS_AND_TRAINING, EDUCATION } from "@/data/education";

export const metadata: Metadata = {
  title: "Education & Training",
  description:
    "Academic degrees, transcripts, Master's thesis, scholarships, and specialized technical training of Anwar Hussain Sofi.",
};

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Education"
        title="Academic Qualifications & Training"
        description="Degrees, verified GPA/CGPA records, Master's thesis details, scholarships, and specialized laboratory training."
      />

      <div className="mt-10 space-y-8">
        {EDUCATION.map((edu) => (
          <section key={edu.id} className="rounded-xl border border-border bg-surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <GraduationCap className="h-4 w-4" />
                  {edu.status}
                </div>
                <h2 className="mt-1 text-xl font-semibold text-foreground">
                  {edu.degree} in {edu.field}
                </h2>
                <p className="mt-1 text-sm font-medium text-muted">
                  {edu.institution} · {edu.country}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-md border border-border bg-canvas px-3 py-1 font-mono text-xs text-foreground">
                  {edu.period}
                </span>
                {edu.gpaOrScore && (
                  <p className="mt-2 font-mono text-xs font-semibold text-accent">
                    {edu.gpaOrScore}
                  </p>
                )}
              </div>
            </div>

            {edu.thesisTitle && (
              <div className="mt-4 rounded-lg border border-accent/25 bg-accent/5 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Thesis / Capstone
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">{edu.thesisTitle}</p>
                {edu.advisor && (
                  <p className="mt-1 text-xs text-muted">Advisor: {edu.advisor}</p>
                )}
                {edu.committee && edu.committee.length > 0 && (
                  <p className="mt-0.5 text-xs text-muted">
                    Defense Committee: {edu.committee.join(", ")}
                  </p>
                )}
              </div>
            )}

            {edu.notes && (
              <p className="mt-4 text-xs leading-relaxed text-muted">{edu.notes}</p>
            )}

            {edu.honors && edu.honors.length > 0 && (
              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Honors &amp; Scholarships
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {edu.honors.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
            )}

            {edu.coursework.length > 0 && (
              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Verified Coursework (from Official Transcripts)
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {edu.coursework.map((course) => (
                    <div
                      key={`${course.name}-${course.code}`}
                      className="flex items-center justify-between rounded-md border border-border bg-canvas px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-medium text-foreground">{course.name}</span>
                        {course.code && (
                          <span className="ml-2 font-mono text-[11px] text-muted">
                            {course.code}
                          </span>
                        )}
                      </div>
                      {course.grade && (
                        <span className="font-mono font-semibold text-accent">
                          {course.grade}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 font-mono text-[11px] text-muted">
              Verified against: {edu.sourceDoc}
            </p>
          </section>
        ))}
      </div>

      {/* Specialized Training & Certifications */}
      <section className="mt-14">
        <SectionHeading
          eyebrow="Training & Certifications"
          title="Specialized Programs, Bootcamps & Language Credentials"
        />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS_AND_TRAINING.map((cert) => (
            <div key={cert.title} className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">{cert.title}</h3>
                <span className="font-mono text-xs text-accent shrink-0">{cert.date}</span>
              </div>
              <p className="mt-1 text-xs font-medium text-muted">{cert.issuer}</p>
              <ul className="mt-3 space-y-1 text-xs text-muted">
                {cert.details.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                >
                  Verify credential <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
