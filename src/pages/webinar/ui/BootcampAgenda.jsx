import React, { useState } from "react";
import { ChevronDown, Plus, Minus, ChevronRight } from "lucide-react";

/**
 * WhatYouWillLearnAccordion.jsx
 * - Only heading shows
 * - On click (+) opens and shows remaining content
 * - Pink combo borders like your screenshot
 */

export default function Agenda() {
  const [openIndex, setOpenIndex] = useState(null);

  const sections = [
    {
      title: "Day 1 - TypeScript Foundations",
      subtitle: "Build strong TS basics that make React easier",
      points: [
        "Why TypeScript is essential for modern React development",
        "TypeScript setup and understanding tsconfig.json",
        "Core TypeScript concepts: basic types, arrays, tuples",
        "Type inference vs explicit annotations",
        "Union and intersection types",
        "Typing functions and objects",
        "Interfaces vs type aliases",
        "Hands-on practice with real-world examples",
      ],
      highlight:
        "Build a strong TypeScript foundation and start thinking in types.",
    },
    {
      title: "Day 2 - React with TypeScript",
      subtitle: "Build type-safe components using real patterns",
      points: [
        "Setting up a React project with TypeScript",
        "Understanding .ts vs .tsx files",
        "Typing React components and props",
        "Managing state and hooks with TypeScript",
        "Typing events, forms, and user input",
        "Best practices for clean and scalable React code",
        "Common mistakes and how to avoid them",
        "Real-world project patterns",
      ],
      highlight:
        "Confidently build type-safe React components without fear.",
    },
  ];

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="relative overflow-hidden px-6 py-20">
      {/* Background (light + pink glow like your theme) */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-pink-50/40" />
      <div className="pointer-events-none absolute -top-24 -left-28 h-72 w-72 rounded-full bg-pink-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            What You Will Learn
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Click each day to view the full curriculum
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-5">
          {sections.map((sec, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl bg-white shadow-sm transition
                border-2 ${
                  isOpen ? "border-pink-500/80" : "border-slate-400/80"
                }`}
              >
                {/* Header Row */}
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <p className="text-lg sm:text-xl font-bold text-slate-900">
                      {sec.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {sec.subtitle}
                    </p>
                  </div>

                  {/* Plus/Minus */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl
                    border-2 ${
                      isOpen
                        ? "border-pink-500 bg-pink-50"
                        : "border-slate-400 bg-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-6 w-6 text-slate-900" />
                    ) : (
                      <Plus className="h-6 w-6 text-slate-900" />
                    )}
                  </div>
                </button>

                {/* Body */}
                {isOpen && (
                  <div className="px-6 pb-6">
                    <div className="mt-2 rounded-2xl border border-pink-200 bg-pink-50/50 p-5">
                      <div className="grid gap-2">
                        {sec.points.map((p, i) => (
                          <div key={i} className="flex gap-3">
                            <ChevronRight className="h-5 w-5 text-pink-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-800">{p}</p>
                          </div>
                        ))}
                      </div>

                      {/* Highlight */}
                      <div className="mt-5 rounded-xl bg-white border-l-4 border-pink-500 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          {sec.highlight}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
