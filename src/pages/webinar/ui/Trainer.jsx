// // trainer.jsx
// import React from "react";
// import menakaImg from "../../../assets/csetrainer.jpeg";

// const trainer = {
//   name: "Menaka R",
//   role: "Industry Mentor & Corporate Technical Trainer (15+ Years)",
//   bio: "Transforming developers into industry-ready experts through hands-on Full-Stack training, clean coding practices, system design, and AI-powered engineering workflows.",
//   avatarUrl: menakaImg,
//   tags: [".NET", "Python", "React", "System Design", "Clean Code", "AI-Driven Development"],
// };

// export default function Trainer() {
//   return (
//     <section className="px-4 sm:px-6 py-14">
//       <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
//         {/* Glow blobs */}
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
//           <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
//           <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
//         </div>

//         <div className="relative mx-auto max-w-6xl">
//           {/* Heading */}
//           <div className="text-center mb-10">
//             <h2 className="text-2xl sm:text-3xl font-bold text-white">
//               Meet Your Trainer
//             </h2>
//           </div>

//           {/* Long card */}
//           <div className="mx-auto max-w-5xl rounded-3xl border border-pink-300/30 bg-pink-500/10 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
//             <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
//               {/* ✅ Avatar wrapper to avoid cutting */}
//               <div className="flex-shrink-0">
//                 <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full ring-4 ring-pink-300/30 shadow-lg overflow-hidden bg-white/10">
//                   <img
//                     src={trainer.avatarUrl}
//                     alt={trainer.name}
//                     className="h-full w-full object-cover object-top scale-[1.01]"
//                   />
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="flex-1">
//                 <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
//                   {trainer.name}
//                 </h3>

//                 <p className="mt-1 text-sm sm:text-base font-semibold text-pink-200">
//                   {trainer.role}
//                 </p>

//                 <p className="mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
//                   {trainer.bio}
//                 </p>

//                 <p className="mt-3 text-sm text-blue-100/80">
//                   Corporate Trainer for Cognizant, HCL, Wipro, HP & more • Trained 1000+ professionals
//                 </p>

//                 <div className="mt-6 flex flex-wrap gap-3">
//                   {trainer.tags.map((t, idx) => (
//                     <span
//                       key={idx}
//                       className="inline-flex items-center rounded-xl border border-pink-300/30 bg-pink-500/15 px-4 py-2 text-xs sm:text-sm font-semibold text-pink-100"
//                     >
//                       {t}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="h-2" />
//         </div>
//       </div>
//     </section>
//   );
// }
// // trainer.jsx
// import React from "react";
// import menakaImg from "../../../assets/csetrainer.jpeg";

// const trainer = {
//   name: "Menaka R",

//   // ✅ Updated stronger professional title
//   title: "Full Stack Architect • 15+ Years Experience",

//   // ✅ New credibility one-liner
//   credibility:
//     "Coach to hundreds of engineering learners • Enterprise training background • AI & Full Stack expert",

//   bio: "Transforming developers into industry-ready experts through hands-on Full-Stack training, clean coding practices, system design, and AI-powered engineering workflows.",

//   avatarUrl: menakaImg,

//   tags: [".NET", "Python", "React", "System Design", "Clean Code", "AI-Driven Development"],
// };

// export default function Trainer() {
//   return (
//     <section className="px-4 sm:px-6 py-14">
//       <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
        
//         {/* Glow blobs */}
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
//           <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
//           <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
//         </div>

//         <div className="relative mx-auto max-w-6xl">
          
//           {/* Heading */}
//           <div className="text-center mb-10">
//             <h2 className="text-2xl sm:text-3xl font-bold text-white">
//               Meet Your Trainer
//             </h2>
//           </div>

//           {/* Trainer Card */}
//           <div className="mx-auto max-w-5xl rounded-3xl border border-pink-300/30 bg-pink-500/10 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
//             <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

//               {/* Avatar */}
//               <div className="flex-shrink-0">
//                 <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full ring-4 ring-pink-300/30 shadow-lg overflow-hidden bg-white/10">
//                   <img
//                     src={trainer.avatarUrl}
//                     alt={trainer.name}
//                     className="h-full w-full object-cover object-top scale-[1.01]"
//                   />
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="flex-1">

//                 {/* Name */}
//                 <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
//                   {trainer.name}
//                 </h3>

//                 {/* ✅ Strong Title */}
//                 <p className="mt-1 text-sm sm:text-base font-semibold text-pink-200">
//                   {trainer.title}
//                 </p>

//                 {/* ✅ Credibility Sentence */}
//                 <p className="mt-2 text-sm sm:text-base text-blue-100/80 italic leading-relaxed">
//                   {trainer.credibility}
//                 </p>

//                 {/* Bio */}
//                 <p className="mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
//                   {trainer.bio}
//                 </p>

//                 {/* Extra Proof */}
//                 <p className="mt-3 text-sm text-blue-100/80">
//                   Corporate Trainer for Cognizant, HCL, Wipro, HP & more • Trained
//                   1000+ professionals
//                 </p>

//                 {/* Tags */}
//                 <div className="mt-6 flex flex-wrap gap-3">
//                   {trainer.tags.map((t, idx) => (
//                     <span
//                       key={idx}
//                       className="inline-flex items-center rounded-xl border border-pink-300/30 bg-pink-500/15 px-4 py-2 text-xs sm:text-sm font-semibold text-pink-100"
//                     >
//                       {t}
//                     </span>
//                   ))}
//                 </div>

//               </div>
//             </div>
//           </div>

//           <div className="h-2" />
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import menakaImg from "../../../assets/csetrainer.jpeg";

const trainer = {
  name: "Menaka R",

  // ✅ Updated stronger professional title
  title: "Full Stack Architect • 15+ Years Experience",

  // ✅ New credibility one-liner
  credibility:
    "Coach to hundreds of engineering learners • Enterprise training background • AI & Full Stack expert",

  bio: "Transforming developers into industry-ready experts through hands-on Full-Stack training, clean coding practices, system design, and AI-powered engineering workflows.",

  avatarUrl: menakaImg,

  tags: [".NET", "Python", "React", "System Design", "Clean Code", "AI-Driven Development"],
};

export default function Trainer() {
  return (
    <section className="px-4 sm:px-6 py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] shadow-2xl px-6 py-12 sm:px-10 sm:py-14">
        
        {/* Glow blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
          <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          
          {/* Heading */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Meet Your Trainer
            </h2>
          </div>

          {/* Trainer Card */}
          <div className="mx-auto max-w-5xl rounded-3xl border border-pink-300/30 bg-pink-500/10 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full ring-4 ring-pink-300/30 shadow-lg overflow-hidden bg-white/10">
                  <img
                    src={trainer.avatarUrl}
                    alt={trainer.name}
                    className="h-full w-full object-cover object-top scale-[1.01]"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">

                {/* Name */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {trainer.name}
                </h3>

                {/* ✅ Strong Title */}
                <p className="mt-1 text-sm sm:text-base font-semibold text-pink-200">
                  {trainer.title}
                </p>

                {/* ✅ Credibility Sentence - Split into two lines */}
                <div className="mt-3">
                  <p className="text-base sm:text-lg text-white font-medium bg-white/5 px-4 py-3 rounded-lg inline-block border border-white/10 max-w-2xl">
                    <span className="block">Coach to hundreds of engineering learners • Enterprise training background.</span>
                    <span className="block mt-1">AI & Full Stack expert</span>
                  </p>
                </div>

                {/* Bio */}
                <p className="mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
                  {trainer.bio}
                </p>

                {/* Extra Proof */}
                <p className="mt-3 text-sm text-blue-100/80">
                  Corporate Trainer for Cognizant, HCL, Wipro, HP & more • Trained
                  1000+ professionals
                </p>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {trainer.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-xl border border-pink-300/30 bg-pink-500/15 px-4 py-2 text-xs sm:text-sm font-semibold text-pink-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </div>

          <div className="h-2" />
        </div>
      </div>
    </section>
  );
}