// // import { useState } from "react";
// // import { ChevronRight, ChevronDown, Linkedin } from "lucide-react";
// // import { Link } from "react-router-dom";
// // export function Testimonials() {
// //   const [hoveredIndex, setHoveredIndex] = useState(null);
// //   const [expandedIndex, setExpandedIndex] = useState(null);

// //   const fullStackTestimonials = [
// //     {
// //       quote:
// //         "This course is thorough and well organized, and many of the concepts directly matched what I have seen in real engineering teams. The full-stack modules, system design discussions, and DevOps workflows are practical rather than theoretical, with strong emphasis on real-world application of ML and AI.",
// //       name: "Boopesh Mahendran ",
// //       position: "Co-Founder",
// //       company: "Cybermind Works",
// //       ex: "Ex Amazon | Ex Adobe",
// //       url: "https://www.linkedin.com/in/boopesh-mahendran-4a9736119?utm_source=share_via&utm_content=profile&utm_medium=member_android",
// //     },
// //     {
// //       quote:
// //         "As a founder - I look for people who can actually build and ship, not just talk about concepts. This course helps freshers develop exactly that. The emphasis on real projects, practical problem-solving, and end-to-end thinking makes candidates far more job-ready. I would confidently recommend this program to anyone serious about starting their career in tech. ",
// //       sub: " As a fellow developer in market - I genuinely believe this course can help freshers break into tech jobs. The focus on building real projects and understanding how things work end to end gives beginners something concrete to show in interviews. I would strongly recommend Wrench Wise to anyone serious about starting a career in full stack development.",
// //       name: "Kiruba Karan",
// //       position: "Founder",
// //       company: "Bigfanbro",
// //       ex: "Ex Calibraint |  Ex Traco | Ex Binaryl",
// //       url: "https://www.linkedin.com/in/karandocs",
// //     },
// //     {
// //       quote:
// //         "The MERN Stack course is well-structured and industry-focused, covering frontend, backend, and database concepts with strong hands-on implementation. Real-world projects effectively reinforce topics like REST APIs, authentication, and full-stack integration. The addition of cloud, DevOps, and AI/ML exposure enhances practical relevance and job readiness.",
// //       name: "Sidhart Shan",
// //       position: "Software Engineer",
// //       company: "NatWest Group",
// //       ex: "Ex Virtusa | Ex Photon | Ex JumpStartNinja",
// //       url: "https://www.linkedin.com/in/sidharth-shan-4725a5106",
// //     },
// //     {
// //       quote:
// //         "The WrenchWise Full Stack Course is thoughtfully structured with a strong balance of fundamentals, practical implementation, and unique capstone project lineups.Beyond projects, the course emphasizes clear concept building, system thinking, and real-world development practices, helping learners understand how modern applications are actually built and deployed.A well-rounded program with strong industry relevance.",
// //       name: "Thivakar K",
// //       position: "CTO",
// //       company: "WYN SYNC Technologies Pvt Ltd.",
// //       ex: "Ex Blockworks India Pvt Ltd.| Ex Terareum Digital India Pvt Ltd",
// //       url: "https://www.linkedin.com/in/thivakar-k-/",
// //     },
// //     {
// //       quote: `Enrolling in this program is a great career choice. The course is well structured, starting from programming fundamentals and progressing to advanced full-stack development, AI/ML, cloud, and future technologies. The hands-on, project-based approach stands out. Working on real-world MERN stack projects, AI integrations, and cloud deployments builds strong practical understanding and confidence. The industry-relevant curriculum helps learners graduate with a solid portfolio and job-ready skills. I highly recommend this program to anyone serious about upgrading their technical skills and preparing for real-world development challenges.`,
// //       name: "Anthony Dass",
// //       position: "Asset Management",
// //       company: "Kaseya",
// //       ex: "Ex The Zuri Whitefield | Ex Radisson",
// //       url: "https://www.linkedin.com/in/anthony-dass-438039aa/",
// //     },
// //     {
// //       quote: `Full Stack 4.0 by Wrench Wise stands out for its strong foundation-first approach and real-world engineering focus. The program builds deep understanding of full-stack systems before advancing into frameworks and intelligence-driven applications. Its practical AI integration-where learners build, deploy, and embed ML models into full-stack projects-reflects how modern product teams actually work. Combined with outcome-driven capstones and exposure to DevOps, Cloud, and emerging technologies, the program prepares learners to be job-ready from day one.`,
// //       name: "Akhil Arun Menon",
// //       position: "Senior Program Manager",
// //       company: "The Innovation Story",
// //       ex: " Ex UNext Learning | Ex Indian Software and Systems",
// //       url: "https://www.linkedin.com/in/akhilmenon24?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
// //     },
// //   ];
// //   return (
// //     <section className="py-16 bg-white relative overflow-hidden">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
// //         {/* Header */}
// //         <div className="text-center mb-20">
// //           <h2 className="text-4xl md:text-5x mb-4 md:text-6xl font-bold text-gray-900 ">
// //             What Industry Experts Say <br />{" "}
// //             <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
// //               About Our Courses
// //             </span>
// //           </h2>
// //           <p className="text-lg text-gray-900 max-w-2xl mx-auto">
// //             Hear directly from leaders across tech and engineering industries
// //           </p>
// //         </div>

// //         <div>
// //           <h1></h1>
// //         </div>

// //         {/* Testimonials Grid - Staggered Layout */}
// //         <div className="grid md:grid-cols-3 gap-8 ">
// //           {fullStackTestimonials.map((testimonial, index) => (
// //             <div
// //               key={index}
// //               onMouseEnter={() => setHoveredIndex(index)}
// //               onMouseLeave={() => setHoveredIndex(null)}
// //               className={`group relative transition-all duration-500 transform ${
// //                 hoveredIndex === index
// //                   ? "md:scale-105 md:-translate-y-2"
// //                   : "md:scale-100"
// //               } ${index === 1 || index === 4 ? "md:mt-12" : ""}`}
// //             >
// //               {/* Card */}
// //               <div className="relative shadow-sm rounded-2xl p-8 transition-all duration-500 bg-gray-50">
// //                 {/* Quote */}
// //                 <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
// //                 <div className="relative">
// //                   <div
// //                     className={`text-gray-900 text-sm leading-relaxed mb-4 font-medium italic ${expandedIndex !== index ? "line-clamp-3" : ""}`}
// //                   >
// //                     <p>"{testimonial.quote}"</p>
// //                     {testimonial.sub && (
// //                       <p className="mt-2">{testimonial.sub}</p>
// //                     )}
// //                   </div>
// //                   <button
// //                     onClick={() =>
// //                       setExpandedIndex(expandedIndex === index ? null : index)
// //                     }
// //                     className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-300 mb-4 inline-flex items-center gap-1"
// //                   >
// //                     {expandedIndex === index ? (
// //                       <>
// //                         Show Less <ChevronDown size={14} />
// //                       </>
// //                     ) : (
// //                       <>
// //                         Read More <ChevronRight size={14} />
// //                       </>
// //                     )}
// //                   </button>
// //                 </div>

// //                 <div className="space-y-1">
// //                   <p className="font-bold text-gray-900 text-lg">
// //                     {testimonial.name}
// //                   </p>
// //                   <p className="text-emerald-400 font-semibold text-sm">
// //                     {testimonial.position} - {testimonial.company}
// //                   </p>
// //                   <small className="text-slate-900">{testimonial.ex}</small>
// //                 </div>

// //                 <div className="absolute bottom-6 right-6 text-emerald-500 group-hover:text-emerald-500/60 transition-colors duration-500">
// //                   <a href={testimonial.url} target="_blank">
// //                     <Linkedin size={23} />
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }
// import { useState } from "react";
// import { ChevronRight, ChevronDown, Linkedin } from "lucide-react";

// const fullStackTestimonials = [
//   {
//     quote:
//       "This course is thorough and well organized, and many of the concepts directly matched what I have seen in real engineering teams. The full-stack modules, system design discussions, and DevOps workflows are practical rather than theoretical, with strong emphasis on real-world application of ML and AI.",
//     name: "Boopesh Mahendran",
//     position: "Co-Founder",
//     company: "Cybermind Works",
//     ex: "Ex Amazon | Ex Adobe",
//     url: "https://www.linkedin.com/in/boopesh-mahendran-4a9736119",
//   },
//   {
//     quote:
//       "As a founder - I look for people who can actually build and ship, not just talk about concepts. This course helps freshers develop exactly that. The emphasis on real projects, practical problem-solving, and end-to-end thinking makes candidates far more job-ready. I would confidently recommend this program to anyone serious about starting their career in tech.",
//     sub: "As a fellow developer in market - I genuinely believe this course can help freshers break into tech jobs. The focus on building real projects and understanding how things work end to end gives beginners something concrete to show in interviews. I would strongly recommend Wrench Wise to anyone serious about starting a career in full stack development.",
//     name: "Kiruba Karan",
//     position: "Founder",
//     company: "Bigfanbro",
//     ex: "Ex Calibraint | Ex Traco | Ex Binaryl",
//     url: "https://www.linkedin.com/in/karandocs",
//   },
//   {
//     quote:
//       "The MERN Stack course is well-structured and industry-focused, covering frontend, backend, and database concepts with strong hands-on implementation. Real-world projects effectively reinforce topics like REST APIs, authentication, and full-stack integration. The addition of cloud, DevOps, and AI/ML exposure enhances practical relevance and job readiness.",
//     name: "Sidhart Shan",
//     position: "Software Engineer",
//     company: "NatWest Group",
//     ex: "Ex Virtusa | Ex Photon | Ex JumpStartNinja",
//     url: "https://www.linkedin.com/in/sidharth-shan-4725a5106",
//   },
//   {
//     quote:
//       "The WrenchWise Full Stack Course is thoughtfully structured with a strong balance of fundamentals, practical implementation, and unique capstone project lineups. Beyond projects, the course emphasizes clear concept building, system thinking, and real-world development practices, helping learners understand how modern applications are actually built and deployed. A well-rounded program with strong industry relevance.",
//     name: "Thivakar K",
//     position: "CTO",
//     company: "WYN SYNC Technologies Pvt Ltd.",
//     ex: "Ex Blockworks India Pvt Ltd. | Ex Terareum Digital India Pvt Ltd",
//     url: "https://www.linkedin.com/in/thivakar-k-/",
//   },
//   {
//     quote:
//       "Enrolling in this program is a great career choice. The course is well structured, starting from programming fundamentals and progressing to advanced full-stack development, AI/ML, cloud, and future technologies. The hands-on, project-based approach stands out. Working on real-world MERN stack projects, AI integrations, and cloud deployments builds strong practical understanding and confidence.",
//     name: "Anthony Dass",
//     position: "Asset Management",
//     company: "Kaseya",
//     ex: "Ex The Zuri Whitefield | Ex Radisson",
//     url: "https://www.linkedin.com/in/anthony-dass-438039aa/",
//   },
//   {
//     quote:
//       "Full Stack 4.0 by Wrench Wise stands out for its strong foundation-first approach and real-world engineering focus. The program builds deep understanding of full-stack systems before advancing into frameworks and intelligence-driven applications. Its practical AI integration reflects how modern product teams actually work. Combined with outcome-driven capstones and exposure to DevOps, Cloud, and emerging technologies, the program prepares learners to be job-ready from day one.",
//     name: "Akhil Arun Menon",
//     position: "Senior Program Manager",
//     company: "The Innovation Story",
//     ex: "Ex UNext Learning | Ex Indian Software and Systems",
//     url: "https://www.linkedin.com/in/akhilmenon24",
//   },
// ];

// export function Testimonials() {
//   const [hoveredIndex, setHoveredIndex] = useState(null);
//   const [expandedIndex, setExpandedIndex] = useState(null);

//   return (
//     <section className="py-16 bg-slate-50 relative overflow-hidden">

//       {/* Bg blobs — matching Experts section */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div
//           className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-[0.07]"
//           style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }}
//         />
//         <div
//           className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-[0.05]"
//           style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }}
//         />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

//         {/* Header */}
//         <div className="text-center mb-14">
//           <div className="flex items-center justify-center gap-3 mb-3">
//             <span className="h-px w-10 bg-gray-300" />
//             <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
//               Industry Reviews
//             </span>
//             <span className="h-px w-10 bg-gray-300" />
//           </div>
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
//             What Industry Experts Say About{" "}
//             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
//               Our Courses
//             </span>
//           </h2>
//           <p className="text-sm text-gray-400 max-w-xl mx-auto">
//             Hear directly from leaders across tech and engineering industries
//           </p>
//         </div>

//         {/* Grid */}
//         <div className="grid md:grid-cols-3 gap-6">
//           {fullStackTestimonials.map((testimonial, index) => (
//             <div
//               key={index}
//               onMouseEnter={() => setHoveredIndex(index)}
//               onMouseLeave={() => setHoveredIndex(null)}
//               className={`group relative transition-all duration-500 ${
//                 hoveredIndex === index ? "md:scale-[1.03] md:-translate-y-2" : "md:scale-100"
//               } ${index === 1 || index === 4 ? "md:mt-10" : ""}`}
//             >
//               <div className="relative bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-500"
//                 style={{
//                   boxShadow: hoveredIndex === index
//                     ? "0 16px 48px rgba(5,150,105,0.14), 0 0 0 1px rgba(5,150,105,0.08)"
//                     : "0 2px 16px rgba(0,0,0,0.06)",
//                 }}
//               >
//                 {/* Top gradient bar on hover */}
//                 <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

//                 {/* Quote mark */}
//                 <div className="text-emerald-100 text-5xl font-serif leading-none mb-2 select-none">"</div>

//                 {/* Quote text */}
//                 <div className={`text-gray-600 text-sm leading-relaxed mb-3 italic ${expandedIndex !== index ? "line-clamp-3" : ""}`}>
//                   <p>{testimonial.quote}</p>
//                   {testimonial.sub && expandedIndex === index && (
//                     <p className="mt-2">{testimonial.sub}</p>
//                   )}
//                 </div>

//                 {/* Read more */}
//                 <button
//                   onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
//                   className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-200 mb-5 inline-flex items-center gap-1"
//                 >
//                   {expandedIndex === index ? (
//                     <> Show Less <ChevronDown size={13} /> </>
//                   ) : (
//                     <> Read More <ChevronRight size={13} /> </>
//                   )}
//                 </button>

//                 {/* Divider */}
//                 <div className="h-px w-full bg-gray-100 mb-4" />

//                 {/* Author */}
//                 <div className="pr-8">
//                   <p className="font-extrabold text-gray-900 text-sm leading-tight">{testimonial.name}</p>
//                   <p className="text-emerald-600 font-semibold text-xs mt-0.5">
//                     {testimonial.position} · {testimonial.company}
//                   </p>
//                   <p className="text-gray-400 text-[11px] mt-0.5">{testimonial.ex}</p>
//                 </div>

//                 {/* LinkedIn icon */}
//                 <a
//                   href={testimonial.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="absolute bottom-5 right-5 text-gray-300 hover:text-emerald-600 transition-colors duration-200"
//                 >
//                   <Linkedin size={20} />
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }


import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronRight, ChevronDown, Linkedin, ChevronLeft } from "lucide-react";

const fullStackTestimonials = [
  {
    quote:
      "This course is thorough and well organized, and many of the concepts directly matched what I have seen in real engineering teams. The full-stack modules, system design discussions, and DevOps workflows are practical rather than theoretical, with strong emphasis on real-world application of ML and AI.",
    name: "Boopesh Mahendran",
    position: "Co-Founder",
    company: "Cybermind Works",
    ex: "Ex Amazon | Ex Adobe",
    url: "https://www.linkedin.com/in/boopesh-mahendran-4a9736119",
  },
  {
    quote:
      "As a founder - I look for people who can actually build and ship, not just talk about concepts. This course helps freshers develop exactly that. The emphasis on real projects, practical problem-solving, and end-to-end thinking makes candidates far more job-ready. I would confidently recommend this program to anyone serious about starting their career in tech.",
    sub: "As a fellow developer in market - I genuinely believe this course can help freshers break into tech jobs. The focus on building real projects and understanding how things work end to end gives beginners something concrete to show in interviews. I would strongly recommend Wrench Wise to anyone serious about starting a career in full stack development.",
    name: "Kiruba Karan",
    position: "Founder",
    company: "Bigfanbro",
    ex: "Ex Calibraint | Ex Traco | Ex Binaryl",
    url: "https://www.linkedin.com/in/karandocs",
  },
  {
    quote:
      "The MERN Stack course is well-structured and industry-focused, covering frontend, backend, and database concepts with strong hands-on implementation. Real-world projects effectively reinforce topics like REST APIs, authentication, and full-stack integration. The addition of cloud, DevOps, and AI/ML exposure enhances practical relevance and job readiness.",
    name: "Sidhart Shan",
    position: "Software Engineer",
    company: "NatWest Group",
    ex: "Ex Virtusa | Ex Photon | Ex JumpStartNinja",
    url: "https://www.linkedin.com/in/sidharth-shan-4725a5106",
  },
  {
    quote:
      "The WrenchWise Full Stack Course is thoughtfully structured with a strong balance of fundamentals, practical implementation, and unique capstone project lineups. Beyond projects, the course emphasizes clear concept building, system thinking, and real-world development practices, helping learners understand how modern applications are actually built and deployed. A well-rounded program with strong industry relevance.",
    name: "Thivakar K",
    position: "CTO",
    company: "WYN SYNC Technologies Pvt Ltd.",
    ex: "Ex Blockworks India Pvt Ltd. | Ex Terareum Digital India Pvt Ltd",
    url: "https://www.linkedin.com/in/thivakar-k-/",
  },
  {
    quote:
      "Enrolling in this program is a great career choice. The course is well structured, starting from programming fundamentals and progressing to advanced full-stack development, AI/ML, cloud, and future technologies. The hands-on, project-based approach stands out. Working on real-world MERN stack projects, AI integrations, and cloud deployments builds strong practical understanding and confidence.",
    name: "Anthony Dass",
    position: "Asset Management",
    company: "Kaseya",
    ex: "Ex The Zuri Whitefield | Ex Radisson",
    url: "https://www.linkedin.com/in/anthony-dass-438039aa/",
  },
  {
    quote:
      "Full Stack 4.0 by Wrench Wise stands out for its strong foundation-first approach and real-world engineering focus. The program builds deep understanding of full-stack systems before advancing into frameworks and intelligence-driven applications. Its practical AI integration reflects how modern product teams actually work. Combined with outcome-driven capstones and exposure to DevOps, Cloud, and emerging technologies, the program prepares learners to be job-ready from day one.",
    name: "Akhil Arun Menon",
    position: "Senior Program Manager",
    company: "The Innovation Story",
    ex: "Ex UNext Learning | Ex Indian Software and Systems",
    url: "https://www.linkedin.com/in/akhilmenon24",
  },
];

const TOTAL = fullStackTestimonials.length;
const AUTO_INTERVAL = 3000;   // ms between slides
const PAUSE_AFTER   = 6000;   // ms to pause after manual interaction

export function Testimonials() {
  const [hoveredIndex, setHoveredIndex]   = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  // ── mobile carousel state stored in refs to avoid stale closures ──
  const activeIdxRef  = useRef(0);
  const [activeDot, setActiveDot] = useState(0); // only for re-render of dots
  const scrollRef     = useRef(null);
  const intervalRef   = useRef(null);
  const pauseTimerRef = useRef(null);
  const isPausedRef   = useRef(false);

  // ── scroll carousel to a specific index ──
  const goTo = useCallback((idx) => {
    const el = scrollRef.current;
    if (!el) return;
    // each child is full-width, so target offset = index * el.offsetWidth
    el.scrollTo({ left: idx * el.offsetWidth, behavior: "smooth" });
    activeIdxRef.current = idx;
    setActiveDot(idx);
  }, []);

  // ── start auto-scroll interval ──
  const startInterval = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (isPausedRef.current) return;
      const next = (activeIdxRef.current + 1) % TOTAL;
      goTo(next);
    }, AUTO_INTERVAL);
  }, [goTo]);

  // ── pause auto-scroll for PAUSE_AFTER ms, then resume ──
  const pauseBriefly = useCallback(() => {
    isPausedRef.current = true;
    clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, PAUSE_AFTER);
  }, []);

  // mount: start auto-scroll
  useEffect(() => {
    startInterval();
    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(pauseTimerRef.current);
    };
  }, [startInterval]);

  // ── manual nav handlers ──
  const handlePrev = () => {
    pauseBriefly();
    goTo((activeIdxRef.current - 1 + TOTAL) % TOTAL);
  };

  const handleNext = () => {
    pauseBriefly();
    goTo((activeIdxRef.current + 1) % TOTAL);
  };

  const handleDot = (i) => {
    pauseBriefly();
    goTo(i);
  };

  // ── sync dot when user swipes manually ──
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.offsetWidth);
    if (idx !== activeIdxRef.current) {
      activeIdxRef.current = idx;
      setActiveDot(idx);
      pauseBriefly();
    }
  };

  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Bg blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #059669, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-10 bg-gray-300" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
              Industry Reviews
            </span>
            <span className="h-px w-10 bg-gray-300" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
            What Industry Experts Say About{" "}
            <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
              Our Courses
            </span>
          </h2>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Hear directly from leaders across tech and engineering industries
          </p>
        </div>

        {/* ══════════════════════════════
            DESKTOP — staggered 3-col grid
        ══════════════════════════════ */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6">
          {fullStackTestimonials.map((t, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative transition-all duration-500
                ${hoveredIndex === index ? "scale-[1.03] -translate-y-2" : "scale-100"}
                ${index === 1 || index === 4 ? "mt-10" : ""}
              `}
            >
              <div
                className="relative bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-500"
                style={{
                  boxShadow:
                    hoveredIndex === index
                      ? "0 16px 48px rgba(5,150,105,0.14), 0 0 0 1px rgba(5,150,105,0.08)"
                      : "0 2px 16px rgba(0,0,0,0.06)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="text-emerald-100 text-5xl font-serif leading-none mb-2 select-none">"</div>
                <div className={`text-gray-600 text-sm leading-relaxed mb-3 italic ${expandedIndex !== index ? "line-clamp-3" : ""}`}>
                  <p>{t.quote}</p>
                  {t.sub && expandedIndex === index && <p className="mt-2">{t.sub}</p>}
                </div>
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-200 mb-5 inline-flex items-center gap-1"
                >
                  {expandedIndex === index ? <><span>Show Less</span><ChevronDown size={13} /></> : <><span>Read More</span><ChevronRight size={13} /></>}
                </button>
                <div className="h-px w-full bg-gray-100 mb-4" />
                <div className="pr-8">
                  <p className="font-extrabold text-gray-900 text-sm leading-tight">{t.name}</p>
                  <p className="text-emerald-600 font-semibold text-xs mt-0.5">{t.position} · {t.company}</p>
                  <p className="text-gray-400 text-[11px] mt-0.5">{t.ex}</p>
                </div>
                <a href={t.url} target="_blank" rel="noopener noreferrer"
                  className="absolute bottom-5 right-5 text-gray-300 hover:text-emerald-600 transition-colors duration-200">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════
            MOBILE — 1 card, auto-scroll
        ══════════════════════════════ */}
        <div className="md:hidden">

          {/* Scroll track — each card is exactly 100% wide */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <style>{`.no-scrollbar::-webkit-scrollbar{display:none}`}</style>

            {fullStackTestimonials.map((t, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 snap-center px-1"
                style={{ minWidth: "100%" }}
              >
                <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  {/* top accent always visible on mobile */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent rounded-t-2xl" />

                  <div className="text-emerald-100 text-5xl font-serif leading-none mb-2 select-none">"</div>

                  <div className={`text-gray-600 text-sm leading-relaxed mb-3 italic ${expandedIndex !== index ? "line-clamp-4" : ""}`}>
                    <p>{t.quote}</p>
                    {t.sub && expandedIndex === index && <p className="mt-2">{t.sub}</p>}
                  </div>

                  <button
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-200 mb-5 inline-flex items-center gap-1"
                  >
                    {expandedIndex === index
                      ? <><span>Show Less</span><ChevronDown size={13} /></>
                      : <><span>Read More</span><ChevronRight size={13} /></>}
                  </button>

                  <div className="h-px w-full bg-gray-100 mb-4" />

                  <div className="pr-8">
                    <p className="font-extrabold text-gray-900 text-sm leading-tight">{t.name}</p>
                    <p className="text-emerald-600 font-semibold text-xs mt-0.5">{t.position} · {t.company}</p>
                    <p className="text-gray-400 text-[11px] mt-0.5">{t.ex}</p>
                  </div>

                  <a href={t.url} target="_blank" rel="noopener noreferrer"
                    className="absolute bottom-5 right-5 text-gray-300 hover:text-emerald-600 transition-colors duration-200">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Controls: prev · dots · next */}
          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              onClick={handlePrev}
              className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-emerald-400 hover:text-emerald-600 transition-all duration-200 shadow-sm active:scale-95"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-1.5">
              {fullStackTestimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleDot(i)}
                  className={`rounded-full transition-all duration-300 ${
                    activeDot === i
                      ? "w-5 h-2 bg-emerald-500"
                      : "w-2 h-2 bg-gray-300 hover:bg-emerald-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-emerald-400 hover:text-emerald-600 transition-all duration-200 shadow-sm active:scale-95"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>
        {/* ══════ end mobile ══════ */}

      </div>
    </section>
  );
}