// import React, { useState } from 'react';
// import FSForm from './FsForm';

// export default function FullstackHero() {
//   // Color Palette (No green - using blue only)
//   // Primary: #2563EB (blue-600)
//   // Secondary: #F1F5F9 (slate-100)
//   // Text: #1E293B (slate-800)
//   // Accent/Highlight: also #2563EB (blue only)

//   const [isFormOpen, setIsFormOpen] = useState(false);

//   const openForm = () => setIsFormOpen(true);
//   const closeForm = () => setIsFormOpen(false);

//   return (
//     <>
//       {/* Clean, Professional Hero Section - No Green */}
//       <section className="bg-[#F1F5F9] text-[#1E293B]">
//         <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
//           <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            
//             {/* LEFT CONTENT - Text & CTA */}
//             <div className="text-center lg:text-left">
//               {/* Badge / Announcement */}
//               <div className="mb-6 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-4 py-1.5 text-sm font-medium text-[#2563EB] shadow-sm">
//                 <span className="mr-2 flex h-2 w-2 animate-pulse rounded-full bg-[#2563EB]"></span>
//                 Admissions Open – Limited Seats
//               </div>

//               {/* Main Heading */}
//               <h1 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl lg:text-5xl xl:text-6xl">
//                 Become a Certified{' '}
//                 <span className="relative whitespace-nowrap text-[#2563EB]">
//                   Full Stack 4.0
//                 </span>{' '}
//                 Engineer
//               </h1>

//               {/* Subheading / Value Prop */}
//               <p className="mt-6 text-lg leading-relaxed text-[#1E293B]/85">
//                 Master the Complete <span className="font-semibold text-[#2563EB]">MERN Ecosystem</span> with{' '}
//                 <span className="font-semibold text-[#2563EB]">AI & Cloud Integration</span>.
//                 Built for College Students Who Want Real Industry Skills.
//               </p>

//               {/* Three-step highlight */}
//               <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
//                 <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
//                   <span className="text-xl">🚀</span>
//                   <span className="text-sm font-medium text-[#1E293B]">Learn</span>
//                 </div>
//                 <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
//                   <span className="text-xl">⚙️</span>
//                   <span className="text-sm font-medium text-[#1E293B]">Build</span>
//                 </div>
//                 <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
//                   <span className="text-xl">☁️</span>
//                   <span className="text-sm font-medium text-[#1E293B]">Deploy</span>
//                 </div>
//                 <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
//                   <span className="text-xl">💼</span>
//                   <span className="text-sm font-medium text-[#1E293B]">Get Job-Ready</span>
//                 </div>
//               </div>

//               {/* CTA Buttons */}
//               <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
//                 <button
//                   onClick={openForm}
//                   className="rounded-lg bg-[#2563EB] px-8 py-4 text-center font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 cursor-pointer"
//                 >
//                   👉 Apply Now
//                 </button>
              
//               </div>

//               {/* Trust / Micro-info */}
//               <p className="mt-6 text-sm text-[#1E293B]/70">
//                 ⏳ Limited seats available. Next batch starts soon.
//               </p>
//             </div>

//             {/* RIGHT CONTENT - Visual / Card Area */}
//             <div className="relative lg:ml-auto">
//               {/* Decorative accent elements - only blue */}
//               <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-[#2563EB] opacity-20 blur-2xl"></div>
//               <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-[#2563EB] opacity-20 blur-2xl"></div>

//               {/* Main Info Card */}
//               <div className="relative rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200">
//                 {/* Header with icon */}
//                 <div className="flex items-center gap-4">
//                   <div className="rounded-xl bg-[#F1F5F9] p-3">
//                     <svg className="h-8 w-8 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-[#1E293B]">MERN + AI/Cloud</h3>
//                     <p className="text-sm text-[#1E293B]/70">Industry‑aligned curriculum</p>
//                   </div>
//                 </div>

//                 {/* Features list - using blue checkmarks */}
//                 <ul className="mt-6 space-y-4">
//                   <li className="flex items-start gap-3">
//                     <span className="mt-0.5 text-[#2563EB]">✅</span>
//                     <span className="text-[#1E293B]">Build 6 real‑world projects (Portfolio, SaaS, AI tool)</span>
//                   </li>
//                   <li className="flex items-start gap-3">
//                     <span className="mt-0.5 text-[#2563EB]">✅</span>
//                     <span className="text-[#1E293B]">Master React, Node.js, MongoDB, Tailwind, Cloud deploy</span>
//                   </li>
//                   <li className="flex items-start gap-3">
//                     <span className="mt-0.5 text-[#2563EB]">✅</span>
//                     <span className="text-[#1E293B]">AI integration (OpenAI, LangChain basics) – future‑proof</span>
//                   </li>
//                   <li className="flex items-start gap-3">
//                     <span className="mt-0.5 text-[#2563EB]">✅</span>
//                     <span className="text-[#1E293B]">Certification + placement assistance</span>
//                   </li>
//                 </ul>

//                 {/* Divider */}
//                 <hr className="my-6" style={{ borderColor: '#F1F5F9' }} />

//                 {/* CTA inside card for quick action - now blue */}
//                 <div className="mt-8">
//                   <button
//                     onClick={openForm}
//                     className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 font-semibold text-white transition-all hover:bg-[#2563EB]/90 cursor-pointer"
//                   >
//                     <span>Apply Now</span>
//                     <span>→</span>
//                   </button>
//                   <p className="mt-2 text-center text-xs text-[#1E293B]/60">Limited seats • Early bird discount</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Optional separator or wave - blue */}
//       <div className="h-1 w-full bg-[#2563EB]"></div>

//       {/* Form Popup */}
//       {isFormOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closeForm}></div>
//           <div className="relative">
//             <button
//               onClick={closeForm}
//               className="absolute -top-2 -right-2 z-10 bg-white rounded-full p-1 shadow-lg hover:bg-[#F1F5F9]"
//             >
//               <svg className="w-5 h-5 text-[#1E293B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//             <FSForm onClose={closeForm} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


import React, { useState } from "react";
import FSForm from "./FsForm";

export default function FullstackHero() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return (
    <>
      <section className="bg-[#F1F5F9] text-[#1E293B]">
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            
            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">
              
              {/* Badge */}
              <div className="mb-6 inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-4 py-1.5 text-sm font-medium text-[#2563EB] shadow-sm">
                <span className="mr-2 flex h-2 w-2 animate-pulse rounded-full bg-[#2563EB]"></span>
                Admissions Open – Limited Seats
              </div>

              {/* MAIN HEADING */}
              <h1 className="text-4xl font-bold tracking-tight text-[#1E293B] sm:text-5xl lg:text-5xl xl:text-6xl">
                Become a Certified{" "}
                <span className="text-[#2563EB]">
                  Full Stack Developer
                </span>{" "}
                with AI & Cloud Skills
              </h1>

              {/* SUBTEXT */}
              <p className="mt-6 text-lg leading-relaxed text-[#1E293B]/85">
                Master the{" "}
                <span className="font-semibold text-[#2563EB]">
                  MERN Stack
                </span>
                , build{" "}
                <span className="font-semibold text-[#2563EB]">
                  real-world projects
                </span>
                , and launch your career with{" "}
                <span className="font-semibold text-[#2563EB]">
                  industry-ready expertise
                </span>.
              </p>

              {/* HIGHLIGHT STEPS */}
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
                  <span className="text-xl">📘</span>
                  <span className="text-sm font-medium">Learn</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
                  <span className="text-xl">⚙️</span>
                  <span className="text-sm font-medium">Build Projects</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
                  <span className="text-xl">☁️</span>
                  <span className="text-sm font-medium">Deploy to Cloud</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm">
                  <span className="text-xl">💼</span>
                  <span className="text-sm font-medium">Get Job Ready</span>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <button
                  onClick={openForm}
                  className="rounded-lg bg-[#2563EB] px-8 py-4 text-center font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]/90 hover:shadow-xl focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 cursor-pointer"
                >
                  👉 Apply Now
                </button>
              </div>

              <p className="mt-6 text-sm text-[#1E293B]/70">
                ⏳ Limited seats available. Next batch starts soon.
              </p>
            </div>

            {/* RIGHT CARD */}
            <div className="relative lg:ml-auto">
              
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-[#2563EB] opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-[#2563EB] opacity-20 blur-2xl"></div>

              <div className="relative rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-200">

                {/* CARD HEADER */}
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#F1F5F9] p-3">
                    <svg
                      className="h-8 w-8 text-[#2563EB]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#1E293B]">
                      MERN + AI + Cloud
                    </h3>
                    <p className="text-sm text-[#1E293B]/70">
                      Industry-aligned curriculum
                    </p>
                  </div>
                </div>

                {/* FEATURES */}
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[#2563EB]">✅</span>
                    Build 6 real-world projects (Portfolio, SaaS, AI tools)
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-[#2563EB]">✅</span>
                    Master React, Node.js, MongoDB, Tailwind
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-[#2563EB]">✅</span>
                    AI integrations & Cloud deployment
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-[#2563EB]">✅</span>
                    Certification + Placement Assistance
                  </li>
                </ul>

                <hr className="my-6 border-[#F1F5F9]" />

                {/* CARD CTA */}
                <button
                  onClick={openForm}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 font-semibold text-white hover:bg-[#2563EB]/90"
                >
                  Apply Now →
                </button>

                <p className="mt-2 text-center text-xs text-[#1E293B]/60">
                  Limited seats • Early bird discount
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-1 w-full bg-[#2563EB]"></div>

      {/* FORM POPUP */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeForm}
          ></div>

          <div className="relative">
            <button
              onClick={closeForm}
              className="absolute -top-2 -right-2 z-10 bg-white rounded-full p-1 shadow-lg hover:bg-[#F1F5F9]"
            >
              ✕
            </button>

            <FSForm onClose={closeForm} />
          </div>
        </div>
      )}
    </>
  );
}