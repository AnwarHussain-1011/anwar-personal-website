import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/skills";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Verified AI, computer vision, vision-language modeling, and full-stack software engineering skills backed by project and coursework evidence.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Skills & Evidence"
        title="Technical Expertise Matrix"
        description="Every skill listed below is backed directly by verified research, internships, official coursework, or shipped projects—without arbitrary percentage bars."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <section key={group.id} className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold text-foreground">{group.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{group.description}</p>
            <div className="mt-5 space-y-2.5">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-lg border border-border bg-canvas p-3"
                >
                  <div className="text-sm font-medium text-foreground">{skill.name}</div>
                  <div className="mt-0.5 text-xs text-muted">Evidence: {skill.evidence}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
