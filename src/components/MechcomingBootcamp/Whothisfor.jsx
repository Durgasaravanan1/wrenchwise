// // whothisfor.jsx
// import React from "react";

// export default function WhoThisFor() {
//   const cards = [
//     {
//       title: "Mechanical & Thermal Engineers",
//       text: "Working in battery cooling, HVAC, or electronics thermal management who are transitioning to OpenFOAM and want real confidence.",
//     },
//     {
//       title: "Graduate Students",
//       text: "Running CHT simulations for thesis work and tired of divergence errors. Need hands-on understanding of multi-region thermodynamics.",
//     },
//     {
//       title: "Commercial CFD Users",
//       text: "Users of ANSYS or STAR-CCM+ who want to understand how OpenFOAM handles multi-region physics behind the scenes.",
//     },
//   ];

//   return (
//     <section className="w-full bg-[#f4f6f8]">
//       <div className="mx-auto max-w-7xl px-8 py-24">
//         {/* Section Title */}
//         <h2 className="text-center text-[52px] font-extrabold tracking-tight text-slate-900">
//           Who Is This For?
//         </h2>

//         {/* Cards */}
//         <div className="mt-16 grid gap-10 md:grid-cols-3">
//           {cards.map((card, index) => (
//             <div
//               key={index}
//               className="rounded-2xl border-2 border-slate-300 bg-white px-10 py-12"
//             >
//               <h3 className="text-[26px] font-extrabold text-slate-900">
//                 {card.title}
//               </h3>

//               <p className="mt-6 text-[20px] leading-[34px] text-slate-700">
//                 {card.text}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// whothisfor.jsx
import React from "react";

export default function WhoThisFor() {
  const cards = [
    {
      title: "Mechanical & Thermal Engineers",
      text: "Working in battery cooling, HVAC, or electronics thermal management who are transitioning to OpenFOAM and want real confidence.",
    },
    {
      title: "Graduate Students",
      text: "Running CHT simulations for thesis work and tired of divergence errors. Need hands-on understanding of multi-region thermodynamics.",
    },
    {
      title: "Commercial CFD Users",
      text: "Users of ANSYS or STAR-CCM+ who want to understand how OpenFOAM handles multi-region physics behind the scenes.",
    },
  ];

  return (
    <section className="w-full bg-[#f4f6f8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
        {/* Section Title */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900">
          Who Is This For?
        </h2>

        {/* Cards */}
        <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className="rounded-xl sm:rounded-2xl border-2 border-slate-300 bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8 md:py-10 lg:py-12 hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl sm:text-2xl md:text-2xl lg:text-[26px] font-extrabold text-slate-900 leading-tight">
                {card.title}
              </h3>

              <p className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[34px] text-slate-700">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}