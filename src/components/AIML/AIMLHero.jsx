// import React from "react";

// export default function AIMLHero() {
//   return (
//     <section className="relative overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-r from-sky-100 via-cyan-50 to-emerald-100" />
//       <div className="absolute inset-0 opacity-40">
//         <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-sky-200 blur-3xl" />
//         <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-emerald-200 blur-3xl" />
//         <div className="absolute top-10 right-0 h-72 w-72 rounded-full bg-cyan-200 blur-3xl" />
//       </div>

//       {/* Content */}
//       <div className="relative mx-auto flex min-h-[420px] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center md:min-h-[520px]">
//         {/* Badge */}
//         <div className="inline-flex items-center gap-2 rounded-full bg-white/55 px-5 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-white/40 backdrop-blur">
//           <span className="text-slate-700">AI/ML 7.0</span>
//         </div>

//         {/* Title */}
//         <h1 className="mt-8 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
//           Build Production-Grade AI Systems{" "}
//           <span className="whitespace-nowrap">Aligned to</span>{" "}
//           <span className="whitespace-nowrap">Real Industry Problems.</span>
//         </h1>

//         {/* Subheading */}
//         <p className="mt-6 max-w-3xl text-balance text-lg leading-relaxed text-slate-600 sm:text-xl">
//           7 Phases | 5 Industry Paths | One Progressive AI System
//         </p>

//         {/* Body */}
//         <p className="mt-10 max-w-4xl text-balance text-base leading-relaxed text-slate-600 sm:text-lg">
//           From Data Foundations → ML → Deep Learning → Generative AI → Autonomous
//           Agents.
//           <br className="hidden sm:block" />
//           Every learner selects an Industry Path and builds one evolving AI
//           Operating Platform across 120 days.
//         </p>
//       </div>

//       {/* Decorative ring (bottom-right) */}
//       <div className="pointer-events-none absolute bottom-10 right-10 hidden md:block">
//         <div className="relative h-20 w-20 rounded-full bg-teal-600 shadow-lg">
//           <div className="absolute inset-4 rounded-full bg-white" />
//         </div>
//       </div>

//       {/* Soft bottom fade */}
//       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white/40" />
//     </section>
//   );
// }



import React, { useState, useEffect } from "react";
import { Sparkles, Rocket, Brain, Cpu } from "lucide-react";

export default function AIMLHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-4xl mx-auto transition-all duration-800 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Badge */}
          <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
            AI/ML 7.0 @ <span className="font-bold text-emerald-600">Wrench</span><span className="font-bold text-teal-600">Wise</span>
          </span>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Build Production-Grade AI Systems
          </h1>

          {/* Subtitle - First paragraph */}
          <div className={`transition-all duration-800 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-xl text-gray-600 mb-8">
              7 Phases | 5 Industry Paths | One Progressive AI Platform
            </p>
          </div>

          {/* Second paragraph - Core value prop */}
          <div className={`transition-all duration-800 ease-out delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto">
              From Data Foundations → ML → Deep Learning → Generative AI → Agentic AI.
              <br className="hidden sm:block" />
              Choose your industry and build one evolving AI Operating Platform across 120 days.
            </p>
          </div>

          {/* Optional: Quick stats or CTA can go here if needed */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Brain className="h-4 w-4 text-emerald-500" />
              <span>15+ Mini Projects</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Rocket className="h-4 w-4 text-cyan-500" />
              <span>5+ Capstones</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Cpu className="h-4 w-4 text-blue-500" />
              <span>Full Deployment</span>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .filter {
          filter: blur(40px);
        }
        
        .delay-300 {
          transition-delay: 300ms;
        }
        
        .delay-500 {
          transition-delay: 500ms;
        }
      `}</style>
    </section>
  );
}