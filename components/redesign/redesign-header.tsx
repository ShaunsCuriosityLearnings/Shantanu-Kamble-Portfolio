"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Marketing", href: "#digital-marketing" },
  { label: "Automation", href: "#automation" },
  { label: "Contact", href: "#contact" },
];

export default function RedesignHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090b]/85 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* LEFT IDENTITY */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xs tracking-wider font-semibold uppercase shrink-0"
        >
          <span className="text-white font-bold">SHANTANU KAMBLE</span>
          <span className="hidden sm:inline text-zinc-700">/</span>
          <span className="hidden sm:inline text-zinc-400">
            ENGINEER &amp; GROWTH
          </span>
        </Link>

        {/* CENTER NAV LINKS (DESKTOP) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-zinc-400"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-[#111114] hover:border-red-500/50 hover:bg-zinc-900 text-zinc-200 hover:text-white transition-colors text-xs font-semibold tracking-wide"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Available for Projects</span>
          </Link>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-lg border border-zinc-800 bg-[#111114] text-zinc-300 hover:text-white hover:border-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET DROPDOWN NAV */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-zinc-900 bg-[#09090b]/95 backdrop-blur-md px-4 sm:px-6 py-4"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
