import type { MetadataRoute } from "next";
import { RESEARCH_STUDIES } from "@/data/research";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/experience",
    "/education",
    "/research",
    "/publications",
    "/projects",
    "/demos",
    "/assistant",
    "/skills",
    "/cv",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const researchRoutes = RESEARCH_STUDIES.map((study) => ({
    url: `${baseUrl}/research/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...researchRoutes, ...projectRoutes];
}
