import React, { useState } from "react";
import FSForm from './FsForm';

export default function Projects() {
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
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#2563EB]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2563EB]/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl">
              You'll Build <span className="text-[#2563EB]">(Minimum 4 Real-Time Projects)</span>
            </h2>
            <div className="mt-4 flex justify-center">
              <div className="h-1 w-24 bg-[#2563EB] rounded-full"></div>
            </div>
            <p className="mt-6 text-lg text-[#1E293B]/70 max-w-2xl mx-auto">
              All projects are deployed live. Real-world applications that demonstrate your skills to employers.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 - Full Stack E-Commerce */}
            <ProjectCard
              icon="🛒"
              title="Full Stack E-Commerce Application"
              features={[
                "Complete shopping cart & checkout",
                "Payment gateway integration",
                "User authentication & profiles",
                "Product management & inventory"
              ]}
              color="#2563EB"
              highlight={true}
            />

            {/* Project 2 - AI-Integrated Web App */}
            <ProjectCard
              icon="🤖"
              title="AI-Integrated Web App"
              features={[
                "OpenAI / LLM integration",
                "Intelligent content generation",
                "Smart recommendations",
                "Natural language processing"
              ]}
              color="#2563EB"
              highlight={true}
            />

            {/* Project 3 - Cloud-Deployed SaaS Project */}
            <ProjectCard
              icon="☁️"
              title="Cloud-Deployed SaaS Project"
              features={[
                "Multi-tenant architecture",
                "AWS/Azure deployment",
                "Subscription management",
                "Scalable cloud infrastructure"
              ]}
              color="#2563EB"
              highlight={true}
            />

            {/* Project 4 - Enterprise-Level Dashboard System */}
            <ProjectCard
              icon="📊"
              title="Enterprise-Level Dashboard System"
              features={[
                "Real-time data visualization",
                "Advanced analytics & reporting",
                "Role-based access control",
                "Interactive charts & graphs"
              ]}
              color="#2563EB"
              highlight={true}
            />
          </div>

          {/* Live Deployment Badge */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 bg-[#F1F5F9] px-6 py-3 rounded-full border border-[#2563EB]/20 shadow-md">
              <span className="flex h-3 w-3">
                <span className="animate-ping absolute h-3 w-3 rounded-full bg-[#2563EB] opacity-75"></span>
                <span className="relative rounded-full h-3 w-3 bg-[#2563EB]"></span>
              </span>
              <span className="text-[#1E293B] font-semibold">✨ All Projects Are Deployed Live - Ready to Showcase in Your Portfolio</span>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <button
              onClick={openForm}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl hover:scale-105 cursor-pointer"
            >
              🚀 Start Building Real Projects <span>→</span>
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

function ProjectCard({ icon, title, features, color, highlight }) {
  return (
    <div className="group relative rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#2563EB]/20 hover:border-[#2563EB] overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[#2563EB]/5 blur-2xl group-hover:bg-[#2563EB]/10 transition-all"></div>
      
      {/* Header with icon */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2563EB] text-white text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-[#1E293B] flex-1 pt-2">
          {title}
        </h3>
      </div>

      {/* Features List */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 group/item">
            <span className="text-[#2563EB] font-bold text-lg mt-0.5 group-hover/item:scale-110 transition-transform">✅</span>
            <span className="text-[#1E293B]/80 group-hover/item:text-[#1E293B] transition-colors">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* Project Type Badge */}
      <div className="inline-flex items-center gap-2 bg-[#F1F5F9] px-4 py-2 rounded-full border border-[#2563EB]/20">
        <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse"></span>
        <span className="text-xs font-semibold text-[#2563EB]">REAL-TIME PROJECT</span>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-[#2563EB] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}