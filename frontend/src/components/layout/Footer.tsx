import Link from "next/link";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent/10 font-mono text-xs font-semibold text-accent">
                AHS
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{PROFILE.name}</p>
                <p className="text-xs text-muted">{PROFILE.primaryPositioning}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              {PROFILE.statement}
            </p>
            <p className="mt-3 text-xs font-mono text-muted">
              ORCID: {PROFILE.orcid} · {PROFILE.location}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Portfolio Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-muted">
              <li><Link href="/about" className="hover:text-accent">About & Philosophy</Link></li>
              <li><Link href="/research" className="hover:text-accent">Research Studies</Link></li>
              <li><Link href="/publications" className="hover:text-accent">Publications</Link></li>
              <li><Link href="/projects" className="hover:text-accent">Projects</Link></li>
              <li><Link href="/demos" className="hover:text-accent">AI Laboratory</Link></li>
              <li><Link href="/assistant" className="hover:text-accent">Anwar AI Assistant</Link></li>
              <li><Link href="/cv" className="hover:text-accent">CV & Resume</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Academic & Engineering Profiles
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.kind === "email" ? undefined : "_blank"}
                    rel={link.kind === "email" ? undefined : "noreferrer"}
                    className="inline-flex items-center rounded-md border border-border bg-canvas px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">
              Direct: <a href={`mailto:${PROFILE.email}`} className="text-accent hover:underline">{PROFILE.email}</a> · {PROFILE.phone}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with verified research & engineering records.</p>
          <p>
            Next.js App Router · FastAPI · Strict Zero-Fabrication Integrity
          </p>
        </div>
      </div>
    </footer>
  );
}
