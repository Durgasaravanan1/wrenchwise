// // import { useState } from "react";
// // import { ArrowRight, CheckCircle2, Code2, Brain, Wrench } from "lucide-react";

// // // Same emerald/cyan palette as HeroSection
// // const EMERALD = "#059669"; // emerald-600
// // const CYAN = "#0891b2";    // cyan-600

// // const programs = [
// //   {
// //     id: "fullstack",
// //     tab: "Full Stack 4.0",
// //     icon: <Code2 size={36} strokeWidth={1.5} />,
// //     badge: "Most Popular",
// //     badgeColor: { bg: "#d1fae5", text: "#065f46" },
// //     title: "Full Stack 4.0",
// //     subtitle: "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
// //     accentColor: EMERALD,
// //     gradientFrom: "#059669",
// //     gradientTo: "#0891b2",
// //     features: [
// //       "4 Phases of Mastery",
// //       "120 Days Program",
// //       "AI Integration",
// //       "Real Deployment",
// //     ],
// //     tags: ["Online Program", "Certification Provided"],
// //     comingSoon: false,
// //   },
// //   {
// //     id: "aiml",
// //     tab: "AI / ML",
// //     icon: <Brain size={36} strokeWidth={1.5} />,
// //     badge: "High Demand",
// //     badgeColor: { bg: "#cffafe", text: "#164e63" },
// //     title: "AI / ML 7.0",
// //     subtitle: "Build Production-Grade AI Systems from Data to Autonomous Agents.",
// //     accentColor: CYAN,
// //     gradientFrom: "#0891b2",
// //     gradientTo: "#059669",
// //     features: [
// //       "7 Progressive Phases",
// //       "5 Industry AI Paths",
// //       "ML + DL + Generative AI + Agentic Systems",
// //       "15+ Mini Projects & 5+ Capstones",
// //       "Fully Deployed Industry AI Operating Platform",
// //     ],
// //     tags: ["Online Program", "Certification Provided"],
// //     comingSoon: false,
// //   },
// //   {
// //     id: "mechanical",
// //     tab: "Mechanical",
// //     icon: <Wrench size={36} strokeWidth={1.5} />,
// //     badge: "Coming Soon",
// //     badgeColor: { bg: "#fef9c3", text: "#92400e" },
// //     title: "Mechanical Engineering",
// //     subtitle: "Industry-aligned programs for Mechanical Engineers — designed for the future of manufacturing.",
// //     accentColor: EMERALD,
// //     gradientFrom: "#059669",
// //     gradientTo: "#0891b2",
// //     features: [
// //       "CAD / CAM Mastery",
// //       "Industry 4.0 Modules",
// //       "Real Manufacturing Projects",
// //       "Placement Support",
// //     ],
// //     tags: ["On-Campus", "Certification Provided"],
// //     comingSoon: true,
// //   },
// // ];

// // export default function ExploreOurPrograms() {
// //   const [active, setActive] = useState("fullstack");
// //   const [showSoon, setShowSoon] = useState(false);
// //   const current = programs.find((p) => p.id === active);

// //   return (
// //     <section className="bg-white py-16 px-4 relative overflow-hidden">
// //       {/* Subtle bg — matches HeroSection blobs */}
// //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //         <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-50 rounded-full filter blur-3xl opacity-60" />
// //         <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-50 rounded-full filter blur-3xl opacity-60" />
// //         <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-50 rounded-full filter blur-3xl opacity-40" />
// //       </div>

// //       <div className="max-w-5xl mx-auto relative z-10">

// //         {/* Section header */}
// //         <div className="text-center mb-10">
// //           <div className="flex items-center justify-center gap-3 mb-3">
// //             <span className="h-px w-10 bg-gray-200" />
// //             <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
// //               Explore Our Programs
// //             </span>
// //             <span className="h-px w-10 bg-gray-200" />
// //           </div>
// //           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
// //             Discover Programs That Prepare You{" "}
// //             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
// //               for Real Careers
// //             </span>
// //           </h2>
// //         </div>

// //         {/* Tab Selector — full width, green theme */}
// //         <div className="flex justify-center mb-10">
// //           <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 shadow-lg shadow-emerald-200 w-full max-w-2xl">
// //             {programs.map((p) => (
// //               <button
// //                 key={p.id}
// //                 onClick={() => {
// //                   if (p.comingSoon) {
// //                     setShowSoon(true);
// //                     setTimeout(() => setShowSoon(false), 2000);
// //                   } else {
// //                     setActive(p.id);
// //                     setShowSoon(false);
// //                   }
// //                 }}
// //                 className={`relative flex-1 py-3 rounded-full text-sm font-semibold transition-all duration-300
// //                   ${active === p.id
// //                     ? "bg-white text-emerald-700 shadow-md"
// //                     : p.comingSoon
// //                       ? "text-emerald-200 hover:text-white"
// //                       : "text-emerald-100 hover:text-white"
// //                   }`}
// //               >
// //                 {p.tab}
// //                 {/* Coming Soon popup tooltip on click */}
// //                 {p.comingSoon && showSoon && (
// //                   <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg z-20 animate-bounce bg-amber-400 text-gray-900">
// //                     🔧 Coming Soon!
// //                     <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-amber-400" />
// //                   </span>
// //                 )}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Single Centered Card — narrow+tall for FSD/AIML, normal for Mechanical */}
// //         <div className="flex justify-center">
// //           <div
// //             key={current.id}
// //             className={`w-full rounded-3xl bg-white overflow-hidden border border-gray-100 shadow-2xl ${
// //               current.comingSoon ? "max-w-2xl" : "max-w-md"
// //             }`}
// //             style={{ boxShadow: "0 8px 40px 0 rgba(5,150,105,0.12)" }}
// //           >
// //             {/* Gradient top bar — emerald to cyan, same as form header */}
// //             <div
// //               className="h-1.5 w-full"
// //               style={{ background: `linear-gradient(90deg, ${current.gradientFrom}, ${current.gradientTo})` }}
// //             />

// //             <div className="p-10">

// //               {/* Tags + badge row */}
// //               <div className="flex items-center gap-2 mb-6 flex-wrap">
// //                 {current.tags.map((tag) => (
// //                   <span
// //                     key={tag}
// //                     className="text-xs font-semibold px-3 py-1 rounded-full border flex items-center gap-1 text-emerald-700 border-emerald-200 bg-emerald-50"
// //                   >
// //                     {tag === "Certification Provided" ? <>✦ {tag}</> : tag}
// //                   </span>
// //                 ))}
// //                 {current.comingSoon ? (
// //                   <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 bg-amber-100 text-amber-800">
// //                     🔧 {current.badge}
// //                   </span>
// //                 ) : (
// //                   <span
// //                     className="ml-auto text-xs font-bold px-3 py-1 rounded-full"
// //                     style={{ backgroundColor: current.badgeColor.bg, color: current.badgeColor.text }}
// //                   >
// //                     {current.badge}
// //                   </span>
// //                 )}
// //               </div>

// //               {/* Icon + Title */}
// //               <div className="flex items-start gap-5 mb-7">
// //                 <div
// //                   className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 bg-emerald-50 text-emerald-600"
// //                   style={{ color: current.accentColor }}
// //                 >
// //                   {current.icon}
// //                 </div>
// //                 <div>
// //                   <h3 className="text-2xl font-extrabold text-gray-900 mb-1">{current.title}</h3>
// //                   <p className="text-gray-500 text-sm leading-relaxed">{current.subtitle}</p>
// //                 </div>
// //               </div>

// //               {/* Features */}
// //               <ul className="space-y-3.5 mb-8">
// //                 {current.features.map((f) => (
// //                   <li key={f} className="flex items-start gap-2.5">
// //                     <CheckCircle2
// //                       size={17}
// //                       strokeWidth={2}
// //                       className="flex-shrink-0 mt-0.5 text-emerald-500"
// //                     />
// //                     <span className="text-sm text-gray-700 font-medium">{f}</span>
// //                   </li>
// //                 ))}
// //               </ul>

// //               {/* CTA */}
// //               {current.comingSoon ? (
// //                 <div className="w-full py-3.5 rounded-xl text-sm font-bold text-center border-2 border-dashed border-emerald-300 text-emerald-600 bg-emerald-50/50">
// //                   🔧 Coming Soon — We're Working On It!
// //                 </div>
// //               ) : (
// //                 <button className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-200 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:shadow-xl">
// //                   Learn More
// //                   <ArrowRight size={16} strokeWidth={2.5} />
// //                 </button>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Bottom nav dots */}
// //         <div className="flex justify-center gap-2 mt-6">
// //           {programs.map((p) => (
// //             <button
// //               key={p.id}
// //               onClick={() => !p.comingSoon && setActive(p.id)}
// //               className="rounded-full transition-all duration-300"
// //               style={{
// //                 width: active === p.id ? "24px" : "10px",
// //                 height: "10px",
// //                 backgroundColor: active === p.id ? EMERALD : "#d1d5db",
// //               }}
// //             />
// //           ))}
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }



// import { useState } from "react";
// import { ArrowRight, CheckCircle2, Code2, Brain, Wrench, Download } from "lucide-react";

// // Same emerald/cyan palette as HeroSection
// const EMERALD = "#059669"; // emerald-600
// const CYAN = "#0891b2";    // cyan-600

// const programs = [
//   {
//     id: "fullstack",
//     tab: "Full Stack 4.0",
//     icon: <Code2 size={36} strokeWidth={1.5} />,
//     title: "Full Stack 4.0",
//     subtitle: "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
//     accentColor: EMERALD,
//     gradientFrom: "#059669",
//     gradientTo: "#0891b2",
//     features: [
//       "4 Phases of Mastery",
//       "120 Days Program",
//       "AI Integration",
//       "Real Deployment",
//     ],
//     comingSoon: false,
//     image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1031&q=80",
//   },
//   {
//     id: "aiml",
//     tab: "AI / ML",
//     icon: <Brain size={36} strokeWidth={1.5} />,
//     title: "AI / ML 7.0",
//     subtitle: "Build Production-Grade AI Systems from Data to Autonomous Agents.",
//     accentColor: CYAN,
//     gradientFrom: "#0891b2",
//     gradientTo: "#059669",
//     features: [
//       "7 Progressive Phases",
//       "5 Industry AI Paths",
//       "ML + DL + Generative AI + Agentic Systems",
//       "15+ Mini Projects & 5+ Capstones",
//       "Fully Deployed Industry AI Operating Platform",
//     ],
//     comingSoon: false,
//     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1032&q=80",
//   },
//   {
//     id: "mechanical",
//     tab: "Mechanical",
//     icon: <Wrench size={36} strokeWidth={1.5} />,
//     title: "Mechanical Engineering",
//     subtitle: "Industry-aligned programs for Mechanical Engineers — designed for the future of manufacturing.",
//     accentColor: EMERALD,
//     gradientFrom: "#059669",
//     gradientTo: "#0891b2",
//     features: [
//       "CAD / CAM Mastery",
//       "Industry 4.0 Modules",
//       "Real Manufacturing Projects",
//       "Placement Support",
//     ],
//     comingSoon: true,
//     image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
//   },
// ];

// export default function ExploreOurPrograms() {
//   const [active, setActive] = useState("fullstack");
//   const [showSoon, setShowSoon] = useState(false);
//   const current = programs.find((p) => p.id === active);

//   const handleLearnMore = (id) => {
//     if (id === "fullstack") {
//       window.location.href = "/programs/full-stack";
//     } else if (id === "aiml") {
//       window.location.href = "/course/aiml";
//     }
//   };

//   const handleDownloadCurriculum = (id) => {
//     // Smooth scroll to top
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth"
//     });
    
//     // Update URL hash without page reload
//     if (id === "fullstack") {
//       window.history.pushState(null, "", "#fsd");
//     } else if (id === "aiml") {
//       window.history.pushState(null, "", "#aiml");
//     }
//   };

//   return (
//     <section className="bg-white py-16 px-4 relative overflow-hidden">
//       {/* Subtle bg — matches HeroSection blobs */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-50 rounded-full filter blur-3xl opacity-60" />
//         <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-50 rounded-full filter blur-3xl opacity-60" />
//         <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-50 rounded-full filter blur-3xl opacity-40" />
//       </div>

//       <div className="max-w-5xl mx-auto relative z-10">
//         {/* Section header */}
//         <div className="text-center mb-10">
//           <div className="flex items-center justify-center gap-3 mb-3">
//             <span className="h-px w-10 bg-gray-200" />
//             <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
//               Explore Our Programs
//             </span>
//             <span className="h-px w-10 bg-gray-200" />
//           </div>
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
//             Discover Programs That Prepare You{" "}
//             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
//               for Real Careers
//             </span>
//           </h2>
//         </div>

//         {/* Tab Selector — full width, green theme */}
//         <div className="flex justify-center mb-10">
//           <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 shadow-lg shadow-emerald-200 w-full max-w-2xl">
//             {programs.map((p) => (
//               <button
//                 key={p.id}
//                 onClick={() => {
//                   if (p.comingSoon) {
//                     setShowSoon(true);
//                     setTimeout(() => setShowSoon(false), 2000);
//                   } else {
//                     setActive(p.id);
//                     setShowSoon(false);
//                   }
//                 }}
//                 className={`relative flex-1 py-3 rounded-full text-sm font-semibold transition-all duration-300
//                   ${active === p.id
//                     ? "bg-white text-emerald-700 shadow-md"
//                     : p.comingSoon
//                       ? "text-emerald-200 hover:text-white"
//                       : "text-emerald-100 hover:text-white"
//                   }`}
//               >
//                 {p.tab}
//                 {/* Coming Soon popup tooltip on click */}
//                 {p.comingSoon && showSoon && (
//                   <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg z-20 animate-bounce bg-amber-400 text-gray-900">
//                      Coming Soon!
//                     <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-amber-400" />
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Single Centered Card — clean design */}
//         <div className="flex justify-center">
//           <div
//             key={current.id}
//             className="w-full max-w-md rounded-2xl bg-white overflow-hidden border border-gray-100 shadow-xl"
//             style={{ boxShadow: "0 8px 30px 0 rgba(0,0,0,0.05)" }}
//           >
//             {/* Image at the top of the card */}
//             <div className="w-full h-48 overflow-hidden">
//               <img 
//                 src={current.image} 
//                 alt={current.title}
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             {/* Card Content */}
//             <div className="p-6">
//               {/* Icon + Title */}
//               <div className="flex items-start gap-4 mb-4">
//                 <div
//                   className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-emerald-50"
//                   style={{ color: current.accentColor }}
//                 >
//                   {current.icon}
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-1">{current.title}</h3>
//                   <p className="text-gray-500 text-xs leading-relaxed">{current.subtitle}</p>
//                 </div>
//               </div>

//               {/* Features */}
//               <ul className="space-y-2 mb-6">
//                 {current.features.map((f) => (
//                   <li key={f} className="flex items-start gap-2">
//                     <CheckCircle2
//                       size={16}
//                       strokeWidth={2}
//                       className="flex-shrink-0 mt-0.5 text-emerald-500"
//                     />
//                     <span className="text-xs text-gray-600">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               {/* CTA Buttons */}
//               {current.comingSoon ? (
//                 <div className="w-full py-3 rounded-xl text-sm font-medium text-center border border-dashed border-gray-300 text-gray-500 bg-gray-50">
//                   🔧 Coming Soon
//                 </div>
//               ) : (
//                 <div className="flex gap-2">
//                   <button 
//                     onClick={() => handleLearnMore(current.id)}
//                     className="flex-1 py-2.5 rounded-lg text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-300 hover:opacity-90 bg-gradient-to-r from-emerald-600 to-cyan-600"
//                   >
//                     Learn More
//                     <ArrowRight size={14} strokeWidth={2.5} />
//                   </button>
//                   <button 
//                     onClick={() => handleDownloadCurriculum(current.id)}
//                     className="flex-1 py-2.5 rounded-lg text-emerald-700 font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-300 border border-emerald-200 bg-white hover:bg-emerald-50"
//                   >
//                     <Download size={14} strokeWidth={2.5} />
//                     Curriculum
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Bottom nav dots */}
//         <div className="flex justify-center gap-2 mt-6">
//           {programs.map((p) => (
//             <button
//               key={p.id}
//               onClick={() => !p.comingSoon && setActive(p.id)}
//               className="rounded-full transition-all duration-300"
//               style={{
//                 width: active === p.id ? "24px" : "8px",
//                 height: "8px",
//                 backgroundColor: active === p.id ? EMERALD : "#d1d5db",
//               }}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// import { useState } from "react";
// import { ArrowRight, CheckCircle2, Code2, Brain, Wrench, Download } from "lucide-react";

// const EMERALD = "#059669";
// const CYAN = "#0891b2";

// const programs = [
//   {
//     id: "fullstack",
//     tab: "Full Stack 4.0",
//     icon: <Code2 size={36} strokeWidth={1.5} />,
//     title: "Full Stack 4.0",
//     subtitle:
//       "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
//     accentColor: EMERALD,
//     gradientFrom: "#059669",
//     gradientTo: "#0891b2",
//     features: [
//       "4 Phases of Mastery",
//       "120 Days Program",
//       "AI Integration",
//       "Real Deployment",
//     ],
//     comingSoon: false,
//     image:
//       "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
//   },
//   {
//     id: "aiml",
//     tab: "AI / ML",
//     icon: <Brain size={36} strokeWidth={1.5} />,
//     title: "AI / ML 7.0",
//     subtitle:
//       "Build Production-Grade AI Systems from Data to Autonomous Agents.",
//     accentColor: CYAN,
//     gradientFrom: "#0891b2",
//     gradientTo: "#059669",
//     features: [
//       "7 Progressive Phases",
//       "5 Industry AI Paths",
//       "ML + DL + Generative AI",
//       "15+ Mini Projects",
//       "Industry AI Platform",
//     ],
//     comingSoon: false,
//     image:
//       "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//   },
//   {
//     id: "mechanical",
//     tab: "Mechanical",
//     icon: <Wrench size={36} strokeWidth={1.5} />,
//     title: "Mechanical Engineering",
//     subtitle:
//       "Industry-aligned programs for Mechanical Engineers.",
//     accentColor: EMERALD,
//     gradientFrom: "#059669",
//     gradientTo: "#0891b2",
//     features: [
//       "CAD / CAM Mastery",
//       "Industry 4.0 Modules",
//       "Manufacturing Projects",
//       "Placement Support",
//     ],
//     comingSoon: true,
//     image:
//       "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
//   },
// ];

// export default function ExploreOurPrograms() {
//   const [active, setActive] = useState("fullstack");
//   const [showSoon, setShowSoon] = useState(false);

//   const current = programs.find((p) => p.id === active);

//   /* Learn more navigation */
//   const handleLearnMore = (id) => {
//     if (id === "fullstack") {
//       window.location.href = "/programs/full-stack";
//     } else if (id === "aiml") {
//       window.location.href = "/course/aiml";
//     }
//   };

//   /* Download curriculum → redirect to hero form */
//   const handleDownloadCurriculum = (id) => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });

//     /* mark download intent */
//     sessionStorage.setItem("downloadCurriculum", "true");

//     if (id === "fullstack") {
//       sessionStorage.setItem("curriculumFile", "/pdf/thermal-bootcamp.pdf");
//       window.history.pushState(null, "", "#fsd");
//     }

//     if (id === "aiml") {
//       sessionStorage.setItem("curriculumFile", "/pdf/aiml.pdf");
//       window.history.pushState(null, "", "#aiml");
//     }
//   };

//   return (
//     <section className="bg-white py-16 px-4 relative overflow-hidden">
      
//       {/* Background blobs */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60" />
//         <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-50 rounded-full blur-3xl opacity-60" />
//         <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-50 rounded-full blur-3xl opacity-40" />
//       </div>

//       <div className="max-w-5xl mx-auto relative z-10">

//         {/* Header */}
//         <div className="text-center mb-10">
//           <div className="flex items-center justify-center gap-3 mb-3">
//             <span className="h-px w-10 bg-gray-200" />
//             <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
//               Explore Our Programs
//             </span>
//             <span className="h-px w-10 bg-gray-200" />
//           </div>

//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
//             Discover Programs That Prepare You{" "}
//             <span className="text-emerald-600 underline decoration-emerald-400">
//               for Real Careers
//             </span>
//           </h2>
//         </div>

//         {/* Tabs */}
//         <div className="flex justify-center mb-10">
//           <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 shadow-lg shadow-emerald-200 w-full max-w-2xl">

//             {programs.map((p) => (
//               <button
//                 key={p.id}
//                 onClick={() => {
//                   if (p.comingSoon) {
//                     setShowSoon(true);
//                     setTimeout(() => setShowSoon(false), 2000);
//                   } else {
//                     setActive(p.id);
//                   }
//                 }}
//                 className={`relative flex-1 py-3 rounded-full text-sm font-semibold transition-all duration-300
//                   ${
//                     active === p.id
//                       ? "bg-white text-emerald-700 shadow-md"
//                       : "text-emerald-100"
//                   }`}
//               >
//                 {p.tab}

//                 {p.comingSoon && showSoon && (
//                   <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-lg bg-amber-400 text-gray-900 animate-bounce">
//                     Coming Soon!
//                   </span>
//                 )}
//               </button>
//             ))}

//           </div>
//         </div>

//         {/* Program Card */}
//         <div className="flex justify-center">

//           <div className="w-full max-w-md rounded-2xl bg-white overflow-hidden border border-gray-100 shadow-xl">

//             {/* Image */}
//             <div className="w-full h-48 overflow-hidden">
//               <img
//                 src={current.image}
//                 alt={current.title}
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             <div className="p-6">

//               {/* Title */}
//               <div className="flex items-start gap-4 mb-4">
//                 <div
//                   className="w-14 h-14 rounded-xl flex items-center justify-center bg-emerald-50"
//                   style={{ color: current.accentColor }}
//                 >
//                   {current.icon}
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900">
//                     {current.title}
//                   </h3>
//                   <p className="text-gray-500 text-xs">
//                     {current.subtitle}
//                   </p>
//                 </div>
//               </div>

//               {/* Features */}
//               <ul className="space-y-2 mb-6">
//                 {current.features.map((f) => (
//                   <li key={f} className="flex items-start gap-2">
//                     <CheckCircle2
//                       size={16}
//                       className="text-emerald-500 mt-0.5"
//                     />
//                     <span className="text-xs text-gray-600">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               {/* Buttons */}
//               {current.comingSoon ? (
//                 <div className="w-full py-3 rounded-xl text-sm text-center border border-dashed border-gray-300 text-gray-500 bg-gray-50">
//                   Coming Soon
//                 </div>
//               ) : (
//                 <div className="flex gap-2">

//                   <button
//                     onClick={() => handleLearnMore(current.id)}
//                     className="flex-1 py-2.5 rounded-lg text-white text-xs flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-600 to-cyan-600"
//                   >
//                     Learn More
//                     <ArrowRight size={14} />
//                   </button>

//                   <button
//                     onClick={() =>
//                       handleDownloadCurriculum(current.id)
//                     }
//                     className="flex-1 py-2.5 rounded-lg text-emerald-700 text-xs flex items-center justify-center gap-1.5 border border-emerald-200 bg-white hover:bg-emerald-50"
//                   >
//                     <Download size={14} />
//                     Curriculum
//                   </button>

//                 </div>
//               )}
//             </div>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }


// import { useState } from "react";
// import { ArrowRight, CheckCircle2, Code2, Brain, Wrench, Download } from "lucide-react";

// const EMERALD = "#059669";
// const CYAN = "#0891b2";

// const programs = [
//   {
//     id: "fullstack",
//     tab: "Full Stack 4.0",
//     icon: <Code2 size={36} strokeWidth={1.5} />,
//     title: "Full Stack 4.0",
//     subtitle:
//       "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
//     accentColor: EMERALD,
//     features: [
//       "4 Phases of Mastery",
//       "120 Days Program",
//       "AI Integration",
//       "Real Deployment",
//     ],
//     comingSoon: false,
//     image:
//       "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
//   },
//   {
//     id: "aiml",
//     tab: "AI / ML",
//     icon: <Brain size={36} strokeWidth={1.5} />,
//     title: "AI / ML 7.0",
//     subtitle:
//       "Build Production-Grade AI Systems from Data to Autonomous Agents.",
//     accentColor: CYAN,
//     features: [
//       "7 Progressive Phases",
//       "5 Industry AI Paths",
//       "ML + DL + Generative AI",
//       "15+ Mini Projects",
//       "Industry AI Platform",
//     ],
//     comingSoon: false,
//     image:
//       "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//   },
//   {
//     id: "mechanical",
//     tab: "Mechanical",
//     icon: <Wrench size={36} strokeWidth={1.5} />,
//     title: "Mechanical Engineering",
//     subtitle:
//       "Industry-aligned programs for Mechanical Engineers.",
//     accentColor: EMERALD,
//     features: [
//       "CAD / CAM Mastery",
//       "Industry 4.0 Modules",
//       "Manufacturing Projects",
//       "Placement Support",
//     ],
//     comingSoon: true,
//     image:
//       "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
//   },
// ];

// export default function ExploreOurPrograms() {

//   const [active, setActive] = useState("fullstack");
//   const [showSoon, setShowSoon] = useState(false);

//   const current = programs.find((p) => p.id === active);

//   const handleLearnMore = (id) => {
//     if (id === "fullstack") {
//       window.location.href = "/programs/full-stack";
//     } else if (id === "aiml") {
//       window.location.href = "/course/aiml";
//     }
//   };

//   /* DOWNLOAD CURRICULUM */
//   const handleDownloadCurriculum = (id) => {

//     // scroll to hero form
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });

//     // mark download intent
//     sessionStorage.setItem("downloadCurriculum", "true");

//     if (id === "fullstack") {

//       sessionStorage.setItem(
//         "curriculumFile",
//         "/pdf/thermal-bootcamp.pdf"
//       );

//       window.history.pushState(null, "", "#fsd");
//     }

//   };

//   return (
//     <section className="bg-white py-16 px-4 relative overflow-hidden">

//       <div className="max-w-5xl mx-auto">

//         {/* HEADER */}
//         <div className="text-center mb-10">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
//             Discover Programs That Prepare You
//             <span className="text-emerald-600"> for Real Careers</span>
//           </h2>
//         </div>

//         {/* TABS */}
//         <div className="flex justify-center mb-10">
//           <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 w-full max-w-2xl">

//             {programs.map((p) => (
//               <button
//                 key={p.id}
//                 onClick={() => {
//                   if (p.comingSoon) {
//                     setShowSoon(true);
//                     setTimeout(() => setShowSoon(false), 2000);
//                   } else {
//                     setActive(p.id);
//                   }
//                 }}
//                 className={`flex-1 py-3 rounded-full text-sm font-semibold transition-all
//                 ${active === p.id
//                     ? "bg-white text-emerald-700"
//                     : "text-emerald-100"
//                   }`}
//               >
//                 {p.tab}
//               </button>
//             ))}

//           </div>
//         </div>

//         {/* CARD */}
//         <div className="flex justify-center">

//           <div className="w-full max-w-md rounded-2xl bg-white border shadow-xl">

//             <div className="w-full h-48 overflow-hidden">
//               <img
//                 src={current.image}
//                 alt={current.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             <div className="p-6">

//               <div className="flex items-start gap-4 mb-4">

//                 <div
//                   className="w-14 h-14 rounded-xl flex items-center justify-center bg-emerald-50"
//                   style={{ color: current.accentColor }}
//                 >
//                   {current.icon}
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900">
//                     {current.title}
//                   </h3>

//                   <p className="text-gray-500 text-xs">
//                     {current.subtitle}
//                   </p>
//                 </div>

//               </div>

//               <ul className="space-y-2 mb-6">
//                 {current.features.map((f) => (
//                   <li key={f} className="flex items-start gap-2">
//                     <CheckCircle2 size={16} className="text-emerald-500 mt-0.5" />
//                     <span className="text-xs text-gray-600">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               {/* BUTTONS */}
//               <div className="flex gap-2">

//                 <button
//                   onClick={() => handleLearnMore(current.id)}
//                   className="flex-1 py-2.5 rounded-lg text-white text-xs flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-600 to-cyan-600"
//                 >
//                   Learn More
//                   <ArrowRight size={14} />
//                 </button>

//                 <button
//                   onClick={() => handleDownloadCurriculum(current.id)}
//                   className="flex-1 py-2.5 rounded-lg text-emerald-700 text-xs flex items-center justify-center gap-1.5 border border-emerald-200 bg-white hover:bg-emerald-50"
//                 >
//                   <Download size={14} />
//                   Curriculum
//                 </button>

//               </div>

//             </div>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }


// import { useState } from "react";
// import { ArrowRight, CheckCircle2, Code2, Brain, Wrench, Download } from "lucide-react";

// const EMERALD = "#059669";
// const CYAN = "#0891b2";

// const programs = [
//   {
//     id: "fullstack",
//     tab: "Full Stack 4.0",
//     icon: <Code2 size={36} strokeWidth={1.5} />,
//     title: "Full Stack 4.0",
//     subtitle:
//       "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
//     accentColor: EMERALD,
//     features: [
//       "4 Phases of Mastery",
//       "120 Days Program",
//       "AI Integration",
//       "Real Deployment",
//     ],
//     comingSoon: false,
//     image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
//   },
//   {
//     id: "aiml",
//     tab: "AI / ML",
//     icon: <Brain size={36} strokeWidth={1.5} />,
//     title: "AI / ML 7.0",
//     subtitle:
//       "Build Production-Grade AI Systems from Data to Autonomous Agents.",
//     accentColor: CYAN,
//     features: [
//       "7 Progressive Phases",
//       "5 Industry AI Paths",
//       "ML + DL + Generative AI",
//       "15+ Mini Projects",
//       "Industry AI Platform",
//     ],
//     comingSoon: false,
//     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//   },
//   {
//     id: "mechanical",
//     tab: "Mechanical",
//     icon: <Wrench size={36} strokeWidth={1.5} />,
//     title: "Mechanical Engineering",
//     subtitle: "Industry-aligned programs for Mechanical Engineers.",
//     accentColor: EMERALD,
//     features: [
//       "CAD / CAM Mastery",
//       "Industry 4.0 Modules",
//       "Manufacturing Projects",
//       "Placement Support",
//     ],
//     comingSoon: true,
//     image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
//   },
// ];

// export default function ExploreOurPrograms() {

//   const [active, setActive] = useState("fullstack");
//   const [showSoon, setShowSoon] = useState(false);

//   const current = programs.find((p) => p.id === active);

//   const handleLearnMore = (id) => {
//     if (id === "fullstack") {
//       window.location.href = "/programs/full-stack";
//     } else if (id === "aiml") {
//       window.location.href = "/course/aiml";
//     }
//   };

//   const handleDownloadCurriculum = (id) => {

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });

//     sessionStorage.setItem("downloadCurriculum", "true");

//     if (id === "fullstack") {
//       sessionStorage.setItem("curriculumFile", "/pdf/thermal-bootcamp.pdf");
//       window.history.pushState(null, "", "#fsd");
//     }
//   };

//   return (
//     <section className="bg-white py-16 px-4 relative overflow-hidden">

//       <div className="max-w-5xl mx-auto">

//         {/* HEADER */}
//         <div className="text-center mb-10">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
//             Discover Programs That Prepare You
//             <span className="text-emerald-600"> for Real Careers</span>
//           </h2>
//         </div>

//         {/* TABS */}
//         <div className="flex justify-center mb-10">
//           <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 w-full max-w-2xl">

//             {programs.map((p) => (
//               <button
//                 key={p.id}
//                 onClick={() => {
//                   if (p.comingSoon) {
//                     setShowSoon(true);

//                     setTimeout(() => {
//                       setShowSoon(false);
//                     }, 2000);

//                   } else {
//                     setActive(p.id);
//                   }
//                 }}
//                 className={`relative flex-1 py-3 rounded-full text-sm font-semibold transition-all
//                 ${active === p.id
//                     ? "bg-white text-emerald-700"
//                     : p.comingSoon
//                       ? "text-emerald-200 hover:text-white"
//                       : "text-emerald-100 hover:text-white"
//                   }`}
//               >

//                 {p.tab}

//                 {/* COMING SOON TAG */}
//                 {p.comingSoon && showSoon && (
//                   <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg bg-amber-400 text-gray-900 animate-bounce">
//                     Coming Soon!
//                     <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-amber-400" />
//                   </span>
//                 )}

//               </button>
//             ))}

//           </div>
//         </div>

//         {/* CARD */}
//         <div className="flex justify-center">

//           <div className="w-full max-w-md rounded-2xl bg-white border shadow-xl">

//             <div className="w-full h-48 overflow-hidden">
//               <img
//                 src={current.image}
//                 alt={current.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             <div className="p-6">

//               <div className="flex items-start gap-4 mb-4">

//                 <div
//                   className="w-14 h-14 rounded-xl flex items-center justify-center bg-emerald-50"
//                   style={{ color: current.accentColor }}
//                 >
//                   {current.icon}
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900">
//                     {current.title}
//                   </h3>

//                   <p className="text-gray-500 text-xs">
//                     {current.subtitle}
//                   </p>
//                 </div>

//               </div>

//               <ul className="space-y-2 mb-6">
//                 {current.features.map((f) => (
//                   <li key={f} className="flex items-start gap-2">
//                     <CheckCircle2 size={16} className="text-emerald-500 mt-0.5" />
//                     <span className="text-xs text-gray-600">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               {/* BUTTONS */}
//               <div className="flex gap-2">

//                 <button
//                   onClick={() => handleLearnMore(current.id)}
//                   className="flex-1 py-2.5 rounded-lg text-white text-xs flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-600 to-cyan-600"
//                 >
//                   Learn More
//                   <ArrowRight size={14} />
//                 </button>

//                 <button
//                   onClick={() => handleDownloadCurriculum(current.id)}
//                   className="flex-1 py-2.5 rounded-lg text-emerald-700 text-xs flex items-center justify-center gap-1.5 border border-emerald-200 bg-white hover:bg-emerald-50"
//                 >
//                   <Download size={14} />
//                   Curriculum
//                 </button>

//               </div>

//             </div>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }



import { useState } from "react";
import { ArrowRight, CheckCircle2, Code2, Brain, Wrench, Download } from "lucide-react";

const EMERALD = "#059669";
const CYAN = "#0891b2";

const programs = [
  {
    id: "fullstack",
    tab: "Full Stack 4.0",
    icon: <Code2 size={36} strokeWidth={1.5} />,
    title: "Full Stack 4.0",
    subtitle:
      "Build web apps from scratch. MERN Stack Mastery + Deployment + Capstone projects.",
    accentColor: EMERALD,
    features: [
      "4 Phases of Mastery",
      "120 Days Program",
      "AI Integration",
      "Real Deployment",
    ],
    comingSoon: false,
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
  },
  {
    id: "aiml",
    tab: "AI/ML 7.0",
    icon: <Brain size={36} strokeWidth={1.5} />,
    title: "AIML-7.0",
    subtitle:
      "Build Production-Grade AI Systems from Data to Autonomous Agents.",
    accentColor: CYAN,
    features: [
      "7 Progressive Phases",
      "5 Industry AI Paths",
      "ML + DL + Generative AI",
      "15+ Mini Projects",
      "Industry AI Platform",
    ],
    comingSoon: false,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    id: "mechanical",
    tab: "Mechanical",
    icon: <Wrench size={36} strokeWidth={1.5} />,
    title: "Mechanical Engineering",
    subtitle: "Industry-aligned programs for Mechanical Engineers.",
    accentColor: EMERALD,
    features: [
      "CAD / CAM Mastery",
      "Industry 4.0 Modules",
      "Manufacturing Projects",
      "Placement Support",
    ],
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
  },
];

export default function ExploreOurPrograms() {

  const [active, setActive] = useState("fullstack");
  const [showSoon, setShowSoon] = useState(false);

  const current = programs.find((p) => p.id === active);

  const handleLearnMore = (id) => {
    if (id === "fullstack") {
      window.location.href = "/programs/full-stack";
    } else if (id === "aiml") {
      window.location.href = "/course/aiml";
    }
  };

const handleDownloadCurriculum = (id) => {

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  sessionStorage.setItem("downloadCurriculum", "true");

  if (id === "fullstack") {
    sessionStorage.setItem("curriculumFile", "/pdf/thermal-bootcamp.pdf");
    window.history.pushState(null, "", "#Form");
  }

  if (id === "aiml") {
    sessionStorage.setItem("curriculumFile", "/pdf/aiml-curriculum.pdf");
    window.history.pushState(null, "", "#Form");
  }

};

  return (
    <section className="bg-white py-16 px-4 relative overflow-hidden">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Discover Programs That Prepare You
            <span className="text-emerald-600"> for Real Careers</span>
          </h2>
        </div>

        {/* TABS */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-emerald-600 rounded-full p-1.5 gap-1 w-full max-w-2xl">

            {programs.map((p) => (
              <button
                key={p.id}
                onClick={() => {

                  if (p.comingSoon) {
                    setShowSoon(true);
                    setTimeout(() => setShowSoon(false), 2000);
                  } else {
                    setActive(p.id);

                    if (p.id === "fullstack") {
                      window.history.replaceState(null, "", "#fsd");
                    }

                    if (p.id === "aiml") {
                      window.history.replaceState(null, "", "#aiml");
                    }
                  }

                }}
                className={`relative flex-1 py-3 rounded-full text-sm font-semibold transition-all
                ${
                  active === p.id
                    ? "bg-white text-emerald-700"
                    : p.comingSoon
                    ? "text-emerald-200 hover:text-white"
                    : "text-emerald-100 hover:text-white"
                }`}
              >

                {p.tab}

                {p.comingSoon && showSoon && (
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg bg-amber-400 text-gray-900 animate-bounce">
                    Coming Soon!
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-amber-400" />
                  </span>
                )}

              </button>
            ))}

          </div>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white border shadow-xl rounded-3xl overflow-hidden">

          <div className="grid md:grid-cols-2">

            {/* LEFT */}
            <div className="p-8 md:p-10 flex flex-col justify-center">

              <div className="flex items-start gap-4 mb-6">

                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center bg-emerald-50"
                  style={{ color: current.accentColor }}
                >
                  {current.icon}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {current.title}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {current.subtitle}
                  </p>
                </div>

              </div>

              <ul className="space-y-3 mb-8">
                {current.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 size={18} className="text-emerald-500 mt-0.5" />
                    <span className="text-gray-600">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 flex-col sm:flex-row">

                <button
                  onClick={() => handleLearnMore(current.id)}
                  className="flex-1 py-3 rounded-lg text-white flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-cyan-600"
                >
                  Learn More
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => handleDownloadCurriculum(current.id)}
                  className="flex-1 py-3 rounded-lg text-emerald-700 flex items-center justify-center gap-2 border border-emerald-200 bg-white hover:bg-emerald-50"
                >
                  <Download size={16} />
                  Curriculum
                </button>

              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="w-full h-full">

              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}