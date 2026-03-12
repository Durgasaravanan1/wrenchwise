// // Bonus.jsx
// import React from "react";

// export default function Bonus() {
//   const items = [
//     "Full battery cooling model: Raw CAD to mesh",
//     "Multi-region setup with turbulence modeling",
//     "Post-processing in ParaView",
//     "Performance optimization",
//   ];

//   return (
//     <section className="w-full bg-[#f3f4f6] py-20">
//       <div className="mx-auto max-w-6xl px-6">
//         {/* Gradient Container */}
//         <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 px-14 py-14 text-white">

//           {/* Header */}
//           <div className="flex items-start gap-4">
//             <SparkleIcon className="h-8 w-8 mt-1 opacity-90" />
//             <div>
//               <h2 className="text-[28px] font-semibold tracking-tight">
//                 Bonus: What Happens After This Webinar?
//               </h2>
//               <p className="mt-3 text-[17px] text-white/90 font-normal">
//                 At the end of the session, I'll share details about an upcoming
//                 opportunity to go deeper:
//               </p>
//             </div>
//           </div>

//           {/* Inner Card */}
//           <div className="mt-10 rounded-2xl border border-white/20 bg-white/10 px-8 py-8">
//             <h3 className="text-[20px] font-semibold">
//               2-Day Intensive Bootcamp
//             </h3>

//             <ul className="mt-6 space-y-4">
//               {items.map((item, index) => (
//                 <li key={index} className="flex items-start gap-4">
//                   <span className="text-white/80 text-lg">→</span>
//                   <span className="text-[17px] text-white/95 font-normal">
//                     {item}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Footer line */}
//           <p className="mt-8 text-[15px] italic text-white/80 font-normal">
//             But first — let's master the fundamentals properly.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- Sparkle Icon ---------------- */

// function SparkleIcon({ className = "" }) {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       fill="none"
//       className={className}
//       stroke="currentColor"
//       strokeWidth="2"
//     >
//       <path
//         d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//       <circle cx="19" cy="5" r="1.5" />
//     </svg>
//   );
// }


// Bonus.jsx
import React from "react";

export default function Bonus() {
  const items = [
    "Full battery cooling model: Raw CAD to mesh",
    "Multi-region setup with turbulence modeling",
    "Post-processing in ParaView",
    "Performance optimization",
  ];

  return (
    <section className="w-full bg-[#f3f4f6] py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Gradient Container */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 px-4 sm:px-6 md:px-10 lg:px-14 py-8 sm:py-10 md:py-12 lg:py-14 text-white">

          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <SparkleIcon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 mt-0 sm:mt-1 opacity-90 flex-shrink-0" />
            <div>
              <h2 className="text-xl sm:text-2xl md:text-[26px] lg:text-[28px] font-semibold tracking-tight leading-tight">
                Bonus: What Happens After This Webinar?
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-[17px] text-white/90 font-normal">
                At the end of the session, I'll share details about an upcoming
                opportunity to go deeper:
              </p>
            </div>
          </div>

          {/* Inner Card */}
          <div className="mt-6 sm:mt-8 md:mt-10 rounded-xl sm:rounded-2xl border border-white/20 bg-white/10 px-4 sm:px-6 md:px-8 py-5 sm:py-6 md:py-8">
            <h3 className="text-lg sm:text-xl md:text-[20px] font-semibold">
              2-Day Intensive Bootcamp
            </h3>

            <ul className="mt-4 sm:mt-5 md:mt-6 space-y-2.5 sm:space-y-3 md:space-y-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 sm:gap-3 md:gap-4">
                  <span className="text-white/80 text-base sm:text-lg flex-shrink-0">→</span>
                  <span className="text-sm sm:text-base md:text-[17px] text-white/95 font-normal leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer line */}
          <p className="mt-5 sm:mt-6 md:mt-8 text-xs sm:text-sm md:text-[15px] italic text-white/80 font-normal">
            But first — let's master the fundamentals properly.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sparkle Icon ---------------- */

function SparkleIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="5" r="1.5" />
    </svg>
  );
}