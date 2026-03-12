import React from "react";

export default function Developer() {
  return (
    <section className="relative overflow-hidden px-6 py-20 bg-[#F1F5F9]">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl">
            Roles Our Students Move Into
          </h2>

          <p className="mt-4 text-lg text-[#1E293B]/70 max-w-3xl mx-auto">
            After completing the program, our students confidently move into
            high-demand developer roles in the tech industry.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

          <RoleCard
            icon="💻"
            title="Full Stack Developer"
            desc="Build complete web applications using modern frontend and backend technologies."
          />

          <RoleCard
            icon="⚙️"
            title="Backend Developer"
            desc="Develop scalable APIs, databases, and server-side architecture."
          />

          <RoleCard
            icon="🎨"
            title="Frontend Engineer"
            desc="Create beautiful and responsive user interfaces using modern frameworks."
          />

          <RoleCard
            icon="🧠"
            title="Software Engineer"
            desc="Design, build, and maintain reliable and scalable software systems."
          />

        </div>
      </div>
    </section>
  );
}

function RoleCard({ icon, title, desc }) {
  return (
    <div className="group rounded-xl bg-white p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-[#2563EB]/10 hover:border-[#2563EB]/30 flex flex-col items-center text-center h-full">

      {/* Icon */}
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