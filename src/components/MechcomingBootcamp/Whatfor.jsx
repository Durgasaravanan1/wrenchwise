// // whatfor.jsx
// import React, { useEffect, useState } from "react";
// import Form from "./Form"; // <-- adjust path if needed

// export default function WhatFor() {
//   const [open, setOpen] = useState(false);

//   const sections = [
//     {
//       idx: 1,
//       tone: "blue",
//       title: "Volumetric Heat Source",
//       subtitle: "Electronics & Batteries Cooling Challenge",
//       scenario: "Injecting heat inside a domain without destroying solver stability.",
//       label: "You'll learn:",
//       bullets: [
//         "How to use fvOptions correctly for localized heating (W/m³)",
//         "How to avoid energy divergence issues",
//         "How to monitor temperature convergence properly",
//         "How to stabilize source-driven simulations",
//       ],
//       italic:
//         "If you work in battery cooling or electronics thermal design — this is foundational.",
//     },
//     {
//       idx: 2,
//       tone: "amber",
//       title: "Natural Convection & Buoyancy",
//       subtitle: "HVAC & Thermal Stratification Challenge",
//       scenario: "Why your buoyancy-driven flow refuses to move.",
//       label: "We'll cover:",
//       bullets: [
//         "How to correctly set up buoyantSimpleFoam",
//         "When to use the Boussinesq approximation",
//         "When to use full Ideal Gas density",
//         "The rhoRef mistake that silently kills convection cases",
//         "How gravity actually interacts with your thermodynamics model",
//       ],
//       italic:
//         "You'll finally understand why your flow field stays frozen — and how to fix it instantly.",
//     },
//     {
//       idx: 3,
//       tone: "purple",
//       title: "Conjugate Heat Transfer (CHT)",
//       subtitle: "The holy grail of thermal CFD",
//       intro:
//         "We'll build a multi-region simulation solving solids and fluids together using chtMultiRegionFoam.",
//       label: "You'll learn:",
//       bullets: [
//         "How OpenFOAM handles multi-region thermodynamics",
//         "Folder structure for solids and fluids",
//         "Region-wise material setup",
//         "How turbulentTemperatureCoupledBaffleMixed actually works",
//         "How to ensure stable heat transfer across the solid–fluid interface",
//       ],
//       italic:
//         "No magic. No guessing. Just clear understanding of what's happening under the hood.",
//     },
//   ];

//   // modal behavior
//   useEffect(() => {
//     if (!open) return;

//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <>
//       <section className="w-full bg-white">
//         <div className="mx-auto max-w-7xl px-8 py-16">
//           {/* Title */}
//           <h2 className="text-[38px] leading-[1.1] font-extrabold tracking-tight text-slate-900 sm:text-[42px]">
//             What You'll Learn (Live &amp; Hands-On)
//           </h2>

//           {/* Intro */}
//           <p className="mt-6 max-w-5xl text-[18px] leading-[30px] text-slate-700 sm:text-[20px] sm:leading-[34px]">
//             In this intensive 90-minute live workshop, we will open the terminal
//             and build real thermal simulations from scratch using OpenFOAM 2506.
//             You will see three practical industrial scenarios built step-by-step.
//           </p>

//           {/* Cards */}
//           <div className="mt-12 space-y-12">
//             {sections.map((s) => (
//               <LearnCard key={s.idx} data={s} />
//             ))}
//           </div>

//           {/* ✅ Centered Register Button */}
//           <div className="mt-16 flex justify-center">
//             <button
//               type="button"
//               onClick={() => setOpen(true)}
//               className="inline-flex items-center justify-center rounded-xl bg-[#0a8f74] px-10 py-4 text-[16px] font-semibold text-white shadow-sm transition hover:brightness-105"
//             >
//               Register Now
//               <span className="ml-2">→</span>
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Modal */}
//       <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
//         <Form />
//       </Modal>
//     </>
//   );
// }

// /* ----------------------------- Card ----------------------------- */

// function LearnCard({ data }) {
//   const theme = getTheme(data.tone);

//   return (
//     <div className={`rounded-3xl border-2 px-10 py-10 ${theme.border} ${theme.bg}`}>
//       <div className="flex items-start gap-8">
//         <div className="mt-2">
//           <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
//             <span className={`text-[26px] font-extrabold ${theme.accent}`}>
//               {data.idx}
//             </span>
//           </div>
//         </div>

//         <div className="flex-1">
//           <h3 className={`text-[30px] font-extrabold ${theme.title}`}>
//             {data.title}
//           </h3>

//           <div className={`mt-2 text-[18px] font-bold ${theme.sub}`}>
//             {data.subtitle}
//           </div>

//           {data.scenario && (
//             <p className="mt-6 text-[18px] leading-[30px] text-slate-800">
//               <span className="font-bold">Scenario:</span> {data.scenario}
//             </p>
//           )}

//           {data.intro && (
//             <p className="mt-6 text-[18px] leading-[30px] text-slate-800">
//               {data.intro}
//             </p>
//           )}

//           <div className="mt-8 text-[18px] font-bold text-slate-900">
//             {data.label}
//           </div>

//           <ul className="mt-4 space-y-4 pl-8">
//             {data.bullets.map((b, i) => (
//               <li key={i} className="flex items-start gap-3">
//                 <span className={`mt-[10px] h-2 w-2 rounded-full ${theme.dot}`} />
//                 <span className="text-[17px] leading-[28px] text-slate-800">
//                   {b}
//                 </span>
//               </li>
//             ))}
//           </ul>

//           <p className={`mt-8 text-[17px] italic font-semibold ${theme.italic}`}>
//             {data.italic}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- Modal ----------------------------- */

// function Modal({ open, onClose, title, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[999]">
//       <div className="absolute inset-0 bg-black/40" onClick={onClose} />

//       <div className="relative flex min-h-full items-center justify-center p-4">
//         <div
//           onClick={(e) => e.stopPropagation()}
//           className="w-full max-w-[520px] rounded-2xl border border-[#10b981]/25 bg-white shadow-[0_30px_80px_rgba(2,44,34,0.25)]"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//             <div className="text-[16px] font-semibold text-slate-900">
//               {title}
//             </div>
//             <button
//               onClick={onClose}
//               className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
//             >
//               ✕
//             </button>
//           </div>

//           <div className="px-5 py-5">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- Theme ----------------------------- */

// function getTheme(tone) {
//   switch (tone) {
//     case "blue":
//       return {
//         bg: "bg-[#eaf3ff]",
//         border: "border-[#8ab7ff]",
//         accent: "text-[#1d4ed8]",
//         title: "text-[#0f2b66]",
//         sub: "text-[#1d4ed8]",
//         dot: "bg-[#1d4ed8]",
//         italic: "text-[#1d4ed8]",
//       };
//     case "amber":
//       return {
//         bg: "bg-[#fff4de]",
//         border: "border-[#f0b429]",
//         accent: "text-[#d97706]",
//         title: "text-[#7a3f00]",
//         sub: "text-[#b45309]",
//         dot: "bg-[#d97706]",
//         italic: "text-[#b45309]",
//       };
//     default:
//       return {
//         bg: "bg-[#f6ecff]",
//         border: "border-[#c9a6ff]",
//         accent: "text-[#7c3aed]",
//         title: "text-[#4c1d95]",
//         sub: "text-[#6d28d9]",
//         dot: "bg-[#7c3aed]",
//         italic: "text-[#6d28d9]",
//       };
//   }
// }



// whatfor.jsx
import React, { useEffect, useState } from "react";
import Form from "./Form"; // <-- adjust path if needed

export default function WhatFor() {
  const [open, setOpen] = useState(false);

  const sections = [
    {
      idx: 1,
      tone: "blue",
      title: "Volumetric Heat Source",
      subtitle: "Electronics & Batteries Cooling Challenge",
      scenario: "Injecting heat inside a domain without destroying solver stability.",
      label: "You'll learn:",
      bullets: [
        "How to use fvOptions correctly for localized heating (W/m³)",
        "How to avoid energy divergence issues",
        "How to monitor temperature convergence properly",
        "How to stabilize source-driven simulations",
      ],
      italic:
        "If you work in battery cooling or electronics thermal design — this is foundational.",
    },
    {
      idx: 2,
      tone: "amber",
      title: "Natural Convection & Buoyancy",
      subtitle: "HVAC & Thermal Stratification Challenge",
      scenario: "Why your buoyancy-driven flow refuses to move.",
      label: "We'll cover:",
      bullets: [
        "How to correctly set up buoyantSimpleFoam",
        "When to use the Boussinesq approximation",
        "When to use full Ideal Gas density",
        "The rhoRef mistake that silently kills convection cases",
        "How gravity actually interacts with your thermodynamics model",
      ],
      italic:
        "You'll finally understand why your flow field stays frozen — and how to fix it instantly.",
    },
    {
      idx: 3,
      tone: "purple",
      title: "Conjugate Heat Transfer (CHT)",
      subtitle: "The holy grail of thermal CFD",
      intro:
        "We'll build a multi-region simulation solving solids and fluids together using chtMultiRegionFoam.",
      label: "You'll learn:",
      bullets: [
        "How OpenFOAM handles multi-region thermodynamics",
        "Folder structure for solids and fluids",
        "Region-wise material setup",
        "How turbulentTemperatureCoupledBaffleMixed actually works",
        "How to ensure stable heat transfer across the solid–fluid interface",
      ],
      italic:
        "No magic. No guessing. Just clear understanding of what's happening under the hood.",
    },
  ];

  // modal behavior
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14 md:py-16">
          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] leading-tight sm:leading-[1.1] font-extrabold tracking-tight text-slate-900">
            What You'll Learn (Live &amp; Hands-On)
          </h2>

          {/* Intro */}
          <p className="mt-4 sm:mt-5 md:mt-6 max-w-5xl text-sm sm:text-base md:text-lg lg:text-[18px] xl:text-[20px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[30px] xl:leading-[34px] text-slate-700">
            In this intensive 90-minute live workshop, we will open the terminal
            and build real thermal simulations from scratch using OpenFOAM 2506.
            You will see three practical industrial scenarios built step-by-step.
          </p>

          {/* Cards */}
          <div className="mt-8 sm:mt-10 md:mt-12 space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
            {sections.map((s) => (
              <LearnCard key={s.idx} data={s} />
            ))}
          </div>

          {/* ✅ Centered Register Button */}
          <div className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 flex justify-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center rounded-xl bg-[#0a8f74] px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-[16px] font-semibold text-white shadow-sm transition hover:brightness-105 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#0a8f74]/30"
            >
              Register Now
              <span className="ml-2 text-lg sm:text-xl md:text-2xl">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
        <Form />
      </Modal>
    </>
  );
}

/* ----------------------------- Card ----------------------------- */

function LearnCard({ data }) {
  const theme = getTheme(data.tone);

  return (
    <div className={`rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 px-4 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 md:py-8 lg:py-10 ${theme.border} ${theme.bg}`}>
      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 md:gap-6 lg:gap-8">
        <div className="flex-shrink-0">
          <div className={`flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-sm ${theme.indexBg}`}>
            <span className={`text-lg sm:text-xl md:text-2xl lg:text-[26px] font-extrabold ${theme.accent}`}>
              {data.idx}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full">
          <h3 className={`text-xl sm:text-2xl md:text-3xl lg:text-[30px] font-extrabold ${theme.title}`}>
            {data.title}
          </h3>

          <div className={`mt-1 sm:mt-2 text-sm sm:text-base md:text-lg lg:text-[18px] font-bold ${theme.sub}`}>
            {data.subtitle}
          </div>

          {data.scenario && (
            <p className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 text-sm sm:text-base md:text-lg lg:text-[18px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[30px] text-slate-800">
              <span className="font-bold">Scenario:</span> {data.scenario}
            </p>
          )}

          {data.intro && (
            <p className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 text-sm sm:text-base md:text-lg lg:text-[18px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[30px] text-slate-800">
              {data.intro}
            </p>
          )}

          <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 text-sm sm:text-base md:text-lg lg:text-[18px] font-bold text-slate-900">
            {data.label}
          </div>

          <ul className="mt-2 sm:mt-3 md:mt-4 space-y-2 sm:space-y-3 md:space-y-4 pl-4 sm:pl-5 md:pl-6 lg:pl-8">
            {data.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 sm:gap-3">
                <span className={`mt-1.5 sm:mt-2 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full flex-shrink-0 ${theme.dot}`} />
                <span className="text-xs sm:text-sm md:text-base lg:text-[17px] leading-relaxed sm:leading-6 md:leading-7 lg:leading-[28px] text-slate-800">
                  {b}
                </span>
              </li>
            ))}
          </ul>

          <p className={`mt-4 sm:mt-5 md:mt-6 lg:mt-8 text-xs sm:text-sm md:text-base lg:text-[17px] italic font-semibold ${theme.italic}`}>
            {data.italic}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Modal ----------------------------- */

function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative flex min-h-full items-center justify-center p-3 sm:p-4">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[90%] sm:max-w-[480px] md:max-w-[520px] rounded-xl sm:rounded-2xl border border-[#10b981]/25 bg-white shadow-[0_30px_80px_rgba(2,44,34,0.25)]"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-4">
            <div className="text-sm sm:text-base md:text-[16px] font-semibold text-slate-900">
              {title}
            </div>
            <button
              onClick={onClose}
              className="grid h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              <span className="text-sm sm:text-base">✕</span>
            </button>
          </div>

          <div className="px-3 sm:px-4 md:px-5 py-3 sm:py-4 md:py-5 max-h-[70vh] overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Theme ----------------------------- */

function getTheme(tone) {
  switch (tone) {
    case "blue":
      return {
        bg: "bg-[#eaf3ff]",
        border: "border-[#8ab7ff]",
        accent: "text-[#1d4ed8]",
        title: "text-[#0f2b66]",
        sub: "text-[#1d4ed8]",
        dot: "bg-[#1d4ed8]",
        italic: "text-[#1d4ed8]",
        indexBg: "",
      };
    case "amber":
      return {
        bg: "bg-[#fff4de]",
        border: "border-[#f0b429]",
        accent: "text-[#d97706]",
        title: "text-[#7a3f00]",
        sub: "text-[#b45309]",
        dot: "bg-[#d97706]",
        italic: "text-[#b45309]",
        indexBg: "",
      };
    default: // purple
      return {
        bg: "bg-[#f6ecff]",
        border: "border-[#c9a6ff]",
        accent: "text-[#7c3aed]",
        title: "text-[#4c1d95]",
        sub: "text-[#6d28d9]",
        dot: "bg-[#7c3aed]",
        italic: "text-[#6d28d9]",
        indexBg: "",
      };
  }
}