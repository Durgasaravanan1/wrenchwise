// // // whoshouldjoin.jsx
// // import React from "react";
// // import { CheckCircle2 } from "lucide-react";
// // import { useNavigate } from "react-router-dom";

// // export default function WhoShouldJoin() {
// //   const points = [
// //     "Basic knowledge of HTML and CSS",
// //     "Familiarity with JavaScript fundamentals",
// //     "Laptop with stable internet connection",
// //     "Willingness to write code during live sessions",
// //   ];

// //   const navigate = useNavigate();
// //   const handleRegister = () => {
// //     navigate("/webinar/checkout");
// //   };

// //   return (
// //     <section className="px-4 sm:px-6 py-12">
// //       {/* ✅ Same color combo + glow method as WebinarSidebar */}
// //       <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
// //         {/* Glow Blobs */}
// //         <div className="pointer-events-none absolute inset-0">
// //           <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
// //           <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
// //           <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
// //         </div>

// //         <div className="relative mx-auto max-w-5xl">
// //           {/* Heading */}
// //           <h2 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
// //             Who Should Join
// //           </h2>

// //           {/* ✅ Long glassy card under heading */}
// //           <div className="rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-7 shadow-lg backdrop-blur-2xl">
// //             <p className="text-base sm:text-lg font-semibold text-blue-50 text-center">
// //               Not for absolute beginners
// //             </p>

// //             <p className="mt-2 text-sm sm:text-base text-blue-100/80 leading-relaxed">
// //               This bootcamp is designed for learners who already understand the basics
// //               and want to build structured, type-safe React applications.
// //             </p>

// //             {/* <div className="mt-4 inline-flex rounded-full border border-pink-300/20 bg-pink-500/10 px-4 py-2 text-[11px] font-semibold text-blue-50">
// //               Prior React/TypeScript experience is helpful (not mandatory)
// //             </div> */}

// //             {/* Divider */}
// //             <div className="my-6 h-px w-full bg-white/15" />

// //             {/* ✅ Points in cards (same card style as WebinarSidebar) */}
// //             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
// //               {points.map((p, idx) => (
// //                 <PointCard key={idx} text={p} />
// //               ))}
// //             </div>

// //             {/* CTA */}
// //             <div className="mt-7 flex justify-center">
// //               <button onClick={handleRegister} className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:brightness-110 transition">
// //                 Check If You're Ready
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </section>
// //   );
// // }

// // function PointCard({ text }) {
// //   return (
// //     <div className="h-full min-h-[110px] rounded-3xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-2xl">
// //       <div className="flex h-full items-start gap-3">
// //         <CheckCircle2 className="h-6 w-6 text-pink-300 flex-shrink-0 mt-0.5" />
// //         <p className="text-sm font-semibold text-blue-50 leading-snug">{text}</p>
// //       </div>
// //     </div>
// //   );
// // }
// // whoshouldjoin.jsx
// import React, { useState } from "react";
// import { CheckCircle2 } from "lucide-react";
// import { ToastContainer } from "react-toastify";
// import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

// export default function WhoShouldJoin() {
//   const points = [
//     "Basic knowledge of HTML and CSS",
//     "Familiarity with JavaScript fundamentals",
//     "Laptop with stable internet connection",
//     "Willingness to write code during live sessions",
//   ];

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

//   const sessionTitle = "AI Website Builder Webinar (Tamil)";

//   return (
//     <>
//       <ToastContainer position="top-center" autoClose={4000} theme="light" />

//       {/* SUCCESS POPUP */}
//       {showSuccessPopup && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
//           <div className="bg-white rounded-3xl p-6 text-center max-w-sm">
//             <h3 className="text-xl font-semibold mb-2">
//               Registration Successful!
//             </h3>

//             <p className="text-gray-600 mb-5 text-sm">
//               Join our WhatsApp group for updates & session links.
//             </p>

//             <a
//               href="https://chat.whatsapp.com/IBnTT8Jt4vH5cSP0Qr0pOO?mode=gi_t"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-block bg-green-500 text-white rounded-full px-6 py-3 font-semibold"
//             >
//               Join WhatsApp Group
//             </a>

//             <button
//               onClick={() => setShowSuccessPopup(false)}
//               className="mt-4 block w-full rounded-full border border-gray-300 px-6 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
//               type="button"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       <section className="px-4 sm:px-6 py-12">
//         {/* ✅ Same color combo + glow method as WebinarSidebar */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
//           {/* Glow Blobs */}
//           <div className="pointer-events-none absolute inset-0">
//             <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
//             <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
//             <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
//           </div>

//           <div className="relative mx-auto max-w-5xl">
//             {/* Heading */}
//             <h2 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
//               Who Should Join
//             </h2>

//             {/* ✅ Long glassy card under heading */}
//             <div className="rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-7 shadow-lg backdrop-blur-2xl">
//               <p className="text-base sm:text-lg font-semibold text-blue-50 text-center">
//                 Not for absolute beginners
//               </p>

//              <p className="mt-2 text-sm sm:text-base text-blue-100/80 leading-relaxed text-center">
//   This webinar is designed for learners who already understand the basics
//   and want to build a real website using AI tools + a repeatable workflow.
// </p>

//               {/* Divider */}
//               <div className="my-6 h-px w-full bg-white/15" />

//               {/* ✅ Points in cards */}
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//                 {points.map((p, idx) => (
//                   <PointCard key={idx} text={p} />
//                 ))}
//               </div>

//               {/* CTA -> opens popup */}
//               <div className="mt-7 flex justify-center">
//                 <button
//                   onClick={openModal}
//                   className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:brightness-110 transition"
//                 >
//                   Check If You're Ready
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>
//       </section>

//       {/* ✅ Popup Form */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         sessionTitle={sessionTitle}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />
//     </>
//   );
// }

// function PointCard({ text }) {
//   return (
//     <div className="h-full min-h-[110px] rounded-3xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-2xl">
//       <div className="flex h-full items-start gap-3">
//         <CheckCircle2 className="h-6 w-6 text-pink-300 flex-shrink-0 mt-0.5" />
//         <p className="text-sm font-semibold text-blue-50 leading-snug">
//           {text}
//         </p>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

export default function WhoShouldJoin() {
  const points = [
    "Basic knowledge of HTML and CSS structure",
    "Familiarity with JavaScript fundamentals",
    "Laptop with stable internet connection for coding",
    "Willingness to write code during live interactive sessions",
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const sessionTitle = "AI Website Builder Webinar (Tamil)";

  return (
    <>
      <ToastContainer position="top-center" autoClose={4000} theme="light" />

      {/* ✅ Stylish Success Popup (same as WebinarsHero) */}
      {showSuccessPopup && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
          onClick={() => setShowSuccessPopup(false)}
        >
          <div
            className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon with Animation */}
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

      {/* MAIN CONTENT */}
      <section className="px-4 sm:px-6 py-12">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
            <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-5xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
              Who Should Join
            </h2>

            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-7 shadow-lg backdrop-blur-2xl">
              <p className="text-base sm:text-lg font-semibold text-blue-50 text-center">
                Not for absolute beginners
              </p>
              <p className="mt-2 text-sm sm:text-base text-blue-100/80 leading-relaxed text-center">
                This webinar is designed for learners who already understand the basics
                and want to build a real website using AI tools + a repeatable workflow.
              </p>

              <div className="my-6 h-px w-full bg-white/15" />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {points.map((p, idx) => (
                  <PointCard key={idx} text={p} />
                ))}
              </div>

              <div className="mt-7 flex justify-center">
                <button
                  onClick={openModal}
                  className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:brightness-110 transition"
                >
                  Check If You're Ready
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* ✅ Popup Form */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={closeModal}
        sessionTitle={sessionTitle}
        onSuccess={() => setShowSuccessPopup(true)}
      />
    </>
  );
}

function PointCard({ text }) {
  return (
    <div className="h-full min-h-[120px] rounded-3xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-2xl">
      <div className="flex h-full items-start gap-3">
        <CheckCircle2 className="h-6 w-6 text-pink-300 flex-shrink-0 mt-0.5" />
        <p className="text-sm font-semibold text-blue-50 leading-snug line-clamp-3">
          {text}
        </p>
      </div>
    </div>
  );
}
