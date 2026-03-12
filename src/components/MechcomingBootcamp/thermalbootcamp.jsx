// // ThermalCFD.jsx
// import React from "react";

// export default function ThermalCFD() {
//   const painPoints = [
//     "You create a natural convection case… and the air doesn't move.",
//     "You couple a solid and fluid region… and the interface diverges instantly.",
//     "You fight with thermophysicalProperties for hours just to define a material.",
//     "You add a heat source… and the solver explodes.",
//     "You stare at fvOptions wondering why it's not doing anything.",
//   ];

//   return (
//     <section className="w-full bg-[#f5f7f8]">
//       <div className="mx-auto max-w-7xl px-8 py-24">

//         {/* Heading */}
//         <h2 className="text-[52px] leading-[1.1] font-extrabold tracking-tight text-slate-900">
//           Thermal CFD Shouldn't Feel Like Debugging Hell
//         </h2>

//         {/* Subtext */}
//         <p className="mt-8 text-[22px] leading-[36px] text-slate-600 max-w-5xl">
//           Let's be honest. If you've tried setting up heat transfer in OpenFOAM,
//           you've probably faced this:
//         </p>

//         {/* Pain Points */}
//         <div className="mt-16 space-y-8">
//           {painPoints.map((item, index) => (
//             <PainCard key={index} text={item} />
//           ))}
//         </div>

//         {/* Green Section */}
//         <div className="mt-20 rounded-3xl border-2 border-[#00b67a] bg-[#d9f7ee] px-12 py-14">
//           <h3 className="text-[30px] leading-[1.3] font-extrabold text-slate-900 max-w-4xl">
//             You don't need another lecture explaining the Navier–Stokes equations.
//           </h3>

//           <p className="mt-8 text-[20px] leading-[34px] text-slate-700 max-w-5xl">
//             You need: The exact dictionaries to edit. The exact parameters to change.
//             The exact reason why your case fails. And how to fix it confidently.
//           </p>

//           <div className="mt-8 flex items-center gap-4 text-[20px] text-slate-700">
//             <span>This is not theory. This is:</span>

//             <span className="bg-white px-5 py-2 rounded-lg font-mono text-[18px] shadow-sm border border-slate-200">
//               terminal → dictionaries → run → debug → fix → visualize
//             </span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- Pain Card ---------------- */

// function PainCard({ text }) {
//   return (
//     <div className="border-2 border-[#f3b3b3] rounded-2xl px-10 py-8 bg-[#fffafa]">
//       <div className="flex items-center gap-6">
//         <span className="text-red-600 text-2xl font-bold">→</span>
//         <p className="text-[20px] leading-[34px] text-slate-800">
//           {text}
//         </p>
//       </div>
//     </div>
//   );
// }

// ThermalCFD.jsx
// import React from "react";

// export default function ThermalCFD() {
//   const painPoints = [
//     "You create a natural convection case… and the air doesn't move.",
//     "You couple a solid and fluid region… and the interface diverges instantly.",
//     "You fight with thermophysicalProperties for hours just to define a material.",
//     "You add a heat source… and the solver explodes.",
//     "You stare at fvOptions wondering why it's not doing anything.",
//   ];

//   return (
//     <section className="w-full bg-[#f5f7f8]">
//       <div className="mx-auto max-w-7xl px-8 py-24">

//         {/* Heading */}
//         <h2 className="text-[52px] leading-[1.1] font-extrabold tracking-tight text-slate-900">
//           Thermal CFD Shouldn't Feel Like Debugging Hell
//         </h2>

//         {/* Subtext */}
//         <p className="mt-8 text-[22px] leading-[36px] text-slate-600 max-w-5xl">
//           Let's be honest. If you've tried setting up heat transfer in OpenFOAM,
//           you've probably faced this:
//         </p>

//         {/* Pain Points */}
//         <div className="mt-16 space-y-8">
//           {painPoints.map((item, index) => (
//             <PainCard key={index} text={item} />
//           ))}
//         </div>

//         {/* Green Section */}
//         <div className="mt-20 rounded-3xl border-2 border-[#00b67a] bg-[#d9f7ee] px-12 py-14">
//           <h3 className="text-[30px] leading-[1.3] font-extrabold text-slate-900 max-w-4xl">
//             You don't need another lecture explaining the Navier–Stokes equations.
//           </h3>

//           <p className="mt-8 text-[20px] leading-[34px] text-slate-700 max-w-5xl">
//             You need: The exact dictionaries to edit. The exact parameters to change.
//             The exact reason why your case fails. And how to fix it confidently.
//           </p>

//           <div className="mt-8 flex items-center gap-4 text-[20px] text-slate-700">
//             <span>This is not theory. This is:</span>

//             <span className="bg-white px-5 py-2 rounded-lg font-mono text-[18px] shadow-sm border border-slate-200">
//               terminal → dictionaries → run → debug → fix → visualize
//             </span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- Pain Card ---------------- */

// function PainCard({ text }) {
//   return (
//     <div className="border-2 border-[#f3b3b3] rounded-2xl px-10 py-8 bg-[#fffafa]">
//       <div className="flex items-center gap-6">
//         <span className="text-red-600 text-2xl font-bold">→</span>
//         <p className="text-[20px] leading-[34px] text-slate-800">
//           {text}
//         </p>
//       </div>
//     </div>
//   );
// }


import React from "react";

export default function ThermalCFD() {
  const painPoints = [
    "You create a natural convection case… and the air doesn't move.",
    "You couple a solid and fluid region… and the interface diverges instantly.",
    "You fight with thermophysicalProperties for hours just to define a material.",
    "You add a heat source… and the solver explodes.",
    "You stare at fvOptions wondering why it's not doing anything.",
  ];

  return (
    <section className="w-full bg-[#f5f7f8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-tight sm:leading-[1.2] lg:leading-[1.1] font-extrabold tracking-tight text-slate-900">
          Thermal CFD Shouldn't Feel Like Debugging Hell
        </h2>

        {/* Subtext */}
        <p className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 text-base sm:text-lg md:text-xl lg:text-[22px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[36px] text-slate-600 max-w-5xl">
          Let's be honest. If you've tried setting up heat transfer in OpenFOAM,
          you've probably faced this:
        </p>

        {/* Pain Points */}
        <div className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8">
          {painPoints.map((item, index) => (
            <PainCard key={index} text={item} />
          ))}
        </div>

        {/* Green Section */}
        <div className="mt-12 sm:mt-14 md:mt-16 lg:mt-20 rounded-2xl sm:rounded-3xl border-2 border-[#00b67a] bg-[#d9f7ee] px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8 md:py-10 lg:py-14">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-[30px] leading-snug sm:leading-[1.3] font-extrabold text-slate-900 max-w-4xl">
            You don't need another lecture explaining the Navier–Stokes equations.
          </h3>

          <p className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 text-base sm:text-lg md:text-xl lg:text-[20px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[34px] text-slate-700 max-w-5xl">
            You need: The exact dictionaries to edit. The exact parameters to change.
            The exact reason why your case fails. And how to fix it confidently.
          </p>

          <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl lg:text-[20px] text-slate-700">
            <span className="font-medium">This is not theory. This is:</span>

            {/* <span className="bg-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-lg font-mono text-sm sm:text-base md:text-[18px] shadow-sm border border-slate-200 whitespace-nowrap">
              terminal → dictionaries → run → debug → fix → visualize
            </span> */}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Pain Card ---------------- */

function PainCard({ text }) {
  return (
    <div className="border-2 border-[#f3b3b3] rounded-xl sm:rounded-2xl px-4 sm:px-5 md:px-6 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-8 bg-[#fffafa]">
      <div className="flex items-start gap-3 sm:gap-4 md:gap-5 lg:gap-6">
        <span className="text-red-600 text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0">→</span>
        <p className="text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-6 md:leading-7 lg:leading-[34px] text-slate-800">
          {text}
        </p>
      </div>
    </div>
  );
}