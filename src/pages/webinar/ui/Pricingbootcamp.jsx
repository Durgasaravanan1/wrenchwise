// // // // // pricing.jsx
// // // // import React from "react";
// // // // import { CheckCircle2 } from "lucide-react";
// // // // import { useNavigate } from "react-router-dom";

// // // // export default function Pricing() {
// // // //   const navigate = useNavigate();

// // // //   const features = [
// // // //     "2 days of live training",
// // // //     "Real-world coding exercises",
// // // //     "Professional best practices",
// // // //     "Certificate of completion",
// // // //     "Internship evaluation",
// // // //   ];

// // // //   const handleRegister = () => {
// // // //     navigate("/webinar/checkout");
// // // //   };

// // // //   return (
// // // //     <section className="relative overflow-hidden px-6 py-12 bg-white">
// // // //       {/* Soft glow */}
// // // //       <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
// // // //       <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

// // // //       <div className="relative mx-auto max-w-5xl">
// // // //         {/* Heading */}
// // // //         <div className="text-center mb-7">
// // // //           <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
// // // //             Pricing
// // // //           </h2>
// // // //           <p className="mt-2 text-sm text-slate-600">
// // // //             Invest in your future at an unbeatable price
// // // //           </p>
// // // //         </div>

// // // //         {/* Card */}
// // // //         <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
// // // //           {/* Badge */}
// // // //           <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
// // // //             Bootcamp Pass
// // // //           </div>

// // // //           {/* Price */}
// // // //           <div className="mb-6">
// // // //             <p className="text-5xl font-extrabold text-slate-900 mb-1">₹3,000</p>
// // // //             <p className="text-sm text-slate-700">₹1,500 per day</p>
// // // //           </div>

// // // //           {/* Divider */}
// // // //           <div className="h-px w-full bg-white/60 mb-6" />

// // // //           {/* Features (Perfect Straight Line Alignment) */}
// // // //           <div className="flex justify-center mb-7">
// // // //             <div className="w-[280px] flex flex-col gap-4">
// // // //               {features.map((f, idx) => (
// // // //                 <div key={idx} className="flex items-center gap-3">
// // // //                   {/* Fixed Tick Column */}
// // // //                   <div className="w-[22px] flex justify-center">
// // // //                     <CheckCircle2 className="h-5 w-5 text-pink-600" />
// // // //                   </div>

// // // //                   {/* Text Column */}
// // // //                   <p className="text-sm text-slate-800 leading-snug text-left">
// // // //                     {f}
// // // //                   </p>
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           </div>

// // // //           {/* CTA */}
// // // //           <button
// // // //             onClick={handleRegister}
// // // //             className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
// // // //           >
// // // //             Register Now
// // // //           </button>

// // // //           {/* Note */}
// // // //           <p className="mt-4 text-[12px] text-slate-700">
// // // //             Limited seats • Certificate included • Internship evaluation
// // // //           </p>
// // // //         </div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }
// // // // pricing.jsx
// // // import React from "react";
// // // import { CheckCircle2 } from "lucide-react";
// // // import { useNavigate } from "react-router-dom";

// // // export default function Pricing() {
// // //   const navigate = useNavigate();

// // //   // Updated: Clear + simple commitment features (no hype)
// // //   const features = [
// // //     "2 live sessions (Tamil)",
// // //     "Step-by-step AI website building workflow",
// // //     "Build and publish 1 complete website",
// // //     "Replayable method you can reuse for projects",
// // //     "Certificate of completion",
// // //   ];

// // //   const handleRegister = () => {
// // //     navigate("/webinar/checkout");
// // //   };

// // //   return (
// // //     <section className="relative overflow-hidden px-6 py-12 bg-white">
// // //       {/* Soft glow */}
// // //       <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
// // //       <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

// // //       <div className="relative mx-auto max-w-5xl">
// // //         {/* Heading */}
// // //         <div className="text-center mb-7">
// // //           <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
// // //             Pricing & Registration
// // //           </h2>
// // //           <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
// // //             A simple, low-risk entry price — designed for beginners who want real clarity and a real outcome.
// // //           </p>
// // //         </div>

// // //         {/* Card */}
// // //         <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
// // //           {/* Badge */}
// // //           <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
// // //             Bootcamp Access Pass
// // //           </div>

// // //           {/* Price */}
// // //           <div className="mb-6">
// // //             {/* Updated price */}
// // //             <p className="text-5xl font-extrabold text-slate-900 mb-1">₹299</p>
// // //             <p className="text-sm text-slate-700">
// // //               Entry-level commitment • Beginner friendly
// // //             </p>
// // //           </div>

// // //           {/* Divider */}
// // //           <div className="h-px w-full bg-white/60 mb-6" />

// // //           {/* Session Format */}
// // //           <div className="mb-6 text-sm text-slate-800 space-y-1">
// // //             <p>
// // //               Format: <b>2 Live Online Sessions</b>
// // //             </p>
// // //             <p>
// // //               Outcome: <b>Build + Publish 1 Website</b>
// // //             </p>
// // //             <p>
// // //               Language: <b>Tamil</b>
// // //             </p>
// // //           </div>

// // //           {/* Features */}
// // //           <div className="flex justify-center mb-7">
// // //             <div className="w-[280px] flex flex-col gap-4">
// // //               {features.map((f, idx) => (
// // //                 <div key={idx} className="flex items-center gap-3">
// // //                   {/* Tick */}
// // //                   <div className="w-[22px] flex justify-center">
// // //                     <CheckCircle2 className="h-5 w-5 text-pink-600" />
// // //                   </div>

// // //                   {/* Text */}
// // //                   <p className="text-sm text-slate-800 leading-snug text-left">
// // //                     {f}
// // //                   </p>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>

// // //           {/* CTA */}
// // //           <button
// // //             onClick={handleRegister}
// // //             className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
// // //           >
// // //             Join for ₹299
// // //           </button>

// // //           {/* Calm reassurance */}
// // //           <p className="mt-4 text-[12px] text-slate-700">
// // //             No pressure. Just one clear step forward — build something real.
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // // // pricing.jsx
// // // import React, { useState } from "react";
// // // import { CheckCircle2 } from "lucide-react";
// // // import { ToastContainer } from "react-toastify";
// // // import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

// // // const nextWebinar = {
// // //   title: "AI Website Builder Bootcamp (Tamil)",
// // //   seatsLeft: 120,
// // //   price: "FREE",
// // //   dates: "21 & 22 Feb 2026",
// // // };

// // // export default function Pricing() {
// // //   const [isModalOpen, setIsModalOpen] = useState(false);
// // //   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

// // //   const openModal = () => setIsModalOpen(true);
// // //   const closeModal = () => setIsModalOpen(false);

// // //   // Clear + simple commitment features (no hype)
// // //   const features = [
// // //     "2 live sessions (Tamil)",
// // //     "Step-by-step AI website building workflow",
// // //     "Build and publish 1 complete website",
// // //     "Replayable method you can reuse for projects",
// // //     "Certificate of completion",
// // //   ];

// // //   return (
// // //     <>
// // //       <ToastContainer position="top-center" autoClose={4000} theme="light" />

// // //       <section className="relative overflow-hidden px-6 py-12 bg-white">
// // //         {/* Soft glow */}
// // //         <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
// // //         <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

// // //         <div className="relative mx-auto max-w-5xl">
// // //           {/* Heading */}
// // //           <div className="text-center mb-7">
// // //             <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
// // //               Pricing & Registration
// // //             </h2>
// // //             <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
// // //               A simple, low-risk entry — designed for beginners who want real clarity and a real outcome.
// // //             </p>
// // //           </div>

// // //           {/* Card */}
// // //           <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
// // //             {/* Badge */}
// // //             <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
// // //               Bootcamp Access Pass
// // //             </div>

// // //             {/* Dates badge (optional but helpful) */}
// // //             <div className="mb-5 rounded-2xl bg-white/60 px-4 py-3 text-slate-900">
// // //               <p className="text-[11px] uppercase tracking-widest text-slate-700">
// // //                 Bootcamp Dates
// // //               </p>
// // //               <p className="text-lg font-extrabold">{nextWebinar.dates}</p>
// // //             </div>

// // //             {/* Price -> FREE */}
// // //             <div className="mb-6">
// // //               <p className="text-5xl font-extrabold text-slate-900 mb-1">
// // //                 {nextWebinar.price}
// // //               </p>
// // //               <p className="text-sm text-slate-700">
// // //                 Beginner friendly • Zero cost entry
// // //               </p>
// // //             </div>

// // //             {/* Divider */}
// // //             <div className="h-px w-full bg-white/60 mb-6" />

// // //             {/* Session Format */}
// // //             <div className="mb-6 text-sm text-slate-800 space-y-1">
// // //               <p>
// // //                 Format: <b>2 Live Online Sessions</b>
// // //               </p>
// // //               <p>
// // //                 Outcome: <b>Build + Publish 1 Website</b>
// // //               </p>
// // //               <p>
// // //                 Language: <b>Tamil</b>
// // //               </p>
// // //             </div>

// // //             {/* Features */}
// // //             <div className="flex justify-center mb-7">
// // //               <div className="w-[280px] flex flex-col gap-4">
// // //                 {features.map((f, idx) => (
// // //                   <div key={idx} className="flex items-center gap-3">
// // //                     <div className="w-[22px] flex justify-center">
// // //                       <CheckCircle2 className="h-5 w-5 text-pink-600" />
// // //                     </div>
// // //                     <p className="text-sm text-slate-800 leading-snug text-left">
// // //                       {f}
// // //                     </p>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             {/* CTA -> opens popup */}
// // //             <button
// // //               onClick={openModal}
// // //               className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
// // //             >
// // //                   🎯 Secure My Free Seat (FREE)
// // //             </button>

// // //             {/* Calm reassurance */}
// // //             <p className="mt-4 text-[12px] text-slate-700">
// // //               No pressure. Just one clear step forward — build something real.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ✅ Popup form component */}
// // //       <WebinarRegisterPopup
// // //         isOpen={isModalOpen}
// // //         onClose={closeModal}
// // //         sessionTitle={nextWebinar.title}
// // //         onSuccess={() => setShowSuccessPopup(true)}
// // //       />

// // //       {/* ✅ Success popup */}
// // //       {showSuccessPopup && (
// // //         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
// // //           <div className="bg-white rounded-3xl p-6 text-center max-w-sm">
// // //             <h3 className="text-xl font-semibold mb-2">Registration Successful!</h3>
// // //             <p className="text-gray-600 mb-5 text-sm">
// // //               Join our WhatsApp group for updates & session links.
// // //             </p>

// // //             <a
// // //               href="https://chat.whatsapp.com/IBnTT8Jt4vH5cSP0Qr0pOO?mode=gi_t"
// // //               target="_blank"
// // //               rel="noopener noreferrer"
// // //               className="inline-block bg-green-500 text-white rounded-full px-6 py-3 font-semibold"
// // //             >
// // //               Join WhatsApp Group
// // //             </a>

// // //             <button
// // //               onClick={() => setShowSuccessPopup(false)}
// // //               className="mt-4 block w-full rounded-full border border-gray-300 px-6 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
// // //               type="button"
// // //             >
// // //               Close
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </>
// // //   );
// // // }
// // import React, { useState } from "react";
// // import { CheckCircle2 } from "lucide-react";
// // import { ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import WebinarRegisterPopup from "./WebinarForm";

// // const nextWebinar = {
// //   title: "AI Website Builder Webinar (Tamil)",
// //   seatsLeft: 120,
// //   price: "FREE",
// //   dates: "25th Feb 2026",
// //   day: "Every Wednesday",
// //   timing: "2:30hrs",
// // };

// // export default function Pricing() {
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

// //   const openModal = () => setIsModalOpen(true);
// //   const closeModal = () => setIsModalOpen(false);

// //   const features = [
// //     "1 live session (Tamil)",
// //     "Step-by-step AI website building workflow",
// //     "Build and publish 1 complete website",
// //     "Replayable method you can reuse for projects",
// //     "Certificate of completion",
// //   ];

// //   return (
// //     <>
// //       <ToastContainer position="top-center" autoClose={4000} theme="light" />

// //       <section className="relative overflow-hidden px-6 py-12 bg-white">
// //         <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
// //         <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

// //         <div className="relative mx-auto max-w-5xl">
// //           {/* Heading */}
// //           <div className="text-center mb-7">
// //             <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
// //               Registration Details
// //             </h2>
// //             <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
// //               A simple, low-risk entry - designed for beginners who want real clarity and a real outcome.
// //             </p>
// //           </div>

// //           {/* Card */}
// //           <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
// //             <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
// //               Webinar Access Pass
// //             </div>

// //             <div className="mb-5 rounded-2xl bg-white/60 px-4 py-3 text-slate-900">
// //               <p className="text-[11px] uppercase tracking-widest text-slate-700">
// //                 Webinar Date
// //               </p>
// //               <p className="text-lg font-extrabold">{nextWebinar.dates}</p>
// //               <p className="text-sm font-medium mt-1 text-slate-800">
// //                 {nextWebinar.day}
// //               </p>
// //             </div>

// //             <div className="mb-6">
// //               <p className="text-5xl font-extrabold text-slate-900 mb-1">
// //                 {nextWebinar.price}
// //               </p>
// //               <p className="text-sm text-slate-700">
// //                 Beginner friendly • Zero cost entry
// //               </p>
// //             </div>

// //             <div className="h-px w-full bg-white/60 mb-6" />

// //             {/* Details */}
// //             <div className="mb-6 text-sm text-slate-800 flex justify-center">
// //               <div className="grid grid-cols-[110px_1fr] gap-y-2 text-left">
// //                 <span className="font-semibold">Format</span>
// //                 <span>: Online Session</span>

// //                 <span className="font-semibold">Timing</span>
// //                 <span>: {nextWebinar.timing}</span>

// //                 <span className="font-semibold">Outcome</span>
// //                 <span>: Build + Publish 1 Website</span>

// //                 <span className="font-semibold">Language</span>
// //                 <span>: Tamil</span>
// //               </div>
// //             </div>

// //             {/* Features */}
// //             <div className="flex justify-center mb-7">
// //               <div className="w-[280px] flex flex-col gap-4">
// //                 {features.map((f, idx) => (
// //                   <div key={idx} className="flex items-center gap-3">
// //                     <div className="w-[22px] flex justify-center">
// //                       <CheckCircle2 className="h-5 w-5 text-pink-600" />
// //                     </div>
// //                     <p className="text-sm text-slate-800 leading-snug text-left">
// //                       {f}
// //                     </p>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* CTA */}
// //             <button
// //               onClick={openModal}
// //               className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
// //             >
// //                   🎯 Secure My Free Seat (FREE)
// //             </button>

// //             <p className="mt-4 text-[12px] text-slate-700">
// //               No pressure. Just one clear step forward - build something real.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Popup Form */}
// //       <WebinarRegisterPopup
// //         isOpen={isModalOpen}
// //         onClose={closeModal}
// //         sessionTitle={nextWebinar.title}
// //         onSuccess={() => setShowSuccessPopup(true)}
// //       />

// //       {/* ✅ Stylish Success Popup (same as WebinarsHero etc.) */}
// //       {showSuccessPopup && (
// //         <div
// //           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
// //           onClick={() => setShowSuccessPopup(false)}
// //         >
// //           <div
// //             className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
// //             onClick={(e) => e.stopPropagation()}
// //           >
// //             {/* Success Icon */}
// //             <div className="flex justify-center mb-6">
// //               <div className="relative">
// //                 <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
// //                 <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
// //                   <svg
// //                     className="h-12 w-12 text-white"
// //                     fill="none"
// //                     stroke="currentColor"
// //                     viewBox="0 0 24 24"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth={2}
// //                       d="M5 13l4 4L19 7"
// //                     />
// //                   </svg>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Message */}
// //             <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
// //               Registration Successful!
// //             </h3>
// //             <p className="text-center text-white/70 mb-6">
// //               You're all set for the webinar
// //             </p>

// //             {/* WhatsApp Card */}
// //             <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
// //               <div className="flex items-center gap-3 mb-4">
// //                 <div className="bg-green-500/20 rounded-full p-2">
// //                   <svg
// //                     className="h-5 w-5 text-green-400"
// //                     fill="currentColor"
// //                     viewBox="0 0 24 24"
// //                   >
// //                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
// //                     <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
// //                   </svg>
// //                 </div>
// //                 <div>
// //                   <h4 className="font-semibold text-white">
// //                     Join WhatsApp Community
// //                   </h4>
// //                   <p className="text-xs text-white/60">
// //                     Get updates, session links & network
// //                   </p>
// //                 </div>
// //               </div>

// //               <a
// //                 href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
// //               >
// //                 <span className="flex items-center gap-2">
// //                   <svg
// //                     className="h-5 w-5"
// //                     viewBox="0 0 24 24"
// //                     fill="currentColor"
// //                   >
// //                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
// //                   </svg>
// //                   <span>Join WhatsApp Group</span>
// //                 </span>
// //                 <svg
// //                   className="h-4 w-4 group-hover:translate-x-1 transition-transform"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth={2}
// //                     d="M9 5l7 7-7 7"
// //                   />
// //                 </svg>
// //               </a>
// //             </div>

// //             <div className="text-center mb-6">
// //               <p className="text-sm text-white/50">
// //                 You'll receive session details on your email & WhatsApp
// //               </p>
// //             </div>

// //             <button
// //               onClick={() => setShowSuccessPopup(false)}
// //               className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
// //               type="button"
// //             >
// //               <span>Close</span>
// //               <svg
// //                 className="h-4 w-4 group-hover:rotate-90 transition-transform"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M6 18L18 6M6 6l12 12"
// //                 />
// //               </svg>
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }
// import React, { useState } from "react";
// import { CheckCircle2 } from "lucide-react";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import WebinarRegisterPopup from "./WebinarForm";

// const nextWebinar = {
//   title: "AI Website Builder Webinar (Tamil)",
//   seatsLeft: 120,
//   price: "FREE",
//   dates: "25th Feb 2026",
//   day: "Coming Wednesday",
//   timing: "2hrs",
// };

// export default function Pricing() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

//   const features = [
//     "1 live session (Tamil)",
//     "Step-by-step AI website building workflow",
//     "Build and publish 1 complete website",
//     "Replayable method you can reuse for projects",
//     "Certificate of completion",
//   ];

//   return (
//     <>
//       <ToastContainer position="top-center" autoClose={4000} theme="light" />

//       <section className="relative overflow-hidden px-6 py-12 bg-white">
//         <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

//         <div className="relative mx-auto max-w-5xl">
//           {/* Heading */}
//           <div className="text-center mb-7">
//             <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
//               Registration Details
//             </h2>
//             <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
//               A simple, low-risk entry - designed for beginners who want real clarity and a real outcome.
//             </p>
//           </div>

//           {/* Card */}
//           <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
//             <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
//               Webinar Access Pass
//             </div>

//             {/* Day Badge - Date heading and date removed, only showing Coming Wednesday */}
//             <div className="mb-5 rounded-2xl bg-white/60 px-4 py-3 text-slate-900">
//               <p className="text-lg font-extrabold">📅 {nextWebinar.day}</p>
//               <p className="text-sm font-medium mt-1 text-slate-800">
//                 {nextWebinar.timing}
//               </p>
//             </div>

//             <div className="mb-6">
//               <p className="text-5xl font-extrabold text-slate-900 mb-1">
//                 {nextWebinar.price}
//               </p>
//               <p className="text-sm text-slate-700">
//                 Beginner friendly • Zero cost entry
//               </p>
//             </div>

//             <div className="h-px w-full bg-white/60 mb-6" />

//             {/* Details */}
//             <div className="mb-6 text-sm text-slate-800 flex justify-center">
//               <div className="grid grid-cols-[110px_1fr] gap-y-2 text-left">
//                 <span className="font-semibold">Format</span>
//                 <span>: Online Session</span>

//                 <span className="font-semibold">Timing</span>
//                 <span>: {nextWebinar.timing}</span>

//                 <span className="font-semibold">Outcome</span>
//                 <span>: Build + Publish 1 Website</span>

//                 <span className="font-semibold">Language</span>
//                 <span>: Tamil</span>
//               </div>
//             </div>

//             {/* Features */}
//             <div className="flex justify-center mb-7">
//               <div className="w-[280px] flex flex-col gap-4">
//                 {features.map((f, idx) => (
//                   <div key={idx} className="flex items-center gap-3">
//                     <div className="w-[22px] flex justify-center">
//                       <CheckCircle2 className="h-5 w-5 text-pink-600" />
//                     </div>
//                     <p className="text-sm text-slate-800 leading-snug text-left">
//                       {f}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* CTA */}
//             <button
//               onClick={openModal}
//               className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
//             >
//                   🎯 Secure My Free Seat 
//             </button>

//             <p className="mt-4 text-[12px] text-slate-700">
//               No pressure. Just one clear step forward - build something real.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Popup Form */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         sessionTitle={nextWebinar.title}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />

//       {/* ✅ Stylish Success Popup (same as WebinarsHero etc.) */}
//       {showSuccessPopup && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
//           onClick={() => setShowSuccessPopup(false)}
//         >
//           <div
//             className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Success Icon */}
//             <div className="flex justify-center mb-6">
//               <div className="relative">
//                 <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
//                 <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
//                   <svg
//                     className="h-12 w-12 text-white"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>

//             {/* Message */}
//             <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
//               Registration Successful!
//             </h3>
//             <p className="text-center text-white/70 mb-6">
//               You're all set for the webinar
//             </p>

//             {/* WhatsApp Card */}
//             <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="bg-green-500/20 rounded-full p-2">
//                   <svg
//                     className="h-5 w-5 text-green-400"
//                     fill="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                     <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-white">
//                     Join WhatsApp Community
//                   </h4>
//                   <p className="text-xs text-white/60">
//                     Get updates, session links & network
//                   </p>
//                 </div>
//               </div>

//               <a
//                 href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
//               >
//                 <span className="flex items-center gap-2">
//                   <svg
//                     className="h-5 w-5"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                   </svg>
//                   <span>Join WhatsApp Group</span>
//                 </span>
//                 <svg
//                   className="h-4 w-4 group-hover:translate-x-1 transition-transform"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5l7 7-7 7"
//                   />
//                 </svg>
//               </a>
//             </div>

//             <div className="text-center mb-6">
//               <p className="text-sm text-white/50">
//                 You'll receive session details on your email & WhatsApp
//               </p>
//             </div>

//             <button
//               onClick={() => setShowSuccessPopup(false)}
//               className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
//               type="button"
//             >
//               <span>Close</span>
//               <svg
//                 className="h-4 w-4 group-hover:rotate-90 transition-transform"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }



import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WebinarRegisterPopup from "./WebinarForm";

const nextWebinar = {
  title: "AI Website Builder Webinar (Tamil)",
  seatsLeft: 120,
  price: "FREE",
  dates: "25th Feb 2026",
  day: "Coming Wednesday",
  timing: "2hrs",
};

export default function Pricing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const features = [
    "1 live session (Tamil)",
    "Step-by-step AI website building workflow",
    "Build and publish 1 complete website",
    "Replayable method you can reuse for projects",
    "Certificate of completion",
  ];

  return (
    <>
      <ToastContainer position="top-center" autoClose={4000} theme="light" />

      <section className="relative overflow-hidden px-6 py-12 bg-white">
        <div className="pointer-events-none absolute -top-20 -left-28 h-64 w-64 rounded-full bg-pink-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          {/* Heading */}
          <div className="text-center mb-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Registration Details
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
              A simple, low-risk entry - designed for beginners who want real clarity and a real outcome.
            </p>
          </div>

          {/* Card */}
          <div className="mx-auto max-w-md rounded-3xl border border-white/40 bg-gradient-to-br from-[#ffe9d6] via-[#f7c9ff] to-[#cfe9ff] px-6 py-7 shadow-xl text-center">
            <div className="inline-flex rounded-full bg-white/70 px-4 py-1.5 text-[11px] font-semibold text-pink-700 shadow-sm mb-5">
              Webinar Access Pass
            </div>

            {/* Day Badge - Only showing Coming Wednesday, timing removed */}
            <div className="mb-5 rounded-2xl bg-white/60 px-4 py-3 text-slate-900">
              <p className="text-lg font-extrabold">📅 {nextWebinar.day}</p>
            </div>

            <div className="mb-6">
              <p className="text-5xl font-extrabold text-slate-900 mb-1">
                {nextWebinar.price}
              </p>
              <p className="text-sm text-slate-700">
                Beginner friendly • Zero cost entry
              </p>
            </div>

            <div className="h-px w-full bg-white/60 mb-6" />

            {/* Details */}
            <div className="mb-6 text-sm text-slate-800 flex justify-center">
              <div className="grid grid-cols-[110px_1fr] gap-y-2 text-left">
                <span className="font-semibold">Format</span>
                <span>: Online Session</span>

                <span className="font-semibold">Timing</span>
                <span>: {nextWebinar.timing}</span>

                <span className="font-semibold">Outcome</span>
                <span>: Build + Publish 1 Website</span>

                <span className="font-semibold">Language</span>
                <span>: Tamil</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex justify-center mb-7">
              <div className="w-[280px] flex flex-col gap-4">
                {features.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-[22px] flex justify-center">
                      <CheckCircle2 className="h-5 w-5 text-pink-600" />
                    </div>
                    <p className="text-sm text-slate-800 leading-snug text-left">
                      {f}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={openModal}
              className="w-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
            >
                  🎯 Secure My Free Seat 
            </button>

            <p className="mt-4 text-[12px] text-slate-700">
              No pressure. Just one clear step forward - build something real.
            </p>
          </div>
        </div>
      </section>

      {/* Popup Form */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={closeModal}
        sessionTitle={nextWebinar.title}
        onSuccess={() => setShowSuccessPopup(true)}
      />

      {/* ✅ Stylish Success Popup (same as WebinarsHero etc.) */}
      {showSuccessPopup && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
          onClick={() => setShowSuccessPopup(false)}
        >
          <div
            className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
                  <svg
                    className="h-12 w-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message */}
            <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Registration Successful!
            </h3>
            <p className="text-center text-white/70 mb-6">
              You're all set for the webinar
            </p>

            {/* WhatsApp Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-500/20 rounded-full p-2">
                  <svg
                    className="h-5 w-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white">
                    Join WhatsApp Community
                  </h4>
                  <p className="text-xs text-white/60">
                    Get updates, session links & network
                  </p>
                </div>
              </div>

              <a
                href="https://chat.whatsapp.com/EpES3Vhlcg1Gub9VulcxKu?mode=gi_t"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
              >
                <span className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  </svg>
                  <span>Join WhatsApp Group</span>
                </span>
                <svg
                  className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>

            <div className="text-center mb-6">
              <p className="text-sm text-white/50">
                You'll receive session details on your email & WhatsApp
              </p>
            </div>

            <button
              onClick={() => setShowSuccessPopup(false)}
              className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
              type="button"
            >
              <span>Close</span>
              <svg
                className="h-4 w-4 group-hover:rotate-90 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}