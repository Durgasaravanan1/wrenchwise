// WebinarFormat.jsx
import React from "react";

export default function BootcampFormat() {
  const items = [
    { label: "Duration", value: "1 Day", icon: "📅" },
    { label: "Daily Hours", value: "2hrs", icon: "⏱️" },
    { label: "Mode", value: "Live Online", icon: "🌐" },
    { label: "Style", value: "Code-along", icon: "💻" },
    { label: "Focus", value: "Depth & Clarity", icon: "🎯" },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20">
      {/* Background like screenshot */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-indigo-50/60" />

      {/* Glow blobs */}
      <div className="pointer-events-none absolute -top-28 -left-40 h-80 w-80 rounded-full bg-pink-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-indigo-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Webinar Format <span className="ml-1"></span>
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Structured learning with real-world application
          </p>
        </div>

        {/* ✅ 5 Cards in Same Row */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white px-4 py-7 text-center
              border border-slate-300 shadow-sm
              hover:shadow-md transition"
            >
              {/* Pink icon circle */}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-pink-500 bg-white">
                <span className="text-xl">{item.icon}</span>
              </div>

              {/* Label */}
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {item.label}
              </p>

              {/* Value */}
              <p className="mt-1 text-sm font-bold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
