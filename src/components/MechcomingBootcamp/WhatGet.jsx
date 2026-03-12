// // WhatGet.jsx
// import React from "react";

// export default function WhatGet() {
//   const getList = [
//     "Watch real case setup with terminal access",
//     "See actual dictionary edits line-by-line",
//     "Understand why simulations fail",
//     "Learn how to debug them confidently",
//     "Downloadable case files & configuration templates",
//   ];

//   const wontGetList = [
//     "PowerPoint slides about Navier–Stokes",
//     "Philosophical CFD theory discussions",
//     "Vendor pitches or tool promotions",
//     'Hand–wavy explanations or "trust me" moments',
//     "Passive lectures—expect live interaction",
//   ];

//   return (
//     <section className="w-full bg-white">
//       <div className="mx-auto max-w-7xl px-8 py-24">
//         {/* Title */}
//         <h2 className="text-center text-[48px] font-extrabold tracking-tight text-slate-900">
//           What You'll Get
//         </h2>

//         {/* Main Container */}
//         <div className="mt-14 rounded-3xl border-2 border-slate-300 bg-[#f9fafb] px-14 py-14">
//           {/* Intro Line */}
//           <h3 className="text-[26px] font-extrabold text-slate-900">
//             This is not a sales webinar. You will:
//           </h3>

//           {/* Two Columns */}
//           <div className="mt-12 grid gap-16 md:grid-cols-2">
//             {/* Get Column */}
//             <div>
//               <div className="flex items-center gap-3 text-[22px] font-extrabold text-[#047857]">
//                 <span>✓</span>
//                 <span>Get</span>
//               </div>

//               <ul className="mt-8 space-y-6">
//                 {getList.map((item, index) => (
//                   <li key={index} className="flex items-start gap-4">
//                     <span className="mt-[10px] h-2.5 w-2.5 rounded-full bg-[#047857]" />
//                     <span className="text-[20px] leading-[34px] text-slate-800">
//                       {item}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Won't Get Column */}
//             <div>
//               <div className="flex items-center gap-3 text-[22px] font-extrabold text-red-600">
//                 <span>✗</span>
//                 <span>Won't Get</span>
//               </div>

//               <ul className="mt-8 space-y-6">
//                 {wontGetList.map((item, index) => (
//                   <li key={index} className="flex items-start gap-4">
//                     <span className="mt-[8px] text-red-600 text-lg font-bold">
//                       ×
//                     </span>
//                     <span className="text-[20px] leading-[34px] text-slate-800">
//                       {item}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Bottom Highlight */}
//           <div className="mt-14 rounded-2xl bg-[#d1fae5] px-10 py-8">
//             <p className="text-[22px] font-extrabold text-[#065f46]">
//               By the end, you'll have a clear mental framework for building
//               stable thermal simulations.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// WhatGet.jsx
import React from "react";

export default function WhatGet() {
  const getList = [
    "Watch real case setup with terminal access",
    "See actual dictionary edits line-by-line",
    "Understand why simulations fail",
    "Learn how to debug them confidently",
    "Downloadable case files & configuration templates",
  ];

  const wontGetList = [
    "PowerPoint slides about Navier–Stokes",
    "Philosophical CFD theory discussions",
    "Vendor pitches or tool promotions",
    'Hand–wavy explanations or "trust me" moments',
    "Passive lectures—expect live interaction",
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
        {/* Title */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold tracking-tight text-slate-900">
          What You'll Get
        </h2>

        {/* Main Container */}
        <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14 rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 border-slate-300 bg-[#f9fafb] px-4 sm:px-6 md:px-10 lg:px-14 py-6 sm:py-8 md:py-10 lg:py-14">
          {/* Intro Line */}
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-extrabold text-slate-900">
            This is not a sales webinar. You will:
          </h3>

          {/* Two Columns */}
          <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 grid gap-8 sm:gap-10 md:gap-12 lg:gap-16 md:grid-cols-2">
            {/* Get Column */}
            <div>
              <div className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl md:text-2xl lg:text-[22px] font-extrabold text-[#047857]">
                <span className="text-xl sm:text-2xl md:text-3xl">✓</span>
                <span>Get</span>
              </div>

              <ul className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
                {getList.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 sm:gap-4">
                    <span className="mt-1.5 sm:mt-2 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#047857] flex-shrink-0" />
                    <span className="text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[34px] text-slate-800">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Won't Get Column */}
            <div>
              <div className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl md:text-2xl lg:text-[22px] font-extrabold text-red-600">
                <span className="text-xl sm:text-2xl md:text-3xl">✗</span>
                <span>Won't Get</span>
              </div>

              <ul className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
                {wontGetList.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 sm:gap-4">
                    <span className="mt-1 sm:mt-1.5 text-red-600 text-base sm:text-lg md:text-xl font-bold flex-shrink-0">
                      ×
                    </span>
                    <span className="text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-7 md:leading-8 lg:leading-[34px] text-slate-800">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-14 rounded-xl sm:rounded-2xl bg-[#d1fae5] px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-8">
            <p className="text-sm sm:text-base md:text-lg lg:text-[22px] font-extrabold text-[#065f46] leading-relaxed sm:leading-7 md:leading-8 lg:leading-normal">
              By the end, you'll have a clear mental framework for building
              stable thermal simulations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}