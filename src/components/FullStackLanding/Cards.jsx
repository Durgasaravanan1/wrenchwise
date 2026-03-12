import React, { useState } from "react";
import FSForm from './FsForm';

export default function Card() {
  // Color Palette
  // Primary: #2563EB (blue-600)
  // Secondary: #F1F5F9 (slate-100)
  // Text: #1E293B (slate-800)

  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const handleWhatsAppCounsellor = () => {
    const phoneNumber = "917550077725"; // Without + and country code format for WhatsApp
    const message = encodeURIComponent(
      "Hello, I'm interested in learning more about the Full Stack 4.0 program. Could you please provide me with details about the curriculum, batch schedules, and enrollment process?"
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      <section className="px-6 py-16 bg-gradient-to-b from-white to-[#F1F5F9]">
        <div className="mx-auto max-w-3xl">
          {/* Main Card */}
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-[#2563EB]/10">
            
            {/* Top Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#1E4B8F] to-[#2563EB]"></div>
            
            <div className="p-8 md:p-10 text-center">
              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-3">
                Ready to Start Your <span className="text-[#2563EB]">Tech Career</span>?
              </h2>
              
              {/* Subheading */}
              <p className="text-lg text-[#1E293B]/70 mb-6">
                🚀 Don't just learn coding. Build real-world applications.
              </p>

              {/* Availability Tag */}
              <div className="bg-[#F1F5F9] rounded-full px-6 py-3 mb-8 inline-block mx-auto border border-[#2563EB]/20">
                <p className="text-[#1E293B] font-semibold">
                  👉 Limited Seats Available • 👉 Enroll Today
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={openForm}
                  className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] px-8 py-4 rounded-xl text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
                >
                  <span>Apply Now</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
                
                <button
                  onClick={handleWhatsAppCounsellor}
                  className="group inline-flex items-center justify-center gap-2 bg-white border-2 border-[#2563EB] px-8 py-4 rounded-xl text-[#2563EB] font-semibold hover:bg-[#F1F5F9] transition-all hover:scale-105 cursor-pointer"
                >
                  <span className="text-xl">📱</span>
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
              
              {/* WhatsApp quick info */}
              <p className="text-sm text-[#1E293B]/50 mt-4 flex items-center justify-center gap-1">
                <span>⚡</span>
                <span>Quick response via WhatsApp within 1 hour</span>
              </p>
            </div>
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