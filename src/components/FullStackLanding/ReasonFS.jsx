import React from "react";

export default function ReasonCards() {
  // Color Palette
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)

  const reasons = [
    {
      icon: "🤖",
      title: "AI-Integrated Architecture",
      description: "Build applications with built-in AI capabilities using LLMs, embeddings, and intelligent features."
    },
    {
      icon: "☁️",
      title: "Cloud-Enabled Performance",
      description: "Master cloud deployment, auto-scaling, and serverless architectures on AWS."
    },
    {
      icon: "🔒",
      title: "Security Implementation",
      description: "Implement enterprise-grade security, authentication, and data protection."
    },
    {
      icon: "⚡",
      title: "Scalable & Fast Applications",
      description: "Build high-performance apps that handle millions of users seamlessly."
    }
  ];

  return (
    <section className="px-6 py-16 bg-[#F1F5F9]">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1E293B]">
            Why <span className="text-[#2563EB]">"Full Stack 4.0"</span>?
          </h2>
          <p className="mt-2 text-base text-[#1E293B]/70">
            Because today's companies don't hire just developers. They hire problem-solvers who understand AI, Cloud & Security.
          </p>
        </div>

        {/* Program Includes Badge */}
        <div className="text-center mb-8">
          <span className="inline-block bg-white px-4 py-1.5 rounded-full text-sm font-medium text-[#2563EB] border border-[#2563EB]/20">
            📋 This Program Includes:
          </span>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all border border-[#2563EB]/10 hover:border-[#2563EB] group"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-2xl mb-3 group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#1E293B] mb-2">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#1E293B]/70 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        {/* <div className="text-center mt-10">
          <a
            href="#apply"
            className="inline-block bg-[#2563EB] px-6 py-3 rounded-lg text-white font-medium hover:bg-[#2563EB]/90 transition-colors"
          >
            Become a Full Stack 4.0 Engineer →
          </a>
        </div> */}
      </div>
    </section>
  );
}