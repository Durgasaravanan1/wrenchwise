import React, { useState } from "react";
import FSForm from './FsForm';

export default function Career() {
  // Color Palette
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)

  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const careerRoles = [
    {
      icon: "💻",
      title: "Full Stack Developer",
      color: "#2563EB"
    },
    {
      icon: "⚛️",
      title: "MERN Stack Developer",
      color: "#2563EB"
    },
    {
      icon: "🎨",
      title: "Frontend Developer",
      color: "#2563EB"
    },
    {
      icon: "⚙️",
      title: "Backend Developer",
      color: "#2563EB"
    },
    {
      icon: "☁️",
      title: "Cloud Application Developer",
      color: "#2563EB"
    }
  ];

  return (
    <>
      <section className="px-6 py-16 bg-[#F1F5F9]">
        <div className="mx-auto max-w-4xl">
          {/* Simple Heading */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#1E293B]">
              Career <span className="text-[#2563EB]">Opportunities</span>
            </h2>
            <p className="mt-2 text-base text-[#1E293B]/70">
              After completion, you can apply for:
            </p>
          </div>

          {/* Simple List */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-[#2563EB]/10">
            {careerRoles.map((role, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 ${
                  index !== careerRoles.length - 1 ? "border-b border-[#2563EB]/10" : ""
                } hover:bg-[#F1F5F9] transition-colors group`}
              >
                <div className="w-10 h-10 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-lg group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                  {role.icon}
                </div>
               
                <span className="text-base text-[#1E293B]">{role.title}</span>
              </div>
            ))}
          </div>

          {/* Simple CTA */}
          <div className="text-center mt-8">
            <button
              onClick={openForm}
              className="inline-block bg-[#2563EB] px-6 py-3 rounded-lg text-white font-medium hover:bg-[#2563EB]/90 transition-colors cursor-pointer"
            >
              Start Your Journey →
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