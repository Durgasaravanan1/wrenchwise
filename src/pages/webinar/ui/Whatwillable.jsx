// // Whatwill.jsx
// import React from "react";
// import { CheckCircle2 } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// export default function Whatwill() {
//   const navigate = useNavigate();

//   const outcomes = [
//     {
//       title: "Understand TypeScript Benefits",
//       desc: "Learn how TypeScript improves reliability in React applications",
//     },
//     {
//       title: "Type Everything Confidently",
//       desc: "Confidently type components, props, hooks, and events",
//     },
//     {
//       title: "Build Reusable Components",
//       desc: "Build reusable and maintainable frontend components",
//     },
//     {
//       title: "Prevent Runtime Bugs",
//       desc: "Prevent common runtime bugs before they happen",
//     },
//     {
//       title: "Write Professional Code",
//       desc: "Follow clean code and professional project structure practices",
//     },
//   ];

//   const handleEnroll = () => {
//     navigate("/webinar/checkout");
//   };

//   const Card = ({ title, desc }) => (
//     <div className="group rounded-3xl bg-white p-6 border border-slate-200 shadow-[0_14px_30px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition-all">
//       <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/10 ring-1 ring-pink-500/20 group-hover:bg-pink-500/15 transition">
//         <CheckCircle2 className="h-6 w-6 text-pink-600" />
//       </div>
//       <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
//       <p className="text-sm text-slate-600">{desc}</p>
//     </div>
//   );

//   return (
//     <section className="relative overflow-hidden px-6 py-24">
//       {/* Pink combo background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-pink-50 via-white to-indigo-50/60" />
//       <div className="pointer-events-none absolute -top-24 -left-28 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl" />

//       <div className="relative mx-auto max-w-6xl">
//         {/* Header */}
//         <div className="text-center mb-14">
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
//             What You Will Be Able to Do
//           </h2>
//           <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
//             Master these critical skills and become a confident AI Website
//             developer
//           </p>
//         </div>

//         {/* ✅ Row 1: 3 cards */}
//         <div className="grid gap-6 md:grid-cols-3">
//           {outcomes.slice(0, 3).map((o, idx) => (
//             <Card key={idx} title={o.title} desc={o.desc} />
//           ))}
//         </div>

//         {/* ✅ Row 2: 2 cards centered */}
//         <div className="mt-6 flex justify-center">
//           <div className="grid gap-6 md:grid-cols-2 max-w-4xl w-full">
//             {outcomes.slice(3).map((o, idx) => (
//               <Card key={idx} title={o.title} desc={o.desc} />
//             ))}
//           </div>
//         </div>

//         {/* CTA */}
//         <div className="mt-12 text-center">
//           <button
//             onClick={handleEnroll}
//             className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 hover:brightness-110 transition"
//           >
//             Enroll Now and Start Learning
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
// Whatwill.jsx
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path

export default function Whatwill() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const outcomes = [
    {
      title: "Understand TypeScript Benefits",
      desc: "Learn how TypeScript improves reliability in React applications",
    },
    {
      title: "Type Everything Confidently",
      desc: "Confidently type components, props, hooks, and events",
    },
    {
      title: "Build Reusable Components",
      desc: "Build reusable and maintainable frontend components",
    },
    {
      title: "Prevent Runtime Bugs",
      desc: "Prevent common runtime bugs before they happen",
    },
    {
      title: "Write Professional Code",
      desc: "Follow clean code and professional project structure practices",
    },
  ];

  const sessionTitle = "AI Website Builder Bootcamp (Tamil)";

  const Card = ({ title, desc }) => (
    <div className="group rounded-3xl bg-white p-6 border border-slate-200 shadow-[0_14px_30px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition-all">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/10 ring-1 ring-pink-500/20 group-hover:bg-pink-500/15 transition">
        <CheckCircle2 className="h-6 w-6 text-pink-600" />
      </div>
      <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );

  return (
    <>
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50 via-white to-indigo-50/60" />
        <div className="pointer-events-none absolute -top-24 -left-28 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
              What You Will Be Able to Do
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Master these critical skills and become a confident AI Website developer
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {outcomes.slice(0, 3).map((o, idx) => (
              <Card key={idx} title={o.title} desc={o.desc} />
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl w-full">
              {outcomes.slice(3).map((o, idx) => (
                <Card key={idx} title={o.title} desc={o.desc} />
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
           <div className="flex justify-center">
  <button
    onClick={() => setIsModalOpen(true)}
    className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 hover:brightness-110 transition flex items-center justify-center gap-2"
  >
    <span className="text-xl">🎉</span>
    Get Free Access
  </button>
</div>
          </div>
        </div>
      </section>

      {/* ✅ Same popup form */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        sessionTitle={sessionTitle}
        onSuccess={() => setShowSuccessPopup(true)}
      />

      {/* ✅ Stylish Success Popup (from WebinarsHero) */}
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
