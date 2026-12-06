import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import HomePage from "@/app/page";
import ProjectsPage from "@/app/projects/page";
import PublicationsPage from "@/app/publications/page";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PROFILE } from "@/data/profile";
import { EDUCATION } from "@/data/education";
import { RESEARCH_STUDIES } from "@/data/research";

describe("Anwar Hussain Sofi Portfolio Integrity & UI", () => {
  it("renders verified profile identity and metrics on Homepage", () => {
    render(
      <ThemeProvider>
        <HomePage />
      </ThemeProvider>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(PROFILE.name);
    expect(screen.getAllByText(/GPA 3\.9 \/ 4\.0/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Dice 0\.781/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/0000-0003-1769-7396/i).length).toBeGreaterThan(0);
  });

  it("renders sticky navigation links including Research, AI Lab, Anwar AI, and CV", () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );
    const nav = screen.getByLabelText("Primary navigation");
    expect(within(nav).getByRole("link", { name: "Research" })).toHaveAttribute("href", "/research");
    expect(within(nav).getByRole("link", { name: "AI Lab" })).toHaveAttribute("href", "/demos");
    expect(within(nav).getByRole("link", { name: "Anwar AI" })).toHaveAttribute("href", "/assistant");
    expect(within(nav).getByRole("link", { name: "CV" })).toHaveAttribute("href", "/cv");
  });

  it("filters projects by category and search query", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("EMBRACE-MTL Embryo Assessment System")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Vision-Language Models" }));
    expect(screen.getByText(/Embryologist AI Assistant/i)).toBeInTheDocument();
    expect(screen.queryByText("TAO Legacy Assessment Tool")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    const search = screen.getByLabelText("Search projects");
    fireEvent.change(search, { target: { value: "Legacy" } });
    expect(screen.getByText("TAO Legacy Assessment Tool")).toBeInTheDocument();
  });

  it("filters publications by type and toggles BibTeX", () => {
    render(<PublicationsPage />);
    expect(screen.getByText(/Assessment of Cleavage-Stage Embryo Development/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Journal Article" }));
    expect(screen.getByRole("heading", { name: /ST-MIND/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show BibTeX" }));
    expect(screen.getByText(/@article\{sofi2023stmind/i)).toBeInTheDocument();
  });

  it("preserves verified transcript GPA/CGPA and thesis titles in data layer", () => {
    const ntou = EDUCATION.find((e) => e.id === "ntou-msc");
    const mgr = EDUCATION.find((e) => e.id === "mgr-btech");
    expect(ntou?.gpaOrScore).toContain("3.9 / 4.0");
    expect(mgr?.gpaOrScore).toContain("8.12 / 10");
    const embrace = RESEARCH_STUDIES.find((r) => r.slug === "embrace-mtl");
    expect(embrace?.doi).toBe("10.48550/arXiv.2607.10093");
  });
});
