"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PUBLICATIONS } from "@/data/publications";
import type { PublicationType } from "@/types/portfolio";

const FILTERS: ("All" | PublicationType)[] = [
  "All",
  "Preprint / Manuscript",
  "Journal Article",
  "Master's Thesis",
];

export default function PublicationsPage() {
  const [filter, setFilter] = useState<"All" | PublicationType>("All");
  const [openBibId, setOpenBibId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(
    () => (filter === "All" ? PUBLICATIONS : PUBLICATIONS.filter((p) => p.type === filter)),
    [filter]
  );

  const copyBib = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      toast.success("BibTeX copied to clipboard");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Could not access clipboard");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Bibliography"
        title="Publications & Academic Thesis"
        description="Verified bibliographic records across journal publications, preprints/manuscripts, and my Master's thesis. Unconfirmed author orderings or pending PDFs are transparently noted."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === f
                ? "bg-accent text-slate-950 font-semibold"
                : "border border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {items.map((pub) => (
          <article key={pub.id} className="rounded-xl border border-border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold text-accent">{pub.year}</span>
                <span className="rounded border border-border bg-canvas px-2 py-0.5 text-foreground">
                  {pub.type}
                </span>
                <span className="text-muted">{pub.status}</span>
              </div>
              <span className="font-mono text-muted">{pub.researchTopic}</span>
            </div>

            <h2 className="mt-3 text-lg font-semibold text-foreground">{pub.title}</h2>
            <p className="mt-1 text-sm text-muted">{pub.authors}</p>
            <p className="mt-1 text-xs italic text-muted">
              {pub.venue}
              {pub.pages ? `, pp. ${pub.pages}` : ""}
              {pub.issn ? ` · ISSN: ${pub.issn}` : ""}
            </p>
            {pub.doi && (
              <p className="mt-1 font-mono text-xs text-accent">DOI: {pub.doi}</p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-muted">{pub.abstract}</p>

            {pub.verificationNote && (
              <p className="mt-3 rounded-md border border-border bg-canvas px-3 py-2 text-xs text-muted">
                Verification note: {pub.verificationNote}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {pub.externalUrl && (
                <a
                  href={pub.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent/10 border border-accent/40 px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent/20"
                >
                  Open DOI / External Record <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setOpenBibId(openBibId === pub.id ? null : pub.id)}
                className="rounded-md border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/50"
              >
                {openBibId === pub.id ? "Hide BibTeX" : "Show BibTeX"}
              </button>
              <button
                type="button"
                onClick={() => copyBib(pub.id, pub.bibtex)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-muted hover:text-foreground"
              >
                {copiedId === pub.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy BibTeX
                  </>
                )}
              </button>
            </div>

            {openBibId === pub.id && (
              <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-canvas p-4 font-mono text-xs text-foreground">
                {pub.bibtex}
              </pre>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
