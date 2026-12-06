import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROFILE } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anwar Hussain Sofi | AI Engineer & Researcher",
    template: "%s | Anwar Hussain Sofi",
  },
  description:
    "AI Engineer and Researcher specializing in Computer Vision, Medical Image Analysis, Multi-Task Deep Learning, Vision-Language Models, and Full-Stack AI Systems.",
  keywords: [
    "Anwar Hussain Sofi",
    "AI Engineer",
    "Machine Learning Engineer",
    "Computer Vision Researcher",
    "Medical Image Analysis",
    "EMBRACE-MTL",
    "SiameseCV",
    "Vision-Language Models",
    "National Taiwan Ocean University",
    "NTUT",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Anwar Hussain Sofi | AI Engineer & Researcher",
    description: PROFILE.statement,
    siteName: "Anwar Hussain Sofi — AI Research & Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anwar Hussain Sofi | AI Engineer & Researcher",
    description: PROFILE.statement,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.chineseName,
    jobTitle: "AI Engineer & Researcher",
    email: `mailto:${PROFILE.email}`,
    url: siteUrl,
    sameAs: [
      "https://github.com/AnwarHussain-1011",
      "https://www.linkedin.com/in/anwar-hussain-sofi-b26a201a7/",
      "https://scholar.google.com/citations?user=2xVOXYoAAAAJ&hl=en",
      "https://dblp.org/pid/442/7759.html",
      "https://orcid.org/0000-0003-1769-7396",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "National Taiwan Ocean University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Dr. M.G.R. Educational and Research Institute",
      },
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-canvas font-sans text-foreground flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
