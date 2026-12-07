"use client";

import Link from "@/components/site-link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { route } from "@/lib/route";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { ThemeToggle } from "./theme";

const NAV = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : route(`/#${id}`));

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-1.5 focus:text-bg">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.shortName}, home`}>
          <span className="grid size-8 place-items-center rounded-lg border border-line-strong font-mono text-xs font-semibold tracking-tight transition-colors group-hover:border-accent group-hover:text-accent">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">{site.shortName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={href(n.id)}
                  aria-current={onHome && active === n.id ? "location" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[0.82rem] transition-colors ${
                    onHome && active === n.id ? "bg-fg/[0.06] text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)" className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg">
            <GitHubIcon className="size-4" />
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)" className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg">
              <LinkedInIcon className="size-4" />
            </a>
          )}
          <ThemeToggle />
          {site.resume && (
            <a href={site.resume} download className="btn-secondary ml-1 hidden !py-1.5 text-[0.8rem] sm:inline-flex">
              <Download className="size-3.5" aria-hidden /> Resume
            </a>
          )}
          <button
            type="button"
            className="ml-1 inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-fg/[0.06] hover:text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line lg:hidden">
          <ul className="container-page grid gap-1 py-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={href(n.id)} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-fg/[0.05] hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
            {site.resume && (
              <li>
                <a href={site.resume} download className="block rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-fg/[0.05] hover:text-fg">
                  Download resume
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
