import { Laptop, Download, BookOpen, CheckCircle2 } from "lucide-react";

const requirements = [
  {
    icon: Laptop,
    title: "Linux / WSL Environment",
    description:
      "A laptop with Linux or WSL (Windows Subsystem for Linux) installed. We recommend Ubuntu 22.04 or later.",
    status: "Required",
  },
  {
    icon: Download,
    title: "OpenFOAM Installed",
    description:
      "OpenFOAM v2306 or later installed on your machine. Don't worry — we provide a step-by-step installation guide before the bootcamp.",
    status: "Guided Setup",
  },
  {
    icon: BookOpen,
    title: "Basic Heat Transfer Knowledge",
    description:
      "A foundational understanding of heat transfer concepts (Q fluid = Q solid). No CFD experience required.",
    status: "Recommended",
  },
];

export function RequirementsSection() {
  return (
    <section id="requirements" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Before You Join
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Technical Requirements
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-600">
            Make sure you're set up before Day 1. We'll send detailed setup
            instructions upon registration.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          {requirements.map((req) => (
            <div
              key={req.title}
              className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100">
                <req.icon className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {req.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {req.description}
              </p>
              <div className="mt-5 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {req.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// import { Laptop, Download, BookOpen, CheckCircle2 } from "lucide-react";

// const requirements = [
//   {
//     icon: Laptop,
//     title: "Linux / WSL Environment",
//     description:
//       "A laptop with Linux or WSL (Windows Subsystem for Linux) installed. We recommend Ubuntu 22.04 or later.",
//     status: "Required",
//   },
//   {
//     icon: Download,
//     title: "OpenFOAM Installed",
//     description:
//       "OpenFOAM v2306 or later installed on your machine. Don't worry - we provide a step-by-step installation guide before the bootcamp.",
//     status: "Guided Setup",
//   },
//   {
//     icon: BookOpen,
//     title: "Basic Heat Transfer Knowledge",
//     description:
//       "A foundational understanding of heat transfer concepts (Q fluid = Q solid). No CFD experience required.",
//     status: "Recommended",
//   },
// ];

// export function RequirementsSection() {
//   return (
//     <section
//       id="requirements"
//       className="relative overflow-hidden bg-slate-950 py-20 lg:py-28"
//     >
//       {/* Background glow (same as other sections) */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
//         <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
//         <div className="absolute right-0 bottom-0 h-[480px] w-[480px] translate-x-1/4 translate-y-1/4 rounded-full bg-emerald-400/10 blur-3xl" />
//       </div>

//       <div className="mx-auto max-w-7xl px-4 lg:px-8">
//         <div className="mx-auto max-w-2xl text-center">
//           <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
//             Before You Join
//           </p>
//           <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
//             Technical Requirements
//           </h2>
//           <p className="mt-4 text-pretty text-lg leading-relaxed text-slate-300">
//             Make sure you're set up before Day 1. We'll send detailed setup
//             instructions upon registration.
//           </p>
//         </div>

//         <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
//           {requirements.map((req) => (
//             <div
//               key={req.title}
//               className="group flex flex-col items-center rounded-2xl border border-slate-800 bg-white/5 p-8 text-center backdrop-blur-sm transition-all hover:border-emerald-500/30"
//             >
//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/15 transition-colors group-hover:bg-emerald-500/20">
//                 <req.icon className="h-7 w-7 text-emerald-300" />
//               </div>

//               <h3 className="mt-5 text-lg font-bold text-white">
//                 {req.title}
//               </h3>

//               <p className="mt-3 text-sm leading-relaxed text-slate-300">
//                 {req.description}
//               </p>

//               <div className="mt-5 flex items-center gap-1.5">
//                 <CheckCircle2 className="h-4 w-4 text-emerald-400" />
//                 <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
//                   {req.status}
//                 </span>
//               </div>

//               {/* subtle hover glow */}
//               <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
//                 <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-2xl" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
