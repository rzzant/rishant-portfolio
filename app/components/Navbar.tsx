"use client";

import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiMenu, FiX } from "react-icons/fi";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1c1c1a] bg-[#090909]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <a
          href="#home"
          aria-label="Rishant Singh — Home"
          className="font-display text-sm font-light tracking-[0.22em] text-[#eae7e0] transition-colors hover:text-white"
        >
          RS<span className="text-[#bdd964]">.</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-light uppercase tracking-[0.22em] text-[#7d7c78] transition-colors duration-200 hover:text-[#eae7e0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#7d7c78]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="transition-colors duration-200 hover:text-[#bdd964]"
          >
            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="transition-colors duration-200 hover:text-[#bdd964]"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="hidden transition-colors duration-200 hover:text-[#bdd964] sm:inline-flex"
          >
            <FiMail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-8 w-8 items-center justify-center text-[#eae7e0] md:hidden"
          >
            {mobileOpen ? (
              <FiX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FiMenu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#1c1c1a] bg-[#0b0b0a] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[#171715] pb-3 text-[11px] font-light uppercase tracking-[0.24em] text-[#9a9891] transition-colors hover:text-[#eae7e0]"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[#666560]">
                  ↗
                </span>
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => setMobileOpen(false)}
              className="pt-1 font-mono text-xs text-[#7d7c78] transition-colors hover:text-[#bdd964]"
            >
              {PROFILE.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
