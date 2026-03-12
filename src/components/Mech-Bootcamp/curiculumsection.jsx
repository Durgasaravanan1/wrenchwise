

import { useState } from "react";
import {
  Flame,
  Wind,
  Cpu,
  Layers,
  Link2,
  Battery,
  Clapperboard,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const days = [
  {
    day: "Day 1",
    date: "6th March",
    theme: "Fundamentals of Transport Phenomena",
    tagline: "From Buoyancy (Natural) to Momentum (Forced)",
    sessions: [
      {
        // time: "Morning",
        icon: BookOpen,
        title: "OpenFOAM Architecture & The rm -rf Drill",
        description:
          "Understanding the 0, constant, and system directories. Setting up your simulation environment from scratch.",
      },
      {
        // time: "Mid-Day",
        icon: Flame,
        title: "Physics I - Natural Convection",
        description:
          'The "Hello World" heated cavity case study. Your first buoyancy-driven flow simulation.',
      },
      {
        // time: "Afternoon",
        icon: Wind,
        title: "Physics II - Forced Convection",
        description:
          "Simulating flow over a heated electronic chip. Understanding forced convection fundamentals.",
      },
      {
        // time: "Challenge",
        icon: Cpu,
        title: "The Heatsink Challenge",
        description:
          "Modify a blockMesh to add a fin and prove the temperature drop. Your first real engineering optimization.",
      },
    ],
  },
  {
    day: "Day 2",
    date: "7th March",
    theme: "Advanced CHT & Battery Thermal Management",
    tagline: "Multi-Region Physics & Industrial Application",
    sessions: [
      {
        // time: "Morning",
        icon: Layers,
        title: "Domain Decomposition",
        description:
          "Why standard solvers fail for batteries and how to use splitMeshRegions effectively.",
      },
      {
        // time: "Mid-Day",
        icon: Link2,
        title: "Interface Coupling",
        description:
          "Mastering turbulentTemperatureCoupledBaffleMixed - the most critical boundary condition for CHT.",
      },
      {
        // time: "Afternoon",
        icon: Battery,
        title: "The Capstone Run",
        description:
          "Simulating a Liquid Cooled 21700 Pack with Volumetric Heat Sources. Full conjugate heat transfer.",
      },
      {
        // time: "Closing",
        icon: Clapperboard,
        title: "Professional Animation Rendering",
        description:
          "Learn to create stunning ParaView animations of your simulation results for your portfolio.",
      },
    ],
  },
];

export function CurriculumSection() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section
      id="curriculum"
      className="relative overflow-hidden bg-slate-950 py-20 lg:py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
        <div className="absolute top-0 left-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[520px] w-[520px] translate-x-1/4 translate-y-1/4 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
            The Curriculum
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            5 Hours That Will Transform Your CFD Skills
          </h2>
        </div>

        {/* Day Tabs */}
        <div className="mt-12 flex justify-center gap-4">
          {days.map((day, index) => (
            <button
              key={day.day}
              onClick={() => setActiveDay(index)}
              className={`rounded-xl px-6 py-4 text-left transition-all sm:px-8 ${
                activeDay === index
                  ? "border border-emerald-500/40 bg-emerald-500/10"
                  : "border border-slate-800 bg-white/5 hover:border-emerald-500/30"
              }`}
            >
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  activeDay === index
                    ? "text-emerald-200"
                    : "text-slate-400"
                }`}
              >
                {day.day}
              </span>
              <p
                className={`mt-1 text-sm font-medium ${
                  activeDay === index
                    ? "text-white"
                    : "text-slate-300"
                }`}
              >
                {day.date}
              </p>
            </button>
          ))}
        </div>

        {/* Sessions */}
        <div className="mt-10">
          <div className="mb-8 text-center">
            <h3 className="text-xl font-bold text-white">
              {days[activeDay].theme}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {days[activeDay].tagline}
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            {days[activeDay].sessions.map((session) => (
              <div
                key={session.title}
                className="group relative overflow-hidden rounded-xl border border-slate-800 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/30"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 transition-colors group-hover:bg-emerald-500/20">
                    <session.icon className="h-5 w-5 text-emerald-300" />
                  </div>

                  <div>
                    {/* <span className="inline-block rounded-md bg-white/5 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                      {session.time}
                    </span> */}

                    <h4 className="mt-2 font-bold text-white">
                      {session.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {session.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SINGLE CTA BELOW ALL CARDS */}
          <div className="mt-10 flex justify-center">
            <a
              href="/mech/bootcamp/checkout"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Secure My Spot
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
