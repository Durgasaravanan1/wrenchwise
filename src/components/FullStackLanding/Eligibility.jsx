// import React from "react";

// export default function Eligibility() {
//   // Color Palette
//   // Primary: #2563EB (blue-600)
//   // Secondary: #F1F5F9 (slate-100)
//   // Text: #1E293B (slate-800)

//   const eligibleGroups = [
//     {
//       icon: "🎓",
//       title: "College Students",
//       description: "All Streams (CS, IT, Non-IT)",
//       color: "from-[#2563EB] to-[#1E4B8F]"
//     },
//     {
//       icon: "📚",
//       title: "Final Year Students",
//       description: "Prepare for placements",
//       color: "from-[#2563EB] to-[#1E4B8F]"
//     },
//     {
//       icon: "🚀",
//       title: "Freshers",
//       description: "0-1 years experience",
//       color: "from-[#2563EB] to-[#1E4B8F]"
//     },
//     {
//       icon: "🔄",
//       title: "Career Switchers",
//       description: "Transition into IT",
//       color: "from-[#2563EB] to-[#1E4B8F]"
//     }
//   ];

//   return (
//     <section className="px-6 py-20 bg-white">
//       <div className="mx-auto max-w-5xl">
//         {/* Heading */}
//         <div className="text-center mb-12">
//           <div className="inline-block mb-3">
//             <span className="bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold px-4 py-1.5 rounded-full">
//               Who Can Join?
//             </span>
//           </div>
//           <h2 className="text-4xl font-bold text-[#1E293B] mb-4">
//             Eligibility <span className="text-[#2563EB]">Criteria</span>
//           </h2>
//           <div className="h-1 w-20 bg-[#2563EB] mx-auto rounded-full"></div>
//         </div>

//         {/* Eligibility Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
//           {eligibleGroups.map((item, index) => (
//             <div
//               key={index}
//               className="group relative bg-[#F8FAFC] rounded-2xl p-6 border-2 border-[#2563EB]/10 hover:border-[#2563EB] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
//             >
//               {/* Icon with gradient background */}
//               <div className="relative mb-4">
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#1E4B8F] rounded-xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
//                 <div className="relative w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#1E4B8F] rounded-xl flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
//                   {item.icon}
//                 </div>
//               </div>

//               {/* Content */}
//               <h3 className="text-lg font-bold text-[#1E293B] mb-2 group-hover:text-[#2563EB] transition-colors">
//                 {item.title}
//               </h3>
//               <p className="text-sm text-[#1E293B]/70">
//                 {item.description}
//               </p>

//               {/* Decorative line */}
//               <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
//             </div>
//           ))}
//         </div>

//         {/* Important Note Card */}
//         <div className="relative bg-gradient-to-r from-[#F1F5F9] to-white rounded-2xl p-8 border border-[#2563EB]/20 shadow-lg">
//           <div className="absolute -top-3 -right-3">
//             <div className="relative">
//               <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-md opacity-50"></div>
//               <div className="relative bg-[#2563EB] text-white text-xs font-bold px-4 py-2 rounded-full">
//                 ⭐ IMPORTANT
//               </div>
//             </div>
//           </div>
          
//           <div className="flex items-start gap-4">
//             <div className="flex-shrink-0">
//               <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center">
//                 <span className="text-[#2563EB] text-2xl">📢</span>
//               </div>
//             </div>
//             <div>
//               <h4 className="text-lg font-bold text-[#1E293B] mb-2">No Prior Advanced Coding Experience Required</h4>
//               <p className="text-[#1E293B]/70">
//                 We start from fundamentals and gradually move to advanced concepts. 
//                 Perfect for beginners who want to build a strong foundation in full stack development.
//               </p>
//             </div>
//           </div>

//           {/* Decorative elements */}
//           <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#2563EB]/5 rounded-full blur-2xl"></div>
//           <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563EB]/5 rounded-full blur-xl"></div>
//         </div>

//         {/* CTA Section */}
//         {/* <div className="text-center mt-10">
//           <p className="text-lg text-[#1E293B]/80 mb-4">
//             Ready to start your Full Stack journey?
//           </p>
//           <a
//             href="#apply"
//             className="group relative inline-flex items-center gap-3 bg-[#2563EB] px-8 py-4 rounded-lg text-white font-semibold overflow-hidden shadow-lg hover:shadow-xl transition-all"
//           >
//             <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
//             <span className="relative">Check Your Eligibility</span>
//             <span className="relative group-hover:translate-x-1 transition-transform">→</span>
//           </a>
//           <p className="text-sm text-[#1E293B]/60 mt-3">
//             Limited seats available • Early bird discount
//           </p>
//         </div> */}
//       </div>
//     </section>
//   );
// }


import React from "react";

export default function Eligibility() {
  // Color Palette
  // Primary: #2563EB
  // Secondary: #F1F5F9
  // Text: #1E293B

  const eligibleGroups = [
    {
      icon: "🎓",
      title: "College Students",
      description:
        "Build a strong foundation in Full Stack Development before graduation.",
      color: "from-[#2563EB] to-[#1E4B8F]",
    },
    {
      icon: "👩‍💻",
      title: "Freshers",
      description:
        "Gain practical skills and real project experience to stand out in the job market.",
      color: "from-[#2563EB] to-[#1E4B8F]",
    },
    {
      icon: "🔄",
      title: "Career Switchers",
      description:
        "Transition into the tech industry with a structured and guided learning program.",
      color: "from-[#2563EB] to-[#1E4B8F]",
    },
    {
      icon: "🚀",
      title: "Aspiring Developers",
      description:
        "Anyone passionate about learning coding and building real-world applications.",
      color: "from-[#2563EB] to-[#1E4B8F]",
    },
  ];

  return (
    <section className="px-6 py-20 bg-white">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-block mb-3">
            <span className="bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold px-4 py-1.5 rounded-full">
              Who Can Apply?
            </span>
          </div>

          <h2 className="text-4xl font-bold text-[#1E293B] mb-4">
            Program <span className="text-[#2563EB]">Eligibility</span>
          </h2>

          <p className="text-[#1E293B]/70 max-w-2xl mx-auto">
            Our Full Stack Developer program is designed for learners from
            different backgrounds who want to build strong development skills
            and start a successful career in tech.
          </p>

          <div className="h-1 w-20 bg-[#2563EB] mx-auto rounded-full mt-4"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {eligibleGroups.map((item, index) => (
            <div
              key={index}
              className="group relative bg-[#F8FAFC] rounded-2xl p-6 border border-[#2563EB]/10 hover:border-[#2563EB] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#1E4B8F] rounded-xl blur-xl opacity-20 group-hover:opacity-30 transition"></div>

                <div className="relative w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#1E4B8F] rounded-xl flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition-all duration-300">
                  {item.icon}
                </div>
              </div>

              {/* Text */}
              <h3 className="text-lg font-bold text-[#1E293B] mb-2 group-hover:text-[#2563EB] transition">
                {item.title}
              </h3>

              <p className="text-sm text-[#1E293B]/70 leading-relaxed">
                {item.description}
              </p>

              {/* Bottom line animation */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="relative bg-gradient-to-r from-[#F1F5F9] to-white rounded-2xl p-8 border border-[#2563EB]/20 shadow-lg">

          <div className="absolute -top-3 -right-3">
            <div className="relative">
              <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-md opacity-40"></div>
              <div className="relative bg-[#2563EB] text-white text-xs font-bold px-4 py-2 rounded-full">
                ⭐ IMPORTANT
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center">
                <span className="text-[#2563EB] text-2xl">📢</span>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1E293B] mb-2">
                No Prior Coding Experience Required
              </h4>

              <p className="text-[#1E293B]/70 leading-relaxed">
                This program starts from the basics and gradually moves to
                advanced Full Stack development concepts including MERN,
                AI integrations, and Cloud deployment. Perfect for beginners
                who want to build strong real-world development skills.
              </p>
            </div>
          </div>

          {/* Decorative blobs */}
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#2563EB]/5 rounded-full blur-2xl"></div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563EB]/5 rounded-full blur-xl"></div>
        </div>
      </div>
    </section>
  );
}