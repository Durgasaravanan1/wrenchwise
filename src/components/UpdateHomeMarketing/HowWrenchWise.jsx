// import { useState } from "react";

// const steps = [
//   {
//     number: "01",
//     icon: "🎯",
//     title: "Enrol in Your Program",
//     desc: "Choose your domain, pick your mode, and secure your spot in the next batch.",
//   },
//   {
//     number: "02",
//     icon: "🧑‍💻",
//     title: "Learn from Industry Experts",
//     desc: "Attend live classes and follow a structured curriculum taught by mentors with real industry experience.",
//   },
//   {
//     number: "03",
//     icon: "🛠️",
//     title: "Work on Real-World Projects",
//     desc: "Build projects that mirror what professionals actually do at top companies.",
//   },
//   {
//     number: "04",
//     icon: "🏆",
//     title: "Earn Your Completion Certificate",
//     desc: "Successfully complete your program and receive an industry-recognised certificate.",
//   },
//   {
//     number: "05",
//     icon: "💼",
//     title: "Get Hired with Career Support",
//     desc: "Dedicated career support to help you transition confidently into the workforce.",
//   },
// ];

// export default function HowWrenchwise() {
//   const [active, setActive] = useState(0);

//   return (
//     <section className="bg-slate-50 py-16 px-4">
//       <div className="max-w-3xl mx-auto">

//         {/* Header */}
//         <div className="text-center mb-10">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-2">
//             How{" "}
//             <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
//               Wrench Wise
//             </span>{" "}
//             Helps You Get There
//           </h2>
//           <div className="flex items-center justify-center gap-2 mt-4">
           
//             <p className="text-gray-500 text-sm font-medium">By the end of the program, you will:</p>
//           </div>
//         </div>

//         {/* Step Cards */}
//         <div className="flex flex-col gap-3">
//           {steps.map((step, i) => {
//             const isActive = active === i;
//             return (
//               <div
//                 key={i}
//                 onClick={() => setActive(i)}
//                 className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300
//                   ${isActive
//                     ? "border-emerald-500 bg-emerald-50 shadow-md shadow-emerald-100"
//                     : "border-gray-100 bg-white hover:border-emerald-200 hover:shadow-sm"
//                   }`}
//               >
//                 {/* Icon box */}
//                 <div
//                   className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-300
//                     ${isActive ? "bg-emerald-600 shadow-md shadow-emerald-200" : "bg-slate-100"}`}
//                 >
//                   {isActive
//                     ? <span className="text-white text-xl">{step.icon}</span>
//                     : <span>{step.icon}</span>
//                   }
//                 </div>

//                 {/* Text */}
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 mb-0.5">
                    
//                   </div>
//                   <p className={`font-bold text-base leading-snug ${isActive ? "text-emerald-800" : "text-gray-800"}`}>
//                     {step.title}
//                   </p>
//                   {isActive && (
//                     <p className="text-sm text-gray-500 mt-1 leading-relaxed">{step.desc}</p>
//                   )}
//                 </div>

//                 {/* Step number badge */}
//                 <span
//                   className={`text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
//                     ${isActive ? "bg-emerald-600 text-white" : "bg-slate-100 text-gray-400"}`}
//                 >
//                   {step.number}
//                 </span>
//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }


import { Target, Users, Award, Rocket } from "lucide-react";

const steps = [
  {
    icon: "🎯",
    title: "Discover",
    desc: "Choose your domain: Mechanical, CS, DADS, or AI+ML - based on your goals and interests.",
  },
  {
    icon: "👨‍🏫",
    title: "Learn",
    desc: "Get started with mentor-guided live programs or self-paced learning tracks designed by experts.",
  },
  {
    icon: "🏅",
    title: "Apply",
    desc: "Work on hands-on projects, tackle real-world challenges, and build your personal portfolio.",
  },
  {
    icon: "👥",
    title: "Prepare",
    desc: "Join our career readiness bootcamp with resume reviews, mock interviews, and profile building.",
  },
  {
    icon: "🚀",
    title: "Launch",
    desc: "Apply confidently to jobs, internships, or higher education with a portfolio that speaks for itself.",
  },
];

export default function HowWrenchwise() {
  return (
    <section className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 py-14 px-6 text-white overflow-hidden">

      {/* Background circle */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-white/10 rounded-full blur-2xl"></div>

      <div className="max-w-6xl mx-auto text-center">

        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Ready to Transform Your Engineering Career?
        </h2>

        <p className="text-emerald-100 mb-14 text-lg">
          From Exploration to Placement – What Your Learning Path Looks Like
        </p>

        {/* Timeline */}
        <div className="relative">

          {/* Line */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-white/30"></div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

            {steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">

                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-2xl mb-4">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-emerald-100 max-w-[220px]">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>
py
        </div>

      </div>

    </section>
  );
}