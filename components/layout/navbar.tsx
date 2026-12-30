"use client";

import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, Menu, X } from "lucide-react";

const DEFAULT_PROJECT_CATEGORIES = ["Software", "Hardware"];

const HOME_NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Tech Stack", href: "/#tech-stack" },
  { label: "Certificates", href: "/#certificates" },
  { label: "Contact", href: "/#contact" },
];

export interface NavbarProps {
  projectCategories?: string[];
  certificateCategories?: string[];
}

interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

function buildCategoryNavItems(
  rootLabel: string,
  rootHref: string,
  categories: string[],
  activeCategoryParam: string | null
): NavItem[] {
  const normalizedParam = activeCategoryParam?.trim().toLowerCase() ?? "";
  const matchedCategory =
    categories.find((cat) => cat.toLowerCase() === normalizedParam) ?? null;

  return [
    {
      label: rootLabel,
      href: rootHref,
      isActive: matchedCategory === null,
    },
    ...categories.map((category) => ({
      label: category,
      href: `${rootHref}?category=${encodeURIComponent(category)}`,
      isActive: matchedCategory === category,
    })),
  ];
}

function NavbarContent({
  projectCategories = DEFAULT_PROJECT_CATEGORIES,
  certificateCategories = [],
}: NavbarProps) {
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const isProjectsRoute =
    pathname === "/projects" || pathname.startsWith("/projects/");
  const isCertificatesRoute =
    pathname === "/certificates" || pathname.startsWith("/certificates/");
  const isArchiveRoute = isProjectsRoute || isCertificatesRoute;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const activeCategoryParam =
    searchParams?.get("category") ?? searchParams?.get("from") ?? null;

  const archiveNavItems = isCertificatesRoute
    ? buildCategoryNavItems(
        "All Certificates",
        "/certificates",
        certificateCategories,
        activeCategoryParam
      )
    : buildCategoryNavItems(
        "Projects",
        "/projects",
        projectCategories,
        activeCategoryParam
      );

  const archiveNavLabel = isCertificatesRoute
    ? "Certificates Navigation"
    : "Projects Navigation";

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="h-16 sticky top-0 z-40 bg-glass backdrop-blur-md border-b border-border-subtle">
      <div className="mx-auto max-w-[1120px] h-full px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="font-mono text-base font-semibold tracking-tight text-text-primary hover:text-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded shrink-0"
            onClick={closeMenu}
          >
            IC_Cañete
          </Link>
          {isArchiveRoute && (
            <Link
              href="/"
              onClick={closeMenu}
              className="hidden sm:inline-flex items-center gap-1.5 pl-3 border-l border-border-subtle text-xs font-mono text-text-muted hover:text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded shrink-0"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Home</span>
            </Link>
          )}
        </div>

        {/* Desktop Nav */}
        {isArchiveRoute ? (
          <nav
            className="hidden md:flex items-center gap-1.5"
            aria-label={archiveNavLabel}
          >
            {archiveNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.isActive ? "page" : undefined}
                className={`min-h-9 px-3.5 py-1.5 rounded-[10px] text-sm font-mono font-medium inline-flex items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  item.isActive
                    ? "bg-accent-primary text-accent-on-primary shadow-sm"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : (
          <nav
            className="hidden md:flex items-center gap-5"
            aria-label="Main Navigation"
          >
            {HOME_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pl-1">
              <Link
                href="/certificates"
                className="text-sm font-mono font-medium px-3 py-1.5 rounded-[10px] bg-surface text-text-secondary border border-border-subtle hover:text-text-primary hover:border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Certificates →
              </Link>
              <Link
                href="/projects"
                className="text-sm font-mono font-medium px-3 py-1.5 rounded-[10px] bg-muted text-text-primary border border-border-subtle hover:border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                All Projects →
              </Link>
            </div>
          </nav>
        )}

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden min-h-11 min-w-11 flex items-center justify-center rounded-[10px] text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-surface border-b border-border-subtle p-4 flex flex-col gap-2 transition-all duration-160 ease-out"
        >
          {isArchiveRoute ? (
            <>
              <Link
                href="/"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-[10px] text-sm font-mono font-medium text-text-muted hover:text-text-primary hover:bg-surface-hover inline-flex items-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Home</span>
              </Link>
              <div className="border-t border-border-subtle my-1" />
              {archiveNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={item.isActive ? "page" : undefined}
                  className={`px-3 py-2.5 rounded-[10px] text-sm font-mono font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                    item.isActive
                      ? "bg-accent-primary text-accent-on-primary"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </>
          ) : (
            <>
              {HOME_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-[10px] text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href="/certificates"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-[10px] text-sm font-mono font-medium text-center bg-surface text-text-secondary border border-border-subtle hover:text-text-primary hover:border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Certificates →
                </Link>
                <Link
                  href="/projects"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-[10px] text-sm font-mono font-medium text-center bg-muted text-text-primary border border-border-subtle hover:border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  All Projects →
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
}

function NavbarFallback() {
  return (
    <header className="h-16 sticky top-0 z-40 bg-glass backdrop-blur-md border-b border-border-subtle">
      <div className="mx-auto max-w-[1120px] h-full px-4 sm:px-6 md:px-8 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-base font-semibold tracking-tight text-text-primary"
        >
          IC_Cañete
        </Link>
      </div>
    </header>
  );
}

export function Navbar(props: NavbarProps) {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarContent {...props} />
    </Suspense>
  );
}
