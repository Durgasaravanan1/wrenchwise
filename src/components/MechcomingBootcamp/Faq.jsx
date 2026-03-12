// // faq.jsx
// import React, { useMemo, useState } from "react";

// export default function FAQ() {
//   const stats = useMemo(
//     () => [
//       { value: "90", label: "Minutes of live content" },
//       { value: "3", label: "Complex case studies" },
//       { value: "100%", label: "Free • No upsell" },
//     ],
//     []
//   );

//   const faqs = useMemo(
//     () => [
//       {
//         q: "Do I need OpenFOAM installed beforehand?",
//         a: "Not strictly required, but recommended. We have a 10–min setup check at the start and will help troubleshoot if needed.",
//       },
//       {
//         q: "What if I miss the live session?",
//         a: "Recordings are available for registered participants for 30 days after the webinar.",
//       },
//       {
//         q: "Is this a sales pitch?",
//         a: "No. This is pure technical content. No vendors, no tool promotions, no fluff. Just real hands-on CFD.",
//       },
//       {
//         q: "Can I ask my specific questions?",
//         a: "Yes! We dedicate 30 minutes to live Q&A. Bring your real challenges.",
//       },
//       {
//         q: "Will I get the case files afterward?",
//         a: "Absolutely. All case files and configuration templates are included for registered participants.",
//       },
//     ],
//     []
//   );

//   const [openIndex, setOpenIndex] = useState(2);

//   return (
//     <section className="w-full bg-[#eef3ff]">
//       {/* Top Stats */}
//       <div className="w-full bg-[#078f79]">
//         <div className="mx-auto max-w-7xl px-8">
//           <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-3">
//             {stats.map((s, i) => (
//               <div key={i} className="text-center text-white">
//                 <div className="text-[48px] font-semibold leading-none">
//                   {s.value}
//                 </div>
//                 <div className="mt-3 text-[18px] font-normal opacity-90">
//                   {s.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* FAQ Section */}
//       <div className="bg-white">
//         <div className="mx-auto max-w-7xl px-8 py-20">
//           <h2 className="text-center text-[40px] font-semibold tracking-tight text-slate-900">
//             Common Questions
//           </h2>

//           <div className="mx-auto mt-14 max-w-5xl space-y-6">
//             {faqs.map((item, idx) => {
//               const isOpen = openIndex === idx;
//               return (
//                 <FAQItem
//                   key={idx}
//                   q={item.q}
//                   a={item.a}
//                   isOpen={isOpen}
//                   onToggle={() => setOpenIndex(isOpen ? -1 : idx)}
//                 />
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- FAQ Item ---------------- */

// function FAQItem({ q, a, isOpen, onToggle }) {
//   return (
//     <div
//       className={[
//         "rounded-2xl border-2 bg-white transition-all",
//         isOpen ? "border-[#00b67a]" : "border-[#8ef0c9]",
//       ].join(" ")}
//     >
//       <button
//         type="button"
//         onClick={onToggle}
//         className="flex w-full items-center justify-between px-8 py-6 text-left"
//       >
//         <span
//           className={[
//             "text-[20px] font-semibold",
//             isOpen ? "text-[#067a5f]" : "text-slate-900",
//           ].join(" ")}
//         >
//           {q}
//         </span>

//         <Chevron
//           className={[
//             "h-5 w-5 transition-transform",
//             isOpen ? "rotate-180 text-[#067a5f]" : "text-slate-600",
//           ].join(" ")}
//         />
//       </button>

//       {isOpen && (
//         <div className="px-8 pb-8">
//           <p className="text-[18px] leading-[30px] text-slate-700 font-normal">
//             {a}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ---------------- Chevron Icon ---------------- */

// function Chevron({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className}>
//       <path
//         d="m6 9 6 6 6-6"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }


// faq.jsx
import React, { useMemo, useState } from "react";

export default function FAQ() {
  const stats = useMemo(
    () => [
      { value: "90", label: "Minutes of live content" },
      { value: "3", label: "Complex case studies" },
      { value: "100%", label: "Free • No upsell" },
    ],
    []
  );

  const faqs = useMemo(
    () => [
      {
        q: "Do I need OpenFOAM installed beforehand?",
        a: "Not strictly required, but recommended. We have a 10–min setup check at the start and will help troubleshoot if needed.",
      },
      {
        q: "What if I miss the live session?",
        a: "Recordings are available for registered participants for 30 days after the webinar.",
      },
      {
        q: "Is this a sales pitch?",
        a: "No. This is pure technical content. No vendors, no tool promotions, no fluff. Just real hands-on CFD.",
      },
      {
        q: "Can I ask my specific questions?",
        a: "Yes! We dedicate 30 minutes to live Q&A. Bring your real challenges.",
      },
      {
        q: "Will I get the case files afterward?",
        a: "Absolutely. All case files and configuration templates are included for registered participants.",
      },
    ],
    []
  );

  const [openIndex, setOpenIndex] = useState(2);

  return (
    <section className="w-full bg-[#eef3ff]">
      {/* Top Stats */}
      <div className="w-full bg-[#078f79]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 py-12 sm:py-14 md:py-16">
            {stats.map((s, i) => (
              <div key={i} className="text-center text-white">
                <div className="text-4xl sm:text-5xl md:text-[48px] font-semibold leading-tight md:leading-none">
                  {s.value}
                </div>
                <div className="mt-2 sm:mt-3 text-base sm:text-lg md:text-[18px] font-normal opacity-90">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-18 md:py-20">
          <h2 className="text-center text-3xl sm:text-4xl md:text-[40px] font-semibold tracking-tight text-slate-900">
            Common Questions
          </h2>

          <div className="mx-auto mt-10 sm:mt-12 md:mt-14 max-w-5xl space-y-4 sm:space-y-5 md:space-y-6">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <FAQItem
                  key={idx}
                  q={item.q}
                  a={item.a}
                  isOpen={isOpen}
                  onToggle={() => setOpenIndex(isOpen ? -1 : idx)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ Item ---------------- */

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div
      className={[
        "rounded-xl sm:rounded-2xl border-2 bg-white transition-all",
        isOpen ? "border-[#00b67a]" : "border-[#8ef0c9]",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 text-left"
      >
        <span
          className={[
            "text-base sm:text-lg md:text-[20px] font-semibold pr-4",
            isOpen ? "text-[#067a5f]" : "text-slate-900",
          ].join(" ")}
        >
          {q}
        </span>

        <Chevron
          className={[
            "h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 transition-transform duration-300",
            isOpen ? "rotate-180 text-[#067a5f]" : "text-slate-600",
          ].join(" ")}
        />
      </button>

      {isOpen && (
        <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8">
          <p className="text-sm sm:text-base md:text-[18px] leading-relaxed sm:leading-7 md:leading-[30px] text-slate-700 font-normal">
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Chevron Icon ---------------- */

function Chevron({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}