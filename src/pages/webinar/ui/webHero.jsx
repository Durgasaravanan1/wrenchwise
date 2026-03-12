
// // import React, { useState } from "react";
// // import { ToastContainer } from "react-toastify";
// // import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

// // const nextWebinar = {
// //   title: "Build & Deploy Your Personal Portfolio using AI (Tamil)",
// //   seatsLeft: 120,
// //   dates: "25th Feb 2026",
// //   day: "Every Wednesday",
// //   timing: "2:30hrs",
// // };

// // export default function WebinarsHero() {
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

// //   const openModal = () => setIsModalOpen(true);
// //   const closeModal = () => setIsModalOpen(false);

// //   return (
// //     <>
// //       <ToastContainer position="top-center" autoClose={4000} theme="light" />

// //       {/* HERO */}
// //       <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
// //         <div className="relative mx-auto flex max-w-6xl min-h-[75vh] flex-col items-center gap-12 px-4 py-16 lg:flex-row lg:gap-16">

// //           {/* LEFT CONTENT */}
// //           <div className="max-w-2xl text-center lg:text-left">
// //             <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-purple-500/40 bg-purple-900/40 px-4 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-200">
// //               Tamil • Beginner Friendly • Hands-on
// //             </p>

// //             <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
// //              Build & Deploy Your Personal Portfolio using AI  <br />
// //             </h1>

// //             <p className="mt-5 text-lg text-gray-300 max-w-xl leading-relaxed">
// //               In <b>One session</b>, you’ll go from <b>zero</b> to a live website -
// //               using AI tools + a simple workflow you can reuse. No hype. Just practical
// //               building.
// //             </p>

// //             <div className="mt-6 grid gap-3 max-w-xl">
// //               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
// //                 ✅ Build 1 full website layout (sections, images, content) using AI prompts
// //               </div>

// //               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
// //                 ✅ Deploy live + get a shareable link (portfolio-ready)
// //               </div>

// //               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
// //                 ✅ Learn the exact workflow: prompts → UI → publish (repeat for any business)
// //               </div>
// //             </div>

// //             {/* CTA */}
// //             <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
// //               <button
// //                 onClick={openModal}
// //                 className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 font-semibold shadow-lg hover:brightness-110 transition"
// //               >
// //                 Join Now (FREE)
// //               </button>
// //             </div>

// //             <p className="mt-4 text-xs text-gray-400">
// //               For students, freshers & anyone starting web development. You’ll
// //               leave with a live website + repeatable method.
// //             </p>
// //           </div>

// //           {/* RIGHT CARD */}
// //           <div className="w-full max-w-sm">
// //             <div className="rounded-3xl bg-white p-6 text-gray-900 shadow-xl">

// //               {/* DATE BADGE */}
// //               <div className="mb-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 px-4 py-2 text-center text-white">
// //                 <p className="text-xs uppercase tracking-widest opacity-90">
// //                   Webinar Date
// //                 </p>
// //                 <p className="text-lg font-extrabold">{nextWebinar.dates}</p>
// //                 <p className="text-sm font-medium mt-1">{nextWebinar.day}</p>
// //               </div>

// //               <h2 className="mt-2 text-lg font-semibold">
// //                 {nextWebinar.title}
// //               </h2>

// //               <hr className="my-4" />

// //               {/* DETAILS */}
// //               <div className="space-y-2 text-sm text-gray-800">
// //                 <p>
// //                   Outcome: <b>1 Live Website</b>
// //                 </p>
// //                 <p>
// //                   Language: <b>Tamil</b>
// //                 </p>
// //                 <p>
// //                   Mode: <b>Live Online</b>
// //                 </p>
// //                 <p>
// //                   Level: <b>Beginner</b>
// //                 </p>
// //                 <p>
// //                   Timing: <b>{nextWebinar.timing}</b>
// //                 </p>
// //               </div>

// //               <button
// //                 onClick={openModal}
// //                 className="mt-6 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 text-white font-semibold"
// //               >
// //                 Register Now (FREE)
// //               </button>

// //               <p className="mt-3 text-xs text-gray-500 text-center">
// //   Surprise:Live Rewards 
// //   <span className="ml-1 animate-pulse text-pink-500 drop-shadow-[0_0_6px_#f472b6]">
// //     🎁
// //   </span>
// // </p>


// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* POPUP FORM */}
// //       <WebinarRegisterPopup
// //         isOpen={isModalOpen}
// //         onClose={closeModal}
// //         sessionTitle={nextWebinar.title}
// //         onSuccess={() => setShowSuccessPopup(true)}
// //       />

// //       {/* SUCCESS POPUP */}
// //       {showSuccessPopup && (
// //   <div 
// //     className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
// //     onClick={() => setShowSuccessPopup(false)}
// //   >
// //     <div 
// //       className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
// //       onClick={(e) => e.stopPropagation()}
// //     >
// //       {/* Success Icon with Animation */}
// //       <div className="flex justify-center mb-6">
// //         <div className="relative">
// //           <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
// //           <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
// //             <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //             </svg>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Thank You Message */}
// //       <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
// //         Registration Successful!
// //       </h3>
      
// //       <p className="text-center text-white/70 mb-6">
// //         You're all set for the webinar
// //       </p>

// //       {/* WhatsApp Card */}
// //       <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
// //         <div className="flex items-center gap-3 mb-4">
// //           <div className="bg-green-500/20 rounded-full p-2">
// //             <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
// //               <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
// //               <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
// //             </svg>
// //           </div>
// //           <div>
// //             <h4 className="font-semibold text-white">Join WhatsApp Community</h4>
// //             <p className="text-xs text-white/60">Get updates, session links & network</p>
// //           </div>
// //         </div>

// //         <a
// //           href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //           className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
// //         >
// //           <span className="flex items-center gap-2">
// //             <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
// //               <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
// //               <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
// //             </svg>
// //             <span>Join WhatsApp Group</span>
// //           </span>
// //           <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// //           </svg>
// //         </a>
// //       </div>

// //       {/* Additional Info */}
// //       <div className="text-center mb-6">
// //         <p className="text-sm text-white/50">
// //           You'll receive session details on your email & WhatsApp
// //         </p>
// //       </div>

// //       {/* Close Button */}
// //       <button
// //         onClick={() => setShowSuccessPopup(false)}
// //         className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
// //         type="button"
// //       >
// //         <span>Close</span>
// //         <svg className="h-4 w-4 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //         </svg>
// //       </button>
// //     </div>
// //   </div>
// // )}
// //     </>
// //   );
// // }
// import React, { useState } from "react";
// import { ToastContainer } from "react-toastify";
// import WebinarRegisterPopup from "./WebinarForm";

// const nextWebinar = {
//   title: "Build a Real AI Product in 120 Minutes (Tamil)",
//   seatsLeft: 120,
//   dates: "25th Feb 2026",
//   day: "Coming Wednesday",
//   timing: "2:30 Hours",
// };

// export default function WebinarsHero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

//   return (
//     <>
//       <ToastContainer position="top-center" autoClose={4000} theme="light" />

//       {/* HERO */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
//         <div className="relative mx-auto flex max-w-6xl min-h-[75vh] flex-col items-center gap-12 px-4 py-16 lg:flex-row lg:gap-16">

//           {/* LEFT CONTENT */}
//           <div className="max-w-2xl text-center lg:text-left">
            
//             {/* BADGE - Updated with new text */}
//             <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-purple-500/40 bg-purple-900/40 px-4 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-200">
//               • Bonus: Free AI & Full Stack career path consultation
//             </p>

//             {/* HEADLINE */}
//             <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
//               Still learning basic coding <br className="hidden sm:block" />in the AI era?
//             </h1>

//             {/* SUBHEADLINE - Highlighted */}
//             <p className="mt-4 text-2xl text-purple-200 font-bold max-w-xl leading-relaxed bg-purple-900/30 p-4 rounded-2xl border border-purple-500/30">
//               Build a real AI product in 120 minutes —{" "}
//               <span className="text-white bg-gradient-to-r from-pink-500 to-purple-600 px-3 py-1 rounded-lg">
//                 Free live masterclass with Menaka R
//               </span>
//             </p>

//             {/* SUPPORT TEXT */}
//             <p className="mt-5 text-lg text-gray-300 max-w-xl leading-relaxed">
//               In <b>one powerful live session</b>, you'll go from beginner to
//               building and deploying a real AI-powered project using practical,
//               repeatable workflows.
//             </p>

//             {/* BENEFITS */}
//             <div className="mt-6 grid gap-3 max-w-xl">
//               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
//                 ✅ Build a real AI-powered project step-by-step
//               </div>

//               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
//                 ✅ Deploy it live and share your project instantly
//               </div>

//               <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
//                 ✅ Learn the exact workflow you can reuse for any idea
//               </div>
//             </div>

//             {/* CTA - Updated button text */}
//             <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
//               <button
//                 onClick={openModal}
//                 className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 font-semibold shadow-lg hover:brightness-110 transition"
//               >
//                 🎯 Secure My Free Seat
//               </button>
//             </div>

//             <p className="mt-4 text-xs text-gray-400">
//               For students, freshers & anyone entering tech. Leave with a real AI project + deploy-ready skills.
//             </p>
//           </div>

//           {/* RIGHT CARD */}
//           <div className="w-full max-w-sm">
//             <div className="rounded-3xl bg-white p-6 text-gray-900 shadow-xl">

//               {/* DATE BADGE - Removed Webinar Date text, updated to Coming Wednesday */}
//               <div className="mb-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 px-4 py-3 text-center text-white">
//                 <p className="text-lg font-extrabold">{nextWebinar.dates}</p>
//                 <p className="text-sm font-medium mt-1">{nextWebinar.day}</p>
//               </div>

//               <h2 className="mt-2 text-lg font-semibold">
//                 {nextWebinar.title}
//               </h2>

//               <hr className="my-4" />

//               {/* DETAILS */}
//               <div className="space-y-2 text-sm text-gray-800">
//                 <p>
//                   Outcome: <b>1 AI Project</b>
//                 </p>
//                 <p>
//                   Language: <b>Tamil</b>
//                 </p>
//                 <p>
//                   Mode: <b>Live Online</b>
//                 </p>
//                 <p>
//                   Level: <b>Beginner</b>
//                 </p>
//                 <p>
//                   Timing: <b>{nextWebinar.timing}</b>
//                 </p>
//               </div>

//               {/* BUTTON - Updated with action-oriented text */}
//               <button
//                 onClick={openModal}
//                 className="mt-6 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 text-white font-semibold hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105"
//               >
//                 ⚡ Reserve Your Spot Now
//               </button>

//               {/* SECONDARY BUTTON for more options */}
//               <button
//                 onClick={openModal}
//                 className="mt-3 w-full rounded-2xl border-2 border-purple-500 text-purple-700 py-3 font-semibold hover:bg-purple-50 transition-all"
//               >
//                 ✨ Get Free Access
//               </button>

//               {/* Removed Surprise rewards line */}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* POPUP FORM */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         sessionTitle={nextWebinar.title}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />

//       {/* SUCCESS POPUP */}
//       {showSuccessPopup && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
//           onClick={() => setShowSuccessPopup(false)}
//         >
//           <div
//             className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-2xl font-bold text-center mb-2 text-white">
//               🎉 Registration Successful!
//             </h3>

//             <p className="text-center text-white/70 mb-6">
//               You're all set for the masterclass.
//             </p>

//             <a
//               href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="block text-center bg-green-500 hover:bg-green-600 text-white rounded-xl px-5 py-3 font-semibold transition transform hover:scale-105"
//             >
//               📱 Join WhatsApp Group
//             </a>

//             <button
//               onClick={() => setShowSuccessPopup(false)}
//               className="mt-6 w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition"
//               type="button"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


import React, { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import WebinarRegisterPopup from "./WebinarForm";

const nextWebinar = {
  title: "Build a Real AI Product in 120 Minutes (Tamil)",
  // seatsLeft: 120,
  // dates: "25th Feb 2026",
  day: "Coming Wednesday",
 
};

export default function WebinarsHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
  // Title
  document.title =
    "Still Learning Basic Coding in the AI Era? Join Free Webinar";

  // Meta Description
  let descriptionTag = document.querySelector("meta[name='description']");
  if (!descriptionTag) {
    descriptionTag = document.createElement("meta");
    descriptionTag.setAttribute("name", "description");
    document.head.appendChild(descriptionTag);
  }
  descriptionTag.setAttribute(
    "content",
    "Join Wrench Wise free coding webinar and learn how to build AI-ready full stack skills that industry actually demands. Limited seats available."
  );

  // Meta Keywords
  let keywordsTag = document.querySelector("meta[name='keywords']");
  if (!keywordsTag) {
    keywordsTag = document.createElement("meta");
    keywordsTag.setAttribute("name", "keywords");
    document.head.appendChild(keywordsTag);
  }
  keywordsTag.setAttribute(
    "content",
    "free coding webinar India, AI coding session, beginner coding webinar, full stack webinar, AI era programming training"
  );
}, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <ToastContainer position="top-center" autoClose={4000} theme="light" />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="relative mx-auto flex max-w-6xl min-h-[75vh] flex-col items-center gap-12 px-4 py-16 lg:flex-row lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl text-center lg:text-left">
            
            {/* BADGE */}
            <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-purple-500/40 bg-purple-900/40 px-4 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-200">
              • Bonus: Free AI & Full Stack career path consultation
            </p>

            {/* HEADLINE */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Still learning basic coding <br className="hidden sm:block" />in the AI era?
            </h1>

            {/* SUBHEADLINE - Clean version without pink highlight */}
            <p className="mt-4 text-2xl text-purple-200 font-bold max-w-xl leading-relaxed border-l-4 border-purple-400 pl-4">
              Build a real AI product in 120 minutes -{" "}
              <span className="text-white font-bold">
                Free live masterclass with Menaka R
              </span>
            </p>

            {/* SUPPORT TEXT */}
            <p className="mt-5 text-lg text-gray-300 max-w-xl leading-relaxed">
              In <b>one powerful live session</b>, you'll go from beginner to
              building and deploying a real AI-powered project using practical,
              repeatable workflows.
            </p>

            {/* BENEFITS */}
            <div className="mt-6 grid gap-3 max-w-xl">
              <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
                ✅ Build a real AI-powered project step-by-step
              </div>

              <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
                ✅ Deploy it live and share your project instantly
              </div>

              <div className="rounded-2xl border border-purple-500/30 bg-purple-900/20 px-4 py-3 text-sm text-gray-200">
                ✅ Learn the exact workflow you can reuse for any idea
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                onClick={openModal}
                className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 font-semibold shadow-lg hover:brightness-110 transition"
              >
                🎯 Secure My Free Seat
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-400">
              For students, freshers & anyone entering tech. Leave with a real AI project + deploy-ready skills.
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="w-full max-w-sm">
            <div className="rounded-3xl bg-white p-6 text-gray-900 shadow-xl">

              {/* DAY BADGE - Date removed, only showing Coming Wednesday */}
              <div className="mb-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 px-4 py-3 text-center text-white">
                <p className="text-lg font-extrabold">📅 {nextWebinar.day}</p>
                <p className="text-sm font-medium mt-1">{nextWebinar.timing}</p>
              </div>

              <h2 className="mt-2 text-lg font-semibold">
                {nextWebinar.title}
              </h2>

              <hr className="my-4" />

              {/* DETAILS */}
              <div className="space-y-2 text-sm text-gray-800">
                <p>
                  Outcome: <b>1 AI Project</b>
                </p>
                <p>
                  Language: <b>Tamil</b>
                </p>
                <p>
                  Mode: <b>Live Online</b>
                </p>
                <p>
                  Duration: <b>2hrs</b>
                </p>
                <p>
                  Level: <b>Beginner</b>
                </p>

                
              </div>

              {/* SINGLE BUTTON - Get Free Access removed */}
              <button
                onClick={openModal}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 text-white font-semibold hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                ⚡ Reserve Your Spot Now
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* POPUP FORM */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={closeModal}
        sessionTitle={nextWebinar.title}
        onSuccess={() => setShowSuccessPopup(true)}
      />

      {/* SUCCESS POPUP */}
      {showSuccessPopup && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
          onClick={() => setShowSuccessPopup(false)}
        >
          <div
            className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-center mb-2 text-white">
              🎉 Registration Successful!
            </h3>

            <p className="text-center text-white/70 mb-6">
              You're all set for the masterclass.
            </p>

            <a
              href="https://chat.whatsapp.com/EpES3Vhlcg1Gub9VulcxKu?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-green-500 hover:bg-green-600 text-white rounded-xl px-5 py-3 font-semibold transition transform hover:scale-105"
            >
              📱 Join WhatsApp Group
            </a>

            <button
              onClick={() => setShowSuccessPopup(false)}
              className="mt-6 w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition"
              type="button"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}