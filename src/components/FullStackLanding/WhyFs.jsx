import React from "react";

export default function FSwhy() {
  // Color Palette (matching hero section)
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)
  // Accent: #2563EB (blue only)

  return (
    <section className="relative overflow-hidden px-6 py-20 bg-[#F1F5F9]">
      {/* Background decorative elements - blue only */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl">
            Why Choose <span className="text-[#2563EB]">WrenchWise</span>  Full Stack 4.0 Program? 
          </h2>
          <p className="mt-4 text-lg text-[#1E293B]/70 max-w-3xl mx-auto">
            At WrenchWise, we don't just teach coding. We train you to build real-world, scalable, AI-powered applications.
          </p>
        </div>

        {/* Benefits Cards - First row: 3 cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-4">
          <BenefitCard
            icon="🎯"
            title="Industry-Driven Curriculum"
            desc="Designed with input from tech leads and hiring managers to match current industry demands"
          />
          <BenefitCard
            icon="🚀"
            title="4+ Real-Time Applications"
            desc="Build production-ready apps including AI tools, SaaS platforms, and scalable APIs"
          />
          <BenefitCard
            icon="👨‍🏫"
            title="Guided Mentorship by Experts"
            desc="Learn from experienced developers who guide you through every step of your journey"
          />
        </div>

        {/* Second row: 2 cards centered */}
        <div className="flex justify-center gap-4">
          <div className="w-full md:w-5/12">
            <BenefitCard
              icon="📁"
              title="Resume-Ready Portfolio"
              desc="Showcase real projects that impress recruiters and demonstrate your practical skills"
            />
          </div>
          <div className="w-full md:w-5/12">
            <BenefitCard
              icon="☁️"
              title="End-to-End Deployment Training"
              desc="Master cloud deployment, CI/CD, and production-ready infrastructure"
            />
          </div>
        </div>

        {/* Bottom CTA */}
        {/* <div className="text-center mt-12">
          <p className="text-lg text-[#1E293B] mb-4">
            Ready to transform your career?
          </p>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl"
          >
            Join the Program <span>→</span>
          </a>
        </div> */}
      </div>
    </section>
  );
}

function BenefitCard({ icon, title, desc }) {
  return (
    <div className="group rounded-xl bg-white p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-[#2563EB]/10 hover:border-[#2563EB]/30 flex flex-col items-center text-center h-full">
      {/* Icon with blue background - centered */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white text-xl mb-3 shadow-md">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-sm font-bold text-[#1E293B] mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xs text-[#1E293B]/70 leading-relaxed">
        {desc}
      </p>

      {/* Decorative line */}
      <div className="mt-3 h-0.5 w-8 rounded-full bg-[#2563EB]/30 group-hover:w-10 group-hover:bg-[#2563EB] transition-all"></div>
    </div>
  );
}