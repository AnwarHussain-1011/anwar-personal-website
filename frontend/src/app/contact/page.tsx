"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MessageSquare, Phone, Send, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { apiFetch } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  category: z.enum([
    "Job opportunity",
    "Internship",
    "PhD opportunity",
    "Research collaboration",
    "Technical discussion",
    "Other",
  ]),
  subject: z.string().min(4, "Subject must be at least 4 characters").max(150),
  message: z.string().min(15, "Message must be at least 15 characters").max(3000),
  honeypot: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      category: "Research collaboration",
      honeypot: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    setSubmittedNote(null);

    const isLocalHost =
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
    const hasCustomBackend = Boolean(process.env.NEXT_PUBLIC_API_BASE_URL);

    try {
      if (isLocalHost || hasCustomBackend) {
        const resp = await apiFetch<{ status: string; message: string; reference_id: string }>(
          "/api/v1/contact",
          {
            method: "POST",
            body: JSON.stringify(values),
          }
        );
        toast.success("Message submitted successfully");
        setSubmittedNote(`${resp.message} (Ref: ${resp.reference_id})`);
        reset({ category: values.category, honeypot: "" });
        return;
      }
      throw new Error("Using Netlify Forms");
    } catch {
      try {
        const body = new URLSearchParams({
          "form-name": "contact",
          "bot-field": values.honeypot || "",
          name: values.name,
          email: values.email,
          category: values.category,
          subject: values.subject,
          message: values.message,
        });
        const netlifyRes = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        });
        if (!netlifyRes.ok) {
          throw new Error(`Netlify Forms error (${netlifyRes.status})`);
        }
        toast.success("Message sent successfully!");
        setSubmittedNote("Your message has been received. Thank you for reaching out!");
        reset({ category: values.category, honeypot: "" });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Contact service unavailable.";
        toast.error(
          `Could not send message (${msg}). You can email sofianwar2001@gmail.com directly.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Contact"
        title="Get in Touch"
        description="For AI/ML engineering roles, internships, PhD collaborations, research discussions, or academic inquiries."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground">Direct Contact Channels</h2>
            <div className="flex items-start gap-3 text-sm">
              <Mail className="mt-0.5 h-4 w-4 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted">Email</p>
                <a href={`mailto:${PROFILE.email}`} className="font-mono text-accent hover:underline">
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Phone className="mt-0.5 h-4 w-4 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted">Phone (Taiwan)</p>
                <p className="font-mono text-foreground">{PROFILE.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MessageSquare className="mt-0.5 h-4 w-4 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted">WhatsApp</p>
                <p className="font-mono text-foreground">{PROFILE.whatsapp}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-base font-semibold text-foreground">Verified Academic &amp; Developer Profiles</h2>
            <ul className="mt-4 space-y-2 text-xs">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label} className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0 last:pb-0">
                  <span className="font-medium text-foreground">{link.label}</span>
                  <a
                    href={link.href}
                    target={link.kind === "email" ? undefined : "_blank"}
                    rel={link.kind === "email" ? undefined : "noreferrer"}
                    className="font-mono text-accent hover:underline"
                  >
                    {link.handle} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 text-xs text-muted">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Privacy &amp; Data Handling Notice
            </div>
            <p className="mt-2 leading-relaxed">
              Messages submitted via this form are validated with Zod and Pydantic, rate-limited,
              and stored only to respond to your inquiry. No tracking cookies or third-party ad
              trackers are used.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-lg font-semibold text-foreground">Send a Message</h2>

            {/* Honeypot field for spam protection */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
              {...register("honeypot")}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-foreground">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                  placeholder="Dr. / Hiring Manager Name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-foreground">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                  placeholder="name@organization.edu"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className="block text-xs font-medium text-foreground">
                  Purpose of Contact
                </label>
                <select
                  id="category"
                  {...register("category")}
                  className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="Job opportunity">Job opportunity</option>
                  <option value="Internship">Internship</option>
                  <option value="PhD opportunity">PhD opportunity</option>
                  <option value="Research collaboration">Research collaboration</option>
                  <option value="Technical discussion">Technical discussion</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  {...register("subject")}
                  className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                  placeholder="Collaboration / Role Inquiry"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                {...register("message")}
                className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                placeholder="Share details regarding the opportunity, research topic, or technical discussion..."
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>
              )}
            </div>

            {submittedNote && (
              <div className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-xs text-foreground">
                {submittedNote}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-strong disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending..." : "Submit Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
