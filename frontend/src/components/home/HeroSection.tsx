"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, Mail, Microscope } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border scientific-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {PROFILE.primaryPositioning}
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {PROFILE.name}
              <span className="ml-3 text-2xl font-normal text-muted sm:text-3xl">
                ({PROFILE.chineseName})
              </span>
            </h1>

            <p className="mt-4 text-xl font-medium tracking-tight text-foreground/90 sm:text-2xl">
              {PROFILE.headline}
            </p>

            <p className="mt-3 font-mono text-xs text-accent sm:text-sm">
              {PROFILE.subheadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              {PROFILE.statement}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/research"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-strong"
              >
                Explore Research
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
              >
                View Projects
              </Link>
              <a
                href="/cv/Anwar_Hussain_Sofi_CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
              >
                <Download className="h-4 w-4 text-accent" />
                Download CV
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-6 text-xs text-muted">
              {SOCIAL_LINKS.slice(0, 6).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-surface/95 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 font-mono text-sm font-bold text-accent">
                    {PROFILE.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Research & Engineering Dossier</p>
                    <p className="text-xs text-muted">ORCID {PROFILE.orcid}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-border bg-elevated px-2 py-1 font-mono text-[11px] text-muted">
                  <Microscope className="h-3.5 w-3.5 text-accent" />
                  Verified
                </span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-border bg-canvas">
                <Image
                  src="/images/research/embrace-architecture.png"
                  alt="EMBRACE-MTL architecture overview from M.Sc. thesis"
                  width={900}
                  height={620}
                  className="h-44 w-full object-cover object-top"
                  priority
                />
                <div className="border-t border-border px-3 py-2 text-[11px] text-muted">
                  Featured Architecture: EMBRACE-MTL (ResNet-50 + C-MSFF + U-Net Decoder)
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-canvas p-3">
                  <dt className="text-[11px] text-muted">M.Sc. Applied AI (NTOU)</dt>
                  <dd className="mt-0.5 font-mono text-base font-semibold text-foreground">
                    GPA 3.9 / 4.0
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-3">
                  <dt className="text-[11px] text-muted">EMBRACE Held-Out Test</dt>
                  <dd className="mt-0.5 font-mono text-base font-semibold text-accent">
                    Dice 0.781 · AUC 1.000
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-3">
                  <dt className="text-[11px] text-muted">2025 Best AI Awards</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-foreground">
                    Excellent Award
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-3">
                  <dt className="text-[11px] text-muted">Current Affiliation</dt>
                  <dd className="mt-0.5 text-xs font-semibold text-foreground">
                    NTUT Ph.D. · TAO Digital AI
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
