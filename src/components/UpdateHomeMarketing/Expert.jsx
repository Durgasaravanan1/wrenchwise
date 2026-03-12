// // import { useState } from "react";
// // import Expert1 from "../../assets/Siddharthabg.png";
// // import Expert2 from "../../assets/Siddharthabg.png";

// // const experts = [
// //   {
// //     name: "Geetika Gupta",
// //     role: "SDE III",
// //     company: "Amazon",
// //     domain: "Software Development",
// //     expertIn: "System Design, Distributed Systems",
// //     experience: "10+ years",
// //     description:
// //       "Geetika has spent over a decade architecting large-scale systems at Amazon. She specializes in mentoring engineers on designing resilient, high-performance applications that scale to millions of users.",
// //     image: Expert1,
// //     linkedin: "https://linkedin.com/in/geetikagupta",
// //     twitter: "https://twitter.com/geetikagupta",
// //     instagram: "https://instagram.com/geetikagupta",
// //   },
// //   {
// //     name: "Simran Bindra",
// //     role: "Data Engineer II",
// //     company: "Google",
// //     domain: "Data Engineering",
// //     expertIn: "Big Data, ETL Pipelines",
// //     experience: "4+ years",
// //     description:
// //       "Simran builds robust data pipelines at Google. She is passionate about helping data professionals master cloud-based data architectures and efficient querying at scale.",
// //     image: Expert2,
// //     linkedin: "https://linkedin.com/in/simranbindra",
// //     twitter: "https://twitter.com/simranbindra",
// //     instagram: "https://instagram.com/simranbindra",
// //   },
// // ];

// // const LinkedInIcon = () => (
// //   <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
// //     <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
// //     <circle cx="4" cy="4" r="2"/>
// //   </svg>
// // );
// // const TwitterIcon = () => (
// //   <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
// //     <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
// //   </svg>
// // );
// // const InstagramIcon = () => (
// //   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
// //     <rect x="2" y="2" width="20" height="20" rx="5"/>
// //     <circle cx="12" cy="12" r="4"/>
// //     <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
// //   </svg>
// // );

// // function ExpertCard({ expert }) {
// //   const [hovered, setHovered] = useState(false);

// //   return (
// //     <div
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //       className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col transition-all duration-400"
// //       style={{
// //         width: "300px",
// //         boxShadow: hovered
// //           ? "0 20px 48px rgba(5,150,105,0.16), 0 0 0 1px rgba(5,150,105,0.10)"
// //           : "0 4px 24px rgba(0,0,0,0.07)",
// //         transform: hovered ? "translateY(-6px)" : "translateY(0)",
// //       }}
// //     >
// //       {/* Top gradient bar */}
// //       <div
// //         className="h-1.5 w-full flex-shrink-0"
// //         style={{ background: "linear-gradient(90deg, #059669, #0d9488, #06b6d4)" }}
// //       />

// //       {/* Profile photo — rounded circle, centered, on a soft emerald bg strip */}
// //       <div
// //         className="flex justify-center pt-8 pb-0"
// //         style={{ background: "linear-gradient(160deg, #ecfdf5 0%, #f0fdfa 100%)" }}
// //       >
// //         <div className="relative">
// //           {/* Exp badge */}
// //           <span
// //             className="absolute -top-2 -right-2 z-10 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-md"
// //             style={{ background: "linear-gradient(135deg, #059669, #0d9488)" }}
// //           >
// //             {expert.experience} exp
// //           </span>
// //           {/* Rounded profile image */}
// //           <div
// //             className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl"
// //             style={{ boxShadow: "0 4px 24px rgba(5,150,105,0.20)" }}
// //           >
// //             <img
// //               src={expert.image}
// //               alt={expert.name}
// //               className="w-full h-full object-cover object-top"
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Soft bg continues under photo */}
// //       <div
// //         className="h-6"
// //         style={{ background: "linear-gradient(to bottom, #f0fdfa, white)" }}
// //       />

// //       {/* Content */}
// //       <div className="px-6 pb-6 flex flex-col flex-1">

// //         {/* Name + Role */}
// //         <div className="text-center mb-4">
// //           <h3 className="text-base font-extrabold text-gray-900">{expert.name}</h3>
// //           <p className="text-sm font-semibold text-emerald-600 mt-0.5">
// //             {expert.role} · <span className="text-gray-400 font-medium">{expert.company}</span>
// //           </p>
// //         </div>

// //         {/* Domain tags */}
// //         <div className="flex flex-wrap justify-center gap-1.5 mb-4">
// //           <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
// //             {expert.domain}
// //           </span>
// //           <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-100">
// //             {expert.expertIn}
// //           </span>
// //         </div>

// //         {/* Divider */}
// //         <div className="h-px w-full bg-gray-100 mb-4" />

// //         {/* Description */}
// //         <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-5">
// //           {expert.description}
// //         </p>

// //         {/* Socials */}
// //         <div className="flex items-center justify-between">
// //           <div className="flex gap-2">
// //             {[
// //               { href: expert.linkedin,  Icon: LinkedInIcon  },
// //               { href: expert.twitter,   Icon: TwitterIcon   },
// //               { href: expert.instagram, Icon: InstagramIcon },
// //             ].map(({ href, Icon }, j) => (
// //               <a
// //                 key={j}
// //                 href={href}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 bg-gray-50 border border-gray-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-200"
// //               >
// //                 <Icon />
// //               </a>
// //             ))}
// //           </div>
// //           <span className="text-xs text-gray-300 font-medium">@ {expert.company}</span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default function Experts() {
// //   return (
// //     <section className="bg-slate-50 py-16 px-4 relative overflow-hidden">
// //       {/* Bg blobs */}
// //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //         <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-[0.06]"
// //           style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }} />
// //         <div className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-[0.05]"
// //           style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }} />
// //       </div>

// //       <div className="max-w-4xl mx-auto relative z-10">

// //         {/* Header */}
// //         <div className="text-center mb-12">
// //           <div className="flex items-center justify-center gap-3 mb-2">
// //             <span className="h-px w-8 bg-gray-300" />
// //             <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Instructors & Mentors</span>
// //             <span className="h-px w-8 bg-gray-300" />
// //           </div>
// //           <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-2">
// //             You'll be Guided by{" "}
// //             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
// //               Industry Experts
// //             </span>
// //           </h2>
// //           <p className="text-gray-400 text-xs max-w-sm mx-auto">
// //             Learn directly from practitioners who've shipped real products at top tech companies.
// //           </p>
// //         </div>

// //         {/* Cards */}
// //         <div className="flex flex-col sm:flex-row gap-12 justify-center items-start">
// //           {experts.map((expert, i) => (
// //             <ExpertCard key={i} expert={expert} />
// //           ))}
// //         </div>

// //         {/* Footer */}
// //         <p className="text-center text-gray-300 text-xs mt-10">
// //           and experts from{" "}
// //           <span className="text-gray-500 font-semibold">Microsoft, Arcesium,</span>{" "}
// //           and more
// //         </p>

// //       </div>
// //     </section>
// //   );
// // }
// import { useState } from "react";
// import Expert1 from "../../assets/Siddharthabg.png";
// import Expert2 from "../../assets/Siddharthabg.png";

// const experts = [
//   {
//     name: "Geetika Gupta",
//     role: "SDE III",
//     company: "Amazon",
//     domain: "Software Development",
//     expertIn: "System Design, Distributed Systems",
//     experience: "10+ years",
//     image: Expert1,
//   },
//   {
//     name: "Simran Bindra",
//     role: "Data Engineer II",
//     company: "Google",
//     domain: "Data Engineering",
//     expertIn: "Big Data, ETL Pipelines",
//     experience: "4+ years",
//     image: Expert2,
//   },
// ];

// function ExpertCard({ expert }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col transition-all duration-400"
//       style={{
//         width: "280px",
//         boxShadow: hovered
//           ? "0 20px 48px rgba(5,150,105,0.14), 0 0 0 1px rgba(5,150,105,0.08)"
//           : "0 4px 24px rgba(0,0,0,0.07)",
//         transform: hovered ? "translateY(-6px)" : "translateY(0)",
//       }}
//     >
//       {/* Top gradient bar */}
//       <div
//         className="h-1.5 w-full flex-shrink-0"
//         style={{ background: "linear-gradient(90deg, #059669, #0d9488, #06b6d4)" }}
//       />

//       {/* Profile photo area — plain white bg */}
//       <div className="flex justify-center pt-8 pb-2 bg-white">
//         <div className="relative">
//           {/* Exp badge */}
//           <span
//             className="absolute -top-2 -right-2 z-10 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-md"
//             style={{ background: "linear-gradient(135deg, #059669, #0d9488)" }}
//           >
//             {expert.experience} exp
//           </span>
//           {/* Rounded profile image */}
//           <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
//             <img
//               src={expert.image}
//               alt={expert.name}
//               className="w-full h-full object-cover object-top"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="px-6 pt-3 pb-6 flex flex-col items-center">

//         {/* Name + Role */}
//         <h3 className="text-base font-extrabold text-gray-900 text-center">{expert.name}</h3>
//         <p className="text-sm font-semibold text-emerald-600 mt-0.5 text-center">
//           {expert.role} · <span className="text-gray-400 font-medium">{expert.company}</span>
//         </p>

//         {/* Divider */}
//         <div className="h-px w-full bg-gray-100 my-4" />

//         {/* Domain tags */}
//         <div className="flex flex-wrap justify-center gap-1.5">
//           <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
//             {expert.domain}
//           </span>
//           <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-100">
//             {expert.expertIn}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Experts() {
//   return (
//     <section className="bg-slate-50 py-16 px-4 relative overflow-hidden">
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-[0.05]"
//           style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }} />
//         <div className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-[0.04]"
//           style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }} />
//       </div>

//       <div className="max-w-4xl mx-auto relative z-10">

//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="flex items-center justify-center gap-3 mb-2">
//             <span className="h-px w-8 bg-gray-300" />
//             <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Instructors & Mentors</span>
//             <span className="h-px w-8 bg-gray-300" />
//           </div>
//           <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-2">
//             You'll be Guided by{" "}
//             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
//               Industry Experts
//             </span>
//           </h2>
//           <p className="text-gray-400 text-xs max-w-sm mx-auto">
//             Learn directly from practitioners who've shipped real products at top tech companies.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="flex flex-col sm:flex-row gap-12 justify-center items-start">
//           {experts.map((expert, i) => (
//             <ExpertCard key={i} expert={expert} />
//           ))}
//         </div>

//         {/* Footer */}
//         <p className="text-center text-gray-300 text-xs mt-10">
//           and experts from{" "}
//           <span className="text-gray-500 font-semibold">Microsoft, Arcesium,</span>{" "}
//           and more
//         </p>

//       </div>
//     </section>
//   );
// }
// import { useState } from "react";
// import Expert1 from "../../assets/expert2.png";
// import Expert2 from "../../assets/expert1.png";
// import Expert3 from "../../assets/Siddharthabg.png"; // Add third image

// const experts = [
//   {
//     name: "Menaka R",
//     role: "SDE",
//     // company: "Amazon",
//     domain: "Full Stack Development",
//     expertIn: "System Design, Distributed Systems",
//     experience: "15+ years",
//     image: Expert1,
//   },
//   {
//     name: "Suganya R",
//     role: "Data Engineer",
//     // company: "Google",
//     domain: "AIML",
//     expertIn: "Big Data, ETL Pipelines",
//     experience: "4+ years",
//     image: Expert2,
//   },
//   {
//     name: "Siddhartha",
//     role: "BU Head – Mechanical Engineering",
//     // company: "Microsoft",
//     domain: "Full Stack Development",
//     expertIn: "MERN Stack, Cloud",
//     experience: "10+ years",
//     image: Expert3,
//   },
// ];

// function ExpertCard({ expert }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col transition-all duration-400"
//       style={{
//         width: "280px",
//         boxShadow: hovered
//           ? "0 20px 48px rgba(5,150,105,0.14), 0 0 0 1px rgba(5,150,105,0.08)"
//           : "0 4px 24px rgba(0,0,0,0.07)",
//         transform: hovered ? "translateY(-6px)" : "translateY(0)",
//       }}
//     >
//       {/* Top gradient bar */}
//       <div
//         className="h-1.5 w-full flex-shrink-0"
//         style={{ background: "linear-gradient(90deg, #059669, #0d9488, #06b6d4)" }}
//       />

//       {/* Profile photo area — plain white bg */}
//       <div className="flex justify-center pt-8 pb-2 bg-white relative">
//         <div className="relative">
//           {/* Exp badge */}
//           <span
//             className="absolute -top-2 -right-2 z-10 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-md"
//             style={{ background: "linear-gradient(135deg, #059669, #0d9488)" }}
//           >
//             {expert.experience} exp
//           </span>
//           {/* Rounded profile image */}
//           <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
//             <img
//   src={expert.image}
//   alt={expert.name}
//   className="w-full h-full object-cover object-center"
// />
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="px-6 pt-3 pb-6 flex flex-col items-center">
//         {/* Name + Role */}
//         <h3 className="text-base font-extrabold text-gray-900 text-center">{expert.name}</h3>
//         <p className="text-sm font-semibold text-emerald-600 mt-0.5 text-center">
//           {expert.role}  <span className="text-gray-400 font-medium">{expert.company}</span>
//         </p>

//         {/* Divider */}
//         <div className="h-px w-full bg-gray-100 my-4" />

//         {/* Domain tags */}
//         <div className="flex flex-wrap justify-center gap-1.5">
//           <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
//             {expert.domain}
//           </span>
//           <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-100">
//             {expert.expertIn}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Experts() {
//   return (
//     <section className="bg-slate-50 py-16 px-4 relative overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-[0.05]"
//           style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }} />
//         <div className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-[0.04]"
//           style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }} />
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-[0.03]"
//           style={{ background: "radial-gradient(circle, #06b6d4, transparent 70%)" }} />
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="flex items-center justify-center gap-3 mb-2">
//             <span className="h-px w-8 bg-gray-300" />
//             <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
//               Instructors & Mentors
//             </span>
//             <span className="h-px w-8 bg-gray-300" />
//           </div>
//           <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-2">
//             You'll be Guided by{" "}
//             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
//               Industry Experts
//             </span>
//           </h2>
//           <p className="text-gray-400 text-xs max-w-sm mx-auto">
//             Learn directly from practitioners who've shipped real products at top tech companies.
//           </p>
//         </div>

//         {/* Cards - Three in a row */}
//         <div className="flex flex-col md:flex-row gap-8 justify-center items-center md:items-stretch">
//           {experts.map((expert, i) => (
//             <ExpertCard key={i} expert={expert} />
//           ))}
//         </div>

//         {/* Footer */}
//         <p className="text-center text-gray-300 text-xs mt-10">
//           and experts from{" "}
//           <span className="text-gray-500 font-semibold">Microsoft, Arcesium,</span>{" "}
//           and more
//         </p>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import Expert1 from "../../assets/expert2.png";
import Expert2 from "../../assets/expert1.png";
import Expert3 from "../../assets/Siddharthabg.png";

const experts = [
  {
    name: "Menaka R",
    role: "Full Stack Architect",
    experience: "15+ years",
    image: Expert1,
    description:
      "Build strong knowledge, practical skills, and professional confidence while learning modern web technologies through hands-on projects and real industry practices.",
  },
  {
    name: "Suganya R",
    role: "Gen AI and Agentic AI Specialist",
    experience: "10+ years",
    image: Expert2,
    description:
      "Master Artificial Intelligence and Machine Learning through real-world datasets and industry-grade tools, preparing you to become a future-ready AI professional.",
  },
  {
    name: "Siddhartha",
    role: "Technical Expert - CFD",
    experience: "4+ years",
    image: Expert3,
    description:
      "Our mechanical curriculum blends core engineering theory with hands-on CAD, structural analysis, and fluid dynamics Interactive CAD, CAE, and CFD interview prep helps you gain a strong edge in your job search..",
  },
];

function ExpertCard({ expert }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col transition-all duration-400"
      style={{
        width: "300px",
        boxShadow: hovered
          ? "0 20px 48px rgba(5,150,105,0.14), 0 0 0 1px rgba(5,150,105,0.08)"
          : "0 4px 24px rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
      }}
    >
      {/* Top gradient bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: "linear-gradient(90deg, #059669, #0d9488, #06b6d4)" }}
      />

      {/* Profile Image */}
      <div className="flex justify-center pt-8 pb-2 bg-white relative">
        <div className="relative">

          {/* Experience badge */}
          <span
            className="absolute -top-2 -right-2 z-10 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-md"
            style={{ background: "linear-gradient(135deg, #059669, #0d9488)" }}
          >
            {expert.experience} exp
          </span>

          {/* Image */}
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
            <img
              src={expert.image}
              alt={expert.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

        </div>
      </div>

      {/* Content */}
      <div className="px-6 pt-3 pb-6 flex flex-col items-center text-center">

        {/* Name */}
        <h3 className="text-base font-extrabold text-gray-900">
          {expert.name}
        </h3>

        {/* Role */}
        <p className="text-sm font-semibold text-emerald-600 mt-0.5">
          {expert.role}
        </p>

        {/* Divider */}
        <div className="h-px w-full bg-gray-100 my-4" />

        {/* Description */}
        <p className="text-xs text-gray-500 leading-relaxed">
          {expert.description}
        </p>

      </div>
    </div>
  );
}

export default function Experts() {
  return (
    <section className="bg-slate-50 py-16 px-4 relative overflow-hidden">

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-12">

          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-8 bg-gray-300" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
              Instructors & Mentors
            </span>
            <span className="h-px w-8 bg-gray-300" />
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-2">
            You'll be Guided by{" "}
            <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
              Industry Experts
            </span>
          </h2>

          <p className="text-gray-400 text-xs max-w-sm mx-auto">
            Learn directly from practitioners who've shipped real products at top tech companies.
          </p>

        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center md:items-stretch">
          {experts.map((expert, i) => (
            <ExpertCard key={i} expert={expert} />
          ))}
        </div>

        {/* Footer */}
   

      </div>
    </section>
  );
}