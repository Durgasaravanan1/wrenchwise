import React, { useState } from "react";
import FSForm from './FsForm';

export default function Learnings() {
  // Color Palette (matching hero section)
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)
  // Accent: #2563EB (blue only)

  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return (
    <>
      <section className="relative overflow-hidden px-6 py-20 bg-white">
        {/* Background decorative elements */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#2563EB]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#2563EB]/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl">
              Master the Complete <span className="text-[#2563EB]">MERN Ecosystem</span>
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#2563EB] mx-auto rounded-full"></div>
          </div>

          {/* Learning Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend Card */}
            <LearningCard
              icon="🎨"
              title="Frontend Development"
              items={[
                { name: "React.js", desc: "Component library & hooks" },
                { name: "Next.js", desc: "SSR, routing, optimization" },
                { name: "Tailwind CSS", desc: "Utility-first styling" }
              ]}
              description="Build modern, fast, responsive UI like production-grade apps."
            />

            {/* Backend Card */}
            <LearningCard
              icon="⚙️"
              title="Backend Development"
              items={[
                { name: "Node.js", desc: "JavaScript runtime" },
                { name: "Express.js", desc: "Web framework" },
                { name: "REST APIs", desc: "API design & integration" }
              ]}
              description="Design secure, scalable server-side applications."
            />

            {/* Database Card */}
            <LearningCard
              icon="🗄️"
              title="Database & Data Modeling"
              items={[
                { name: "MongoDB", desc: "NoSQL database" },
                { name: "SQL", desc: "Relational databases" },
                { name: "Schema Design", desc: "Data architecture" }
              ]}
              description="Master data modeling and database architecture."
            />
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-[#1E293B] mb-4">
              Ready to become a Full Stack expert?
            </p>
            <button
              onClick={openForm}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl cursor-pointer"
            >
              Start Learning Now <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Form Popup */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closeForm}></div>
          <div className="relative">
            <button
              onClick={closeForm}
              className="absolute -top-2 -right-2 z-10 bg-white rounded-full p-1 shadow-lg hover:bg-[#F1F5F9]"
            >
              <svg className="w-5 h-5 text-[#1E293B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <FSForm onClose={closeForm} />
          </div>
        </div>
      )}
    </>
  );
}

function LearningCard({ icon, title, items, description }) {
  return (
    <div className="group rounded-2xl bg-[#F1F5F9] p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-[#2563EB]/10 hover:border-[#2563EB]/30">
      {/* Header with icon */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white text-2xl shadow-md">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-[#1E293B]">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-sm text-[#1E293B]/70 mb-4 italic border-l-2 border-[#2563EB] pl-3">
        {description}
      </p>

      {/* Items List */}
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-[#2563EB] font-bold text-lg">●</span>
            <div>
              <span className="font-semibold text-[#1E293B]">{item.name}</span>
              <span className="text-xs text-[#1E293B]/60 ml-2">({item.desc})</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Decorative bottom line */}
      <div className="mt-6 h-0.5 w-12 rounded-full bg-[#2563EB]/30 group-hover:w-16 group-hover:bg-[#2563EB] transition-all"></div>
    </div>
  );
}