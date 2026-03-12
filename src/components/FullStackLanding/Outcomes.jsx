import React, { useState } from "react";
import FSForm from './FsForm';

export default function Outcomes() {
  // Color Palette
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)

  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const outcomes = [
    {
      icon: "🎨",
      text: "Design complete full stack applications"
    },
    {
      icon: "🔌",
      text: "Build RESTful APIs"
    },
    {
      icon: "🤖",
      text: "Integrate AI features"
    },
    {
      icon: "☁️",
      text: "Deploy applications on Cloud"
    },
    {
      icon: "🎓",
      text: "Become a Certified Full Stack 4.0 Engineer",
      highlight: true
    }
  ];

  return (
    <>
      <section className="px-6 py-20 bg-gradient-to-b from-white to-[#F1F5F9]">
        <div className="mx-auto max-w-4xl">
          {/* Heading with decoration */}
          <div className="text-center mb-12 relative">
            <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-40 h-40 bg-[#2563EB]/10 rounded-full blur-3xl"></div>
            <h2 className="text-4xl font-bold text-[#1E293B] relative inline-block">
              Learning <span className="text-[#2563EB]">Outcomes</span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#2563EB] to-transparent"></div>
            </h2>
          </div>

          {/* Subheading with icon */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-8 w-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
              <span className="text-[#2563EB] text-lg">🎯</span>
            </div>
            <p className="text-lg text-[#1E293B]/80 font-medium">
              By the end of the program, you will:
            </p>
          </div>

          {/* Outcomes List - Enhanced */}
          <div className="space-y-4">
            {outcomes.map((item, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-xl transition-all duration-300 ${
                  item.highlight 
                    ? "bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] text-white shadow-xl hover:shadow-2xl hover:scale-[1.02]" 
                    : "bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#2563EB]/20 hover:border-[#2563EB] shadow-sm hover:shadow-md"
                }`}
              >
                {/* Animated background effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl ${
                  item.highlight 
                    ? "bg-gradient-to-r from-white/10 to-transparent" 
                    : "bg-gradient-to-r from-[#2563EB]/5 to-transparent"
                }`}></div>
                
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-xl"></div>

                {/* Content */}
                <div className="relative z-10 flex items-center gap-5 p-5">
                  {/* Icon container with animation */}
                  <div className={`flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                    item.highlight 
                      ? "bg-white/20 text-white" 
                      : "bg-[#2563EB]/10 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
                  }`}>
                    <span className="text-2xl">{item.icon}</span>
                  </div>

                  {/* Text */}
                  <span className={`flex-1 font-medium text-base ${
                    item.highlight ? "text-white" : "text-[#1E293B]"
                  }`}>
                    {item.text}
                  </span>

                  {/* Highlight badge inside card */}
                  {item.highlight && (
                    <div className="ml-2">
                      <div className="bg-yellow-400 text-[#1E293B] text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                        <span>🏆</span>
                        <span>CERTIFIED</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Certification Badge with animation */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full border border-[#2563EB]/20 shadow-md hover:shadow-lg transition-all group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-sm opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <span className="relative text-[#2563EB] text-xl">📜</span>
              </div>
              <span className="text-sm font-medium text-[#1E293B]">Industry-recognized certification upon completion</span>
            </div>
          </div>

          {/* CTA with enhanced design */}
          <div className="text-center mt-10">
            <button
              onClick={openForm}
              className="group relative inline-flex items-center gap-3 bg-[#2563EB] px-8 py-4 rounded-lg text-white font-semibold overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <span className="relative">Start Your Journey</span>
            </button>
            <p className="text-sm text-[#1E293B]/60 mt-3 flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#2563EB] rounded-full animate-pulse"></span>
              Limited seats available for next batch
            </p>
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