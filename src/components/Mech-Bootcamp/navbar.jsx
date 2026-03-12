"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Why This Bootcamp", href: "#why" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Projects", href: "#projects" },
  { label: "Requirements", href: "#requirements" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="h-10 w-10">
            <svg 
              className="h-full w-full text-purple-600" 
              viewBox="0 0 40 40" 
              fill="currentColor"
            >
              <path d="M20 2.5L5 10V30L20 37.5L35 30V10L20 2.5ZM20 6.25L31.25 11.25L20 16.25L8.75 11.25L20 6.25ZM10 13.75L20 18.75L30 13.75V26.25L20 31.25L10 26.25V13.75Z"/>
              <path d="M15 21.25L17.5 23.75L25 16.25L27.5 18.75L17.5 28.75L12.5 23.75L15 21.25Z"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-gray-900">
              Wrench Wise
            </span>
            <span className="text-[10px] font-medium leading-tight text-purple-600">
              Innovate. Engineer. Excel
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 transition-colors hover:text-gray-900"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#register"
            className="inline-flex items-center justify-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
          >
            Secure My Spot
          </a>
        </div>

        <button
          type="button"
          className="text-gray-900 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2">
              <a
                href="#register"
                className="inline-flex w-full items-center justify-center rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                onClick={() => setMobileOpen(false)}
              >
                Secure My Spot
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}