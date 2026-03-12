import { useState } from "react";

const steps = [
  {
    number: "01",
    icon: "🎯",
    title: "Enrol in Your Program",
    desc: "Choose your domain, pick your mode, and secure your spot in the next batch.",
  },
  {
    number: "02",
    icon: "🧑‍💻",
    title: "Learn from Industry Experts",
    desc: "Attend live classes and follow a structured curriculum taught by mentors with real industry experience.",
  },
  {
    number: "03",
    icon: "🛠️",
    title: "Work on Real-World Projects",
    desc: "Build projects that mirror what professionals actually do at top companies.",
  },
  {
    number: "04",
    icon: "🏆",
    title: "Earn Your Completion Certificate",
    desc: "Successfully complete your program and receive an industry-recognised certificate.",
  },
  {
    number: "05",
    icon: "💼",
    title: "Get Hired with Career Support",
    desc: "Dedicated career support to help you transition confidently into the workforce.",
  },
];

export default function HowWrenchwise() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-slate-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-2">
            How{" "}
            <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">
              Wrench Wise
            </span>{" "}
            Helps You Get There
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
           
            <p className="text-gray-500 text-sm font-medium">By the end of the program, you will:</p>
          </div>
        </div>

        {/* Step Cards */}
        <div className="flex flex-col gap-3">
          {steps.map((step, i) => {
            const isActive = active === i;
            return (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300
                  ${isActive
                    ? "border-emerald-500 bg-emerald-50 shadow-md shadow-emerald-100"
                    : "border-gray-100 bg-white hover:border-emerald-200 hover:shadow-sm"
                  }`}
              >
                {/* Icon box */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-300
                    ${isActive ? "bg-emerald-600 shadow-md shadow-emerald-200" : "bg-slate-100"}`}
                >
                  {isActive
                    ? <span className="text-white text-xl">{step.icon}</span>
                    : <span>{step.icon}</span>
                  }
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    
                  </div>
                  <p className={`font-bold text-base leading-snug ${isActive ? "text-emerald-800" : "text-gray-800"}`}>
                    {step.title}
                  </p>
                  {isActive && (
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{step.desc}</p>
                  )}
                </div>

                {/* Step number badge */}
                <span
                  className={`text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
                    ${isActive ? "bg-emerald-600 text-white" : "bg-slate-100 text-gray-400"}`}
                >
                  {step.number}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}