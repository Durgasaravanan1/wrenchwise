// Webinarcards.jsx
import React from "react";
import { Code2, Zap, Users, CheckCircle2 } from "lucide-react";

export default function BootcampCards() {
  const items = [
    {
      icon: Code2,
      text: "Professional Practices",
      sub: "Learn how professionals use TypeScript in real React projects",
    },
    {
      icon: Zap,
      text: "Error Handling",
      sub: "Understand why TypeScript errors happen and how to fix them",
    },
    {
      icon: Users,
      text: "Build Confidence",
      sub: "Build confidence in typing components, props, and hooks",
    },
    {
      icon: CheckCircle2,
      text: "Think Like Engineer",
      sub: "Stop guessing and start thinking like a frontend engineer",
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-16">
      {/* Glow Blobs (same style as your reference) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
        <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
      </div>

      {/* Heading */}
      <h2 className="relative mb-10 text-center text-2xl font-bold text-white sm:text-3xl">
        Why This Webinar Exists
      </h2>

      {/* Cards */}
      <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => (
          <BenefitCard key={idx} icon={item.icon} text={item.text} sub={item.sub} />
        ))}
      </div>
    </section>
  );
}

/* Benefit Card Component */
function BenefitCard({ icon: Icon, text, sub }) {
  return (
    <div className="h-full min-h-[170px] rounded-3xl border border-white/20 bg-white/10 p-7 shadow-lg backdrop-blur-2xl">
      <div className="flex h-full flex-col items-center text-center gap-3">
        {/* Icon */}
        <Icon className="h-12 w-12 text-pink-300" />

        {/* Title */}
        <p className="text-base font-semibold text-blue-50">{text}</p>

        {/* Sub text (small + subtle) */}
        <p className="text-xs sm:text-sm text-blue-100/75 leading-relaxed">
          {sub}
        </p>
      </div>
    </div>
  );
}
