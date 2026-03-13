// // import { CheckCircle2 } from "lucide-react";

// // const features = [
// //   "Live & Recorded Classes",
// //   "Industry Driven Curriculum",
// //   "Hands-On Projects",
// //   "Real World Industry Tools & Software",
// //   "Placement Preparation",
// //   "1:1 Career Guidance",
// //   "Lifetime Access to Course Material",
// // ];

// // const descriptions = [
// //   "Attend live sessions or learn at your own pace with recorded access.",
// //   "Courses designed around what companies actually expect from new hires.",
// //   "Work on real projects using the same tools and workflows used in the industry.",
// //   "Get hands-on experience with the tools professionals use every day.",
// //   "Resume building, mock interviews and interview guidance to help you prepare.",
// //   "A dedicated session to help you plan your career path and next steps.",
// //   "Revisit your lessons and resources anytime, even after course completion.",
// // ];

// // export default function WhyWrenchWise() {
// //   const row1 = features.slice(0, 4);
// //   const row2 = features.slice(4, 7);

// //   return (
// //     <section className="bg-slate-50 py-16 px-4">
// //       <div className="max-w-6xl mx-auto">

// //         {/* Header */}
// //         <div className="text-center mb-12">
// //           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
// //             Why Choose{" "}
// //             <span className="text-emerald-600">Wrench </span>
// //             <span className="text-cyan-600">Wise</span>
// //           </h2>
// //           {/* Underline bar */}
// //           <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
// //         </div>

// //         {/* Row 1 — 4 cards */}
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
// //           {row1.map((title, i) => (
// //             <div
// //               key={i}
// //               className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 p-5 flex items-start gap-3"
// //             >
// //               <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-100">
// //                 <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />
// //               </div>
// //               <div>
// //                 <p className="text-sm font-bold text-gray-800 leading-snug">{title}</p>
// //                 <p className="text-xs text-gray-400 mt-1 leading-relaxed">{descriptions[i]}</p>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Row 2 — 3 cards centered */}
// //         <div className="flex justify-center">
// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
// //             {row2.map((title, i) => (
// //               <div
// //                 key={i}
// //                 className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 p-5 flex items-start gap-3"
// //               >
// //                 <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-100">
// //                   <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />
// //                 </div>
// //                 <div>
// //                   <p className="text-sm font-bold text-gray-800 leading-snug">{title}</p>
// //                   <p className="text-xs text-gray-400 mt-1 leading-relaxed">{descriptions[i + 4]}</p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }
// import { CheckCircle2 } from "lucide-react";

// const features = [
//   "Live & Recorded Classes",
//   "Industry Driven Curriculum",
//   "Hands-On Projects",
//   "Real World Industry Tools & Software",
//   "Placement Preparation",
//   "1:1 Career Guidance",
//   "Lifetime Access to Course Material",
// ];

// const descriptions = [
//   "Attend live sessions or learn at your own pace with recorded access.",
//   "Courses designed around what companies actually expect from new hires.",
//   "Work on real projects using the same tools and workflows used in the industry.",
//   "Get hands-on experience with the tools professionals use every day.",
//   "Resume building, mock interviews and interview guidance to help you prepare.",
//   "A dedicated session to help you plan your career path and next steps.",
//   "Revisit your lessons and resources anytime, even after course completion.",
// ];

// export default function WhyWrenchWise() {
//   return (
//     <section
//       className="relative py-16 px-4 bg-cover bg-center"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop')",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />

//       <div className="max-w-6xl mx-auto relative z-10">

//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
//             Why Choose{" "}
//             <span className="text-emerald-600">Wrench </span>
//             <span className="text-cyan-600">Wise</span>
//           </h2>

//           <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
//         </div>

//         {/* Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

//           {features.map((title, i) => (
//             <div
//               key={i}
//               className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 p-6 flex flex-col h-full"
//             >
//               <div className="flex items-start gap-4">

//                 {/* Icon */}
//                 <div className="flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-md shadow-emerald-200">
//                   <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />
//                 </div>

//                 {/* Text */}
//                 <div className="flex flex-col">

//                   <p className="text-sm font-bold text-gray-800 leading-snug">
//                     {title}
//                   </p>

//                   <p className="text-xs text-gray-500 mt-1 leading-relaxed">
//                     {descriptions[i]}
//                   </p>

//                 </div>

//               </div>
//             </div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }


import { CheckCircle2 } from "lucide-react";

const features = [
  "Live & Recorded Classes",
  "Industry Driven Curriculum",
  "Hands-On Projects",
  "Real World Industry Tools & Software",
  "Placement Preparation",
  "1:1 Career Guidance",
  "Lifetime Access to Course Material",
];

const descriptions = [
  "Attend live sessions or learn at your own pace with recorded access.",
  "Courses designed around what companies actually expect from new hires.",
  "Work on real projects using the same tools and workflows used in the industry.",
  "Get hands-on experience with the tools professionals use every day.",
  "Resume building, mock interviews and interview guidance to help you prepare.",
  "A dedicated session to help you plan your career path and next steps.",
  "Revisit your lessons and resources anytime, even after course completion.",
];

export default function WhyWrenchWise() {

  const row1 = features.slice(0, 4);
  const row2 = features.slice(4);

  return (
    <section
      className="relative py-20 px-6 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Why Choose{" "}
            <span className="text-emerald-600">Wrench </span>
            <span className="text-cyan-600">Wise</span>
          </h2>

          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {row1.map((title, i) => (
            <div
              key={i}
              className="bg-white/95 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 p-7 flex gap-4 min-h-[150px]"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-md shadow-emerald-200">
                <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />
              </div>

              <div className="flex flex-col">
                <h3 className="text-sm font-bold text-gray-800 leading-snug line-clamp-2">
                  {title}
                </h3>

                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  {descriptions[i]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 Centered */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl w-full">
            {row2.map((title, i) => (
              <div
                key={i}
                className="bg-white/95 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 p-7 flex gap-4 min-h-[150px]"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-md shadow-emerald-200">
                  <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />
                </div>

                <div className="flex flex-col">
                  <h3 className="text-sm font-bold text-gray-800 leading-snug line-clamp-2">
                    {title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    {descriptions[i + 4]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}