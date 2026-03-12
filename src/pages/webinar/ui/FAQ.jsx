// import React, { useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'

// export default function FAQ() {
//     const [activeIndex, setActiveIndex] = useState(null)

//     const faqData = [
//         { qs: 'Full Stack + AI Master Class is this webinar free?', explain: "Yes. The Full Stack + AI Master Class is a completely free 3-day online webinar conducted by Wrench Wise." },
//         { qs: 'When will the webinar be conducted?', explain: 'The webinar will be held over three days : Dates: February 3, 4 & 5, 2026 Time: 7:30 PM – 9:30 PM (IST) Mode: Live online sessions via Zoom' },
//         { qs: 'Do I need to attend all 3 days?', explain: 'Yes. To fully benefit from the learning flow and to be eligible for the participation certificate, attendees are required to attend all three days of the webinar.' },
//         { qs: 'Will I receive a certificate?', explain: 'Yes. Participants who attend all 3 days of the webinar will receive an E-Certificate of Participation from Wrench Wise.' },
//         { qs: 'Is a laptop or desktop required to attend the webinar?', explain: 'Yes. A laptop or desktop system is mandatory, as the sessions include : Live demonstrations Hands-on walkthroughs Practical examples Mobile devices are not recommended for effective participation.' },
//         { qs: 'What about internet connectivity?', explain: 'A stable internet connection is required to attend the live sessions without interruptions.' },
//         { qs: 'Do I need prior coding experience?', explain: 'No prior coding experience is required.This webinar is designed for : Beginners Engineering students Learners exploring web development, full stack, and AI' },
//         { qs: 'Will the sessions be recorded?', explain: 'The webinar is primarily live and interactive.Information regarding recordings (if available) will be shared during the sessions.' },
//         { qs: 'How will I receive session links and updates?', explain: 'All registered participants will receive : Session links via email Important announcements and reminders through the official WhatsApp group' },
//         { qs: 'Who should I contact if I face any issues during the webinar?', explain: 'Any important instructions or support details will be shared through the official communication channels provided to registered participants.' },
//         { qs: 'What is the objective of this webinar?', explain: 'The webinar aims to help learners : Understand modern web development workflows See how AI tools are used in real development scenarios Gain clarity on the full-stack development roadmap Take an informed next step toward industry-ready skills' },
//     ]

//     const toggleFAQ = (index) => {
//         setActiveIndex(activeIndex === index ? null : index)
//     }

//     return (
//         <section className='Faq py-15 lg:py-15 md:py-10 sm:py-5 px-4 lg:px-10 '>
//             <div className="text-center mb-10">
//                 <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
//                     Frequently Asked Questions
//                 </h2>
//                 <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
//                     Everything you need to know before joining the Full Stack + AI Master Class
//                 </p>
//             </div>

//             <div className='flex faq-main justify-center items-center gap-8'>
//                 <div className='faq-container  w-full items-center justify-center flex flex-col gap-4'>
//                     {faqData.map((item, index) => {
//                         const isActive = activeIndex === index

//                         return (
//                             <motion.div
//                                 key={index}
//                                 className="faq-cover rounded-2xl shadow-sm border-2  border-gray-500 overflow-hidden"
//                                 whileHover={{ boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}
//                             >
//                                 <div className="p-4 faq-content rounded-2xl ">
//                                     <div
//                                         className="flex justify-between items-center cursor-pointer"
//                                         onClick={() => toggleFAQ(index)}
//                                     >
//                                         <h3 className='text-lg lg:text-xl sm:text-sm font-semibold pr-8 text-gray-800'>{item.qs}</h3>

//                                         {/* Plus/Minus Icon */}
//                                         <div className="relative w-8 h-8 flex-shrink-0">
//                                             <motion.div
//                                                 className="absolute inset-0 flex items-center justify-center"
//                                                 animate={{ rotate: isActive ? 180 : 0 }}
//                                                 transition={{ duration: 0.3 }}
//                                             >
//                                                 <div className="relative w-6 h-6">
//                                                     {/* Horizontal line */}
//                                                     <motion.div
//                                                         className="absolute top-1/2 left-0 w-6 h-0.5 bg-gray-700 transform -translate-y-1/2"
//                                                         animate={{
//                                                             rotate: isActive ? 180 : 0,
//                                                             backgroundColor: isActive ? "#3b82f6" : "#374151"
//                                                         }}
//                                                         transition={{ duration: 0.3 }}
//                                                     />
//                                                     {/* Vertical line */}
//                                                     <motion.div
//                                                         className="absolute top-0 left-1/2 w-0.5 h-6 bg-gray-700 transform -translate-x-1/2"
//                                                         animate={{
//                                                             rotate: isActive ? 180 : 0,
//                                                             scale: isActive ? 0 : 1,
//                                                             opacity: isActive ? 0 : 1
//                                                         }}
//                                                         transition={{ duration: 0.3 }}
//                                                     />
//                                                 </div>
//                                             </motion.div>
//                                         </div>
//                                     </div>

//                                     <AnimatePresence>
//                                         {isActive && (
//                                             <motion.div
//                                                 initial={{
//                                                     opacity: 0,
//                                                     height: 0,
//                                                     marginTop: 0
//                                                 }}
//                                                 animate={{
//                                                     opacity: 1,
//                                                     height: "auto",
//                                                     marginTop: "1rem"
//                                                 }}
//                                                 exit={{
//                                                     opacity: 0,
//                                                     height: 0,
//                                                     marginTop: 0
//                                                 }}
//                                                 transition={{
//                                                     duration: 0.3,
//                                                     ease: "easeInOut"
//                                                 }}
//                                                 className="overflow-hidden"
//                                             >
//                                                 <div className="pt-2 border-t border-gray-200/50">
//                                                     <p className="text-gray-700 leading-relaxed text-base lg:text-lg sm:text-sm">
//                                                         {item.explain}
//                                                     </p>
//                                                 </div>
//                                             </motion.div>
//                                         )}
//                                     </AnimatePresence>
//                                 </div>
//                             </motion.div>
//                         )
//                     })}
//                 </div>
//             </div>
//         </section>
//     )
// }
// FAQ.jsx
// import React, { useState } from "react";
// import { CheckCircle2 } from "lucide-react";

// export default function FAQ() {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const faqData = [
//     {
//       qs: "Is this Webinar beginner-friendly?",
//       explain: "Yes. We start from basics and build step-by-step. No prior experience needed.",
//     },
//     {
//       qs: "Is it fully in Tamil?",
//       explain: "Yes. Teaching is in Tamil with simple English terms where needed.",
//     },
//     {
//       qs: "Will I get placement or a job guarantee?",
//       explain: "No guarantee. This Webinar focuses on skills + a live website output you can show.",
//     },
//     {
//       qs: "Will I get the recording?",
//       explain: "If recordings are available, we’ll share access after the sessions. Live attendance is recommended.",
//     },
//     {
//       qs: "What do I need to join?",
//       explain: "A laptop/PC, stable internet, and Zoom/Meet access. Mobile is not recommended.",
//     },
//   ];

//   const toggleFAQ = (index) => {
//     setActiveIndex((prev) => (prev === index ? null : index));
//   };

//   const Item = ({ qs, explain, isActive, onClick }) => (
//     <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_14px_30px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition-all overflow-hidden">
//       <button
//         type="button"
//         onClick={onClick}
//         className="w-full flex items-start justify-between gap-4 p-6 text-left"
//       >
//         <div className="flex items-start gap-4">
//           <div className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/10 ring-1 ring-pink-500/20">
//             <CheckCircle2 className="h-6 w-6 text-pink-600" />
//           </div>

//           <div>
//             <h3 className="text-base sm:text-lg font-bold text-slate-900">{qs}</h3>
//             <p className="mt-1 text-sm text-slate-500">
//               {isActive ? "Tap to close" : "Tap to view answer"}
//             </p>
//           </div>
//         </div>

//         <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
//           <div className="relative w-5 h-5">
//             <div className="absolute top-1/2 left-0 w-5 h-0.5 bg-slate-700 -translate-y-1/2" />
//             {!isActive && (
//               <div className="absolute top-0 left-1/2 w-0.5 h-5 bg-slate-700 -translate-x-1/2" />
//             )}
//           </div>
//         </div>
//       </button>

//       {isActive && (
//         <div className="px-6 pb-6">
//           <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
//             <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{explain}</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <section className="relative overflow-hidden px-6 py-24">
//       {/* Same background style as your Whatwill section */}
//       <div className="absolute inset-0 bg-gradient-to-b from-pink-50 via-white to-indigo-50/60" />
//       <div className="pointer-events-none absolute -top-24 -left-28 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl" />

//       <div className="relative mx-auto max-w-6xl">
//         {/* Header */}
//         <div className="text-center mb-14">
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
//             Frequently Asked Questions
//           </h2>
//           <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
//             Quick answers to the most common doubts before you join.
//           </p>
//         </div>

//         {/* FAQ list */}
//         <div className="mx-auto max-w-3xl space-y-6">
//           {faqData.map((item, index) => (
//             <Item
//               key={index}
//               qs={item.qs}
//               explain={item.explain}
//               isActive={activeIndex === index}
//               onClick={() => toggleFAQ(index)}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      qs: "Is this Webinar beginner-friendly?",
      explain:
        "Yes. We start from basics and build step-by-step. No prior experience needed.",
    },
    {
      qs: "Is it fully in Tamil?",
      explain:
        "Yes. Teaching is in Tamil with simple English terms where needed.",
    },
    {
      qs: "Will I get placement or a job guarantee?",
      explain:
        "No guarantee. This Webinar focuses on skills + a live project output you can showcase.",
    },
    {
      qs: "Will I get the recording?",
      explain:
        "If recordings are available, we’ll share access after the sessions. Live attendance is recommended.",
    },
    {
      qs: "What do I need to join?",
      explain:
        "A laptop/PC, stable internet, and Zoom/Meet access. Mobile is not recommended.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const Item = ({ qs, explain, isActive, onClick }) => (
    <div className="rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all overflow-hidden">
      
      {/* QUESTION */}
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-start justify-between gap-4 p-6 text-left"
      >
        <div className="flex items-start gap-4">
          
          {/* ICON */}
          <div className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/15 ring-1 ring-pink-400/30">
            <CheckCircle2 className="h-6 w-6 text-pink-300" />
          </div>

          {/* TEXT */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {qs}
            </h3>
            <p className="mt-1 text-sm text-blue-100/70">
              {isActive ? "Tap to close" : "Tap to view answer"}
            </p>
          </div>
        </div>

        {/* PLUS/MINUS */}
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/5">
          <div className="relative w-5 h-5">
            <div className="absolute top-1/2 left-0 w-5 h-0.5 bg-white -translate-y-1/2" />
            {!isActive && (
              <div className="absolute top-0 left-1/2 w-0.5 h-5 bg-white -translate-x-1/2" />
            )}
          </div>
        </div>
      </button>

      {/* ANSWER */}
      {isActive && (
        <div className="px-6 pb-6">
          <div className="rounded-2xl bg-white/5 border border-white/15 p-4">
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              {explain}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section className="relative overflow-hidden px-6 py-24">
      
      {/* DARK GRADIENT BACKGROUND (Matches Why Attend Image) */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-950" />

      {/* Glow Effects */}
      <div className="pointer-events-none absolute -top-24 -left-28 h-72 w-72 rounded-full bg-pink-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-blue-100/70 max-w-2xl mx-auto">
            Quick answers to the most common doubts before you join.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="mx-auto max-w-3xl space-y-6">
          {faqData.map((item, index) => (
            <Item
              key={index}
              qs={item.qs}
              explain={item.explain}
              isActive={activeIndex === index}
              onClick={() => toggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
