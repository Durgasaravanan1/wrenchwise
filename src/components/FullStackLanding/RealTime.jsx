import React from "react";

export default function RealTimeSystems() {
  // Color Palette (matching hero section)
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)
  // Accent: #2563EB (blue only)

  return (
    <section className="relative overflow-hidden px-6 py-20 bg-[#F1F5F9]">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl">
            Learn How <span className="text-[#2563EB]">Real Systems</span> Manage Data Efficiently
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#2563EB] mx-auto rounded-full"></div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cloud & DevOps Card */}
          <RealTimeCard
            icon="☁️"
            title="Cloud & DevOps"
            items={[
              { name: "AWS", desc: "Cloud infrastructure & services" },
              { name: "Docker", desc: "Containerization" },
              { name: "CI/CD", desc: "Automated deployment pipelines" }
            ]}
            description="Deploy your applications like a professional engineer."
          />

          {/* Enhancements Card */}
          <RealTimeCard
            icon="⚡"
            title="Enhancements"
            items={[
              { name: "TypeScript", desc: "Type-safe JavaScript" },
              { name: "AI Integration", desc: "LLMs, embeddings, prompts" },
              { name: "Cloud-Based Architecture", desc: "Scalable system design" }
            ]}
            description="Future-proof your skills with AI-powered development."
          />
        </div>

        {/* Bottom CTA */}
        {/* <div className="text-center mt-16">
          <p className="text-lg text-[#1E293B] mb-4">
            Ready to build production-ready systems?
          </p>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl"
          >
            Master Real-World Systems <span>→</span>
          </a>
        </div> */}
      </div>
    </section>
  );
}

function RealTimeCard({ icon, title, items, description }) {
  return (
    <div className="group rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#2563EB]/10 hover:border-[#2563EB]/30">
      {/* Header with icon */}
      <div className="flex items-center gap-4 mb-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2563EB] text-white text-3xl shadow-md group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-[#1E293B]">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-base text-[#1E293B]/80 mb-6 border-l-4 border-[#2563EB] pl-4 italic">
        {description}
      </p>

      {/* Items List */}
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="text-[#2563EB] font-bold text-xl mt-0.5">●</span>
            <div>
              <span className="font-bold text-[#1E293B] text-lg">{item.name}</span>
              <p className="text-sm text-[#1E293B]/60 mt-0.5">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Decorative bottom line */}
      <div className="mt-8 h-0.5 w-16 rounded-full bg-[#2563EB]/30 group-hover:w-24 group-hover:bg-[#2563EB] transition-all"></div>
    </div>
  );
}