import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { HeroSection } from "@/components/home/hero-section";
import { AboutTimeline } from "@/components/home/about-timeline";
import { CertificatesShowcase } from "@/components/home/certificates-showcase";
import { CertificatesBrowser } from "@/components/certificates/certificates-browser";
import { ProjectsBrowser } from "@/components/projects/projects-browser";
import { Navbar } from "@/components/layout/navbar";
import { ContactForm } from "@/components/home/contact-form";
import type { ProfileData, TimelineEntry, Certificate, CategoryWithProjects, ProjectsIntro } from "@/lib/types";

let mockPathname = "/";
let mockSearchParams = new URLSearchParams();

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useSearchParams: () => mockSearchParams,
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

describe("Component Tests & Edge-Case Fallbacks", () => {
  describe("HeroSection (Download CV fallback & Portrait frame)", () => {
    const baseProfile: ProfileData = {
      name: "Ivan Cañete",
      handle: "IC_Cañete",
      role: "Software Engineer",
      tagline: "Building cool things",
      portraitUrl: "",
      portraitAlt: "Portrait of Ivan Cañete",
      aboutMe: ["Paragraph 1"],
      resumeUrl: "/resume.pdf",
      hasResumeFile: true,
      hasPortraitFile: false,
      socials: [{ platform: "github", label: "GitHub", url: "https://github.com/IC_Canete" }],
    };

    it("renders a direct download link when hasResumeFile is true (FR-004)", () => {
      render(<HeroSection profile={baseProfile} />);
      const downloadLink = screen.getByRole("link", { name: /download cv/i });
      expect(downloadLink).toHaveAttribute("href", "/resume.pdf");
      expect(downloadLink).toHaveAttribute("download");
    });

    it("renders a toggle button displaying 'Resume not available right now.' when hasResumeFile is false (FR-004, SC-003)", () => {
      const profileNoResume: ProfileData = {
        ...baseProfile,
        hasResumeFile: false,
      };

      render(<HeroSection profile={profileNoResume} />);
      const downloadBtn = screen.getByRole("button", { name: /download cv/i });
      expect(downloadBtn).toBeInTheDocument();

      // Initially message is not shown
      expect(screen.queryByText(/resume not available right now/i)).not.toBeInTheDocument();

      // Click toggles status pill
      fireEvent.click(downloadBtn);
      const statusPill = screen.getByRole("status");
      expect(statusPill).toHaveTextContent("Resume not available right now.");
    });

    it("renders the placeholder portrait frame without text overlays when hasPortraitFile is false", () => {
      render(<HeroSection profile={baseProfile} />);
      const placeholder = screen.getByRole("img", { name: "Portrait of Ivan Cañete" });
      expect(placeholder).toBeInTheDocument();
      expect(placeholder).toHaveTextContent("");
    });

    it("renders the configured portrait image when hasPortraitFile is true and falls back on error", () => {
      const profileWithPortrait: ProfileData = {
        ...baseProfile,
        portraitUrl: "/images/portrait.jpg",
        hasPortraitFile: true,
      };

      render(<HeroSection profile={profileWithPortrait} />);
      const img = screen.getByRole("img", { name: "Portrait of Ivan Cañete" });
      expect(img.tagName).toBe("IMG");
      expect(img).toHaveAttribute("src", "/images/portrait.jpg");

      // Simulate runtime load error -> falls back to clean placeholder
      fireEvent.error(img);
      const fallback = screen.getByRole("img", { name: "Portrait of Ivan Cañete" });
      expect(fallback.tagName).toBe("DIV");
      expect(fallback).toHaveTextContent("");
    });
  });

  describe("AboutTimeline (Empty states & Ongoing entries)", () => {
    it("returns null and hides entire section when both aboutMe and timeline are empty (FR-007, SC-003)", () => {
      const { container } = render(<AboutTimeline aboutMe={[]} timeline={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("renders 'Ongoing' for timeline entries with null endDate (FR-006)", () => {
      const sampleTimeline: TimelineEntry[] = [
        {
          id: "tl-1",
          type: "work",
          title: "Lead Engineer",
          place: "Tech Corp",
          startDate: "2023",
          endDate: null,
          description: "Working on distributed systems",
          order: 1,
        },
      ];

      render(<AboutTimeline aboutMe={["A short bio."]} timeline={sampleTimeline} />);
      expect(screen.getByText(/2023 — ongoing/i)).toBeInTheDocument();
      expect(screen.getByText("Lead Engineer")).toBeInTheDocument();
    });

    it("renders only timeline when aboutMe is empty", () => {
      const sampleTimeline: TimelineEntry[] = [
        {
          id: "tl-1",
          type: "achievement",
          title: "Hackathon Winner",
          place: "Global Hackathon",
          startDate: "2024",
          endDate: "2024",
          description: "First place",
          order: 1,
        },
      ];

      render(<AboutTimeline aboutMe={[]} timeline={sampleTimeline} />);
      expect(screen.getByText("Hackathon Winner")).toBeInTheDocument();
      expect(screen.queryByText("A short bio.")).not.toBeInTheDocument();
    });

    it("renders featured highlight badge, single-date label, and interactive media lightbox", () => {
      const featuredEntry: TimelineEntry[] = [
        {
          id: "tl-gcash",
          type: "achievement",
          title: "Top 10 Challenger Team — ImaGnation 2026",
          place: "GCash Office · Team BISQL",
          startDate: "Sep 2026",
          endDate: "Sep 2026",
          description: "Competed with Team BISQL.",
          order: 1,
          featured: true,
          media: [
            {
              src: "/images/achievements/gcash-imagnation-certificate.jpg",
              alt: "GCash certificate",
              caption: "Certificate of Participation",
            },
          ],
        },
      ];

      render(<AboutTimeline aboutMe={["Bio"]} timeline={featuredEntry} />);
      expect(screen.getByText("Highlight")).toBeInTheDocument();
      expect(screen.getByText("Sep 2026")).toBeInTheDocument();

      const thumbBtn = screen.getByRole("button", {
        name: /view certificate of participation/i,
      });
      fireEvent.click(thumbBtn);

      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "Escape" });
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("CertificatesShowcase & CertificatesBrowser", () => {
    const sampleCerts: Certificate[] = [
      {
        id: "c-1",
        title: "Top 10 Challenger Team — ImaGnation 2026",
        issuer: "GCash",
        date: "Sep 9, 2026",
        category: "Competition",
        summary: "Top 10 distinction",
        imageSrc: "/images/achievements/gcash-imagnation-certificate.jpg",
        imageAlt: "GCash certificate",
        order: 1,
      },
      {
        id: "c-2",
        title: "From Zero to Cloud",
        issuer: "AWS Cloud Club — CIT-U",
        date: "Jan 31, 2026",
        category: "Cloud",
        summary: "AWS S3 and Amplify meetup",
        imageSrc: "/images/achievements/aws-certificate.jpg",
        imageAlt: "AWS certificate",
        order: 2,
      },
    ];

    beforeEach(() => {
      mockPathname = "/certificates";
      mockSearchParams = new URLSearchParams();
    });

    it("returns null on Home preview when certificates list is empty", () => {
      const { container } = render(<CertificatesShowcase certificates={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("renders Home preview with link to /certificates and interactive lightbox", () => {
      render(<CertificatesShowcase certificates={sampleCerts} />);
      expect(screen.getByRole("link", { name: /see all certificates/i })).toHaveAttribute(
        "href",
        "/certificates"
      );

      fireEvent.click(screen.getByRole("button", { name: /view certificate: from zero to cloud/i }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();

      fireEvent.keyDown(window, { key: "Escape" });
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("renders CertificatesBrowser overview with live search and category param filtering", () => {
      const { rerender } = render(<CertificatesBrowser certificates={sampleCerts} />);
      expect(screen.getByRole("heading", { name: "All Certificates" })).toBeInTheDocument();
      expect(screen.getByText("Top 10 Challenger Team — ImaGnation 2026")).toBeInTheDocument();

      fireEvent.change(screen.getByRole("searchbox", { name: /search certificates/i }), {
        target: { value: "AWS" },
      });
      expect(screen.queryByText("Top 10 Challenger Team — ImaGnation 2026")).not.toBeInTheDocument();
      expect(screen.getByText("From Zero to Cloud")).toBeInTheDocument();

      mockSearchParams = new URLSearchParams("category=Cloud");
      rerender(<CertificatesBrowser certificates={sampleCerts} />);
      expect(screen.getByRole("heading", { name: "Cloud Certificates" })).toBeInTheDocument();
    });
  });

  describe("Navbar (Route-aware Home vs Projects navigation)", () => {
    beforeEach(() => {
      mockPathname = "/";
      mockSearchParams = new URLSearchParams();
    });

    it("renders Home links on '/'", () => {
      render(<Navbar projectCategories={["Software", "Hardware", "Game Dev"]} />);
      expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/#about");
      expect(screen.getByRole("link", { name: "Certificates" })).toHaveAttribute("href", "/#certificates");
      expect(screen.getByRole("link", { name: "All Projects →" })).toHaveAttribute("href", "/projects");
      expect(screen.queryByRole("link", { name: "Hardware" })).not.toBeInTheDocument();
    });

    it("switches to Home, Projects, Software, Hardware, and Game Dev on '/projects'", () => {
      mockPathname = "/projects";
      render(<Navbar projectCategories={["Software", "Hardware", "Game Dev"]} />);

      expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
      expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
      expect(screen.getByRole("link", { name: "Software" })).toHaveAttribute("href", "/projects?category=Software");
      expect(screen.getByRole("link", { name: "Hardware" })).toHaveAttribute("href", "/projects?category=Hardware");
      expect(screen.getByRole("link", { name: "Game Dev" })).toHaveAttribute("href", "/projects?category=Game%20Dev");
      expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
    });

    it("highlights the active category on '/projects?category=Hardware'", () => {
      mockPathname = "/projects";
      mockSearchParams = new URLSearchParams("category=Hardware");
      render(<Navbar projectCategories={["Software", "Hardware", "Game Dev"]} />);

      expect(screen.getByRole("link", { name: "Hardware" })).toHaveAttribute("aria-current", "page");
      expect(screen.getByRole("link", { name: "Projects" })).not.toHaveAttribute("aria-current");
    });

    it("switches to Home, All Certificates, and category tabs on '/certificates'", () => {
      mockPathname = "/certificates";
      mockSearchParams = new URLSearchParams("category=Cloud");
      render(
        <Navbar
          projectCategories={["Software", "Hardware"]}
          certificateCategories={["Competition", "Internship", "Cloud", "Leadership"]}
        />
      );

      expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
      expect(screen.getByRole("link", { name: "All Certificates" })).toHaveAttribute(
        "href",
        "/certificates"
      );
      expect(screen.getByRole("link", { name: "Cloud" })).toHaveAttribute("aria-current", "page");
    });
  });

  describe("ProjectsBrowser (Overview Hero + Flagship Cards vs Focused Category View)", () => {
    beforeEach(() => {
      mockPathname = "/projects";
      mockSearchParams = new URLSearchParams();
    });

    const sampleIntro: ProjectsIntro = {
      eyebrow: "Engineering & Creative Archive",
      headline: "All Projects",
      explanation: "Browse my work across disciplines.",
      secondaryDetails: "Pick a domain above or start with the highlighted builds below.",
      categoryOrder: ["Software", "Hardware", "Game Dev"],
      focusAreas: [
        { label: "Software", summary: "Web systems and observability tools." },
        { label: "Hardware", summary: "Embedded firmware and robotics." },
        { label: "Game Dev", summary: "Shaders and real-time rendering." },
      ],
    };

    const multiCategories: CategoryWithProjects[] = [
      {
        category: "Software",
        bestProject: {
          slug: "sentinel",
          title: "Sentinel",
          shortDescription: "Observability tool",
          category: "Software",
          isFeatured: true,
          isBestInCategory: true,
          images: [],
          links: [],
          downloads: [],
        },
        projects: [
          {
            slug: "sentinel",
            title: "Sentinel",
            shortDescription: "Observability tool",
            category: "Software",
            isFeatured: true,
            isBestInCategory: true,
            images: [],
            links: [],
            downloads: [],
          },
          {
            slug: "edge-router",
            title: "Edge Cache Router",
            shortDescription: "Fast proxy",
            category: "Software",
            images: [],
            links: [],
            downloads: [],
          },
        ],
      },
      {
        category: "Hardware",
        bestProject: {
          slug: "rover",
          title: "Autonomous Rover",
          shortDescription: "Robotics platform",
          category: "Hardware",
          isFeatured: true,
          isBestInCategory: true,
          images: [],
          links: [],
          downloads: [],
        },
        projects: [
          {
            slug: "rover",
            title: "Autonomous Rover",
            shortDescription: "Robotics platform",
            category: "Hardware",
            isFeatured: true,
            isBestInCategory: true,
            images: [],
            links: [],
            downloads: [],
          },
        ],
      },
      {
        category: "Game Dev",
        bestProject: {
          slug: "neon-drift",
          title: "Neon Drift",
          shortDescription: "Shader game",
          category: "Game Dev",
          isFeatured: true,
          isBestInCategory: true,
          images: [],
          links: [],
          downloads: [],
        },
        projects: [
          {
            slug: "neon-drift",
            title: "Neon Drift",
            shortDescription: "Shader game",
            category: "Game Dev",
            isFeatured: true,
            isBestInCategory: true,
            images: [],
            links: [],
            downloads: [],
          },
        ],
      },
    ];

    it("renders informative ProjectsHero without spotlight card and one highlighted card per category without bottom CategoryTabs", () => {
      render(<ProjectsBrowser intro={sampleIntro} categories={multiCategories} />);

      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
      expect(screen.queryByText("Featured in Category")).not.toBeInTheDocument();
      expect(screen.queryByText("Open Project Details")).not.toBeInTheDocument();
      expect(screen.getByText("4 builds · 3 domains")).toBeInTheDocument();
      expect(screen.getByText("Web systems and observability tools.")).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Highlighted Projects" })).toBeInTheDocument();
      // 1 flagship card per category (Edge Cache Router is excluded from overview)
      expect(screen.getByText("Sentinel")).toBeInTheDocument();
      expect(screen.getByText("Autonomous Rover")).toBeInTheDocument();
      expect(screen.getByText("Neon Drift")).toBeInTheDocument();
      expect(screen.queryByText("Edge Cache Router")).not.toBeInTheDocument();
    });

    it("renders focused category projects without the hero section or highlights when category is selected", () => {
      mockSearchParams = new URLSearchParams("category=Software");
      render(<ProjectsBrowser intro={sampleIntro} categories={multiCategories} />);

      expect(screen.queryByText("Featured in Category")).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "All Projects" })).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "Highlighted Projects" })).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Software Projects" })).toBeInTheDocument();
      expect(screen.getByText("Sentinel")).toBeInTheDocument();
      expect(screen.getByText("Edge Cache Router")).toBeInTheDocument();
      expect(screen.queryByText("Autonomous Rover")).not.toBeInTheDocument();
    });

    it("renders empty state 'Projects coming soon' when categories array is empty", () => {
      render(<ProjectsBrowser intro={sampleIntro} categories={[]} />);
      expect(screen.getByText(/projects coming soon/i)).toBeInTheDocument();
    });
  });

  describe("ContactForm (Input preservation on failure & Clear on success)", () => {
    beforeEach(() => {
      vi.restoreAllMocks();
    });

    it("clears name, email, and message inputs upon 200 OK success (FR-023, SC-005)", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          ok: true,
          message: "Message sent! Thank you for reaching out—I'll get back to you soon.",
        }),
      } as Response);

      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/^name/i);
      const emailInput = screen.getByLabelText(/^email/i);
      const messageInput = screen.getByLabelText(/^message/i);
      const submitBtn = screen.getByRole("button", { name: /send message/i });

      fireEvent.change(nameInput, { target: { value: "Jane Client" } });
      fireEvent.change(emailInput, { target: { value: "jane@client.com" } });
      fireEvent.change(messageInput, { target: { value: "We want to hire you." } });

      fireEvent.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByRole("status")).toHaveTextContent(/message sent!/i);
      });

      expect(nameInput).toHaveValue("");
      expect(emailInput).toHaveValue("");
      expect(messageInput).toHaveValue("");
    });

    it("preserves typed name, email, and message when server returns 500 error (FR-023, SC-003, SC-005)", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({
          ok: false,
          message:
            "We couldn't send your message right now. Your text has been kept—please try again in a moment.",
        }),
      } as Response);

      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/^name/i);
      const emailInput = screen.getByLabelText(/^email/i);
      const messageInput = screen.getByLabelText(/^message/i);
      const submitBtn = screen.getByRole("button", { name: /send message/i });

      fireEvent.change(nameInput, { target: { value: "Jane Client" } });
      fireEvent.change(emailInput, { target: { value: "jane@client.com" } });
      fireEvent.change(messageInput, {
        target: { value: "Important request that should not be lost." },
      });

      fireEvent.click(submitBtn);

      await waitFor(() => {
        expect(screen.getByRole("alert")).toHaveTextContent(
          /we couldn't send your message right now/i
        );
      });

      // Inputs MUST remain intact
      expect(nameInput).toHaveValue("Jane Client");
      expect(emailInput).toHaveValue("jane@client.com");
      expect(messageInput).toHaveValue(
        "Important request that should not be lost."
      );
    });
  });
});
