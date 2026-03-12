

import { CountdownTimer } from "./countdowntimer";
import { useEffect } from "react";
import {
  Wrench,
  Monitor,
  Briefcase,
  CalendarDays,
  ArrowRight,
  Clock,
} from "lucide-react";

const valueProps = [
  {
    icon: Wrench,
    label: "Hands-On",
    description: '"Wrench Wise" Methodology',
  },
  {
    icon: Monitor,
    label: "Tooling",
    description: "OpenFOAM & ParaView Focused",
  },
  {
    icon: Briefcase,
    label: "Outcome",
    description: "Build a Portfolio-Ready Case",
  },
];

export function HeroSection() {

  useEffect(() => {
  // Page Title
  document.title =
    "Master Thermal CFD with OpenFOAM – Live Hands-On Workshop";

  // Meta Description
  let descriptionTag = document.querySelector("meta[name='description']");
  if (!descriptionTag) {
    descriptionTag = document.createElement("meta");
    descriptionTag.setAttribute("name", "description");
    document.head.appendChild(descriptionTag);
  }
  descriptionTag.setAttribute(
    "content",
    "Join our 5-hour live workshop to master heat transfer, CHT, and OpenFOAM simulations. Build 4 portfolio-ready projects and level up your CFD skills."
  );

  // Meta Keywords
  let keywordsTag = document.querySelector("meta[name='keywords']");
  if (!keywordsTag) {
    keywordsTag = document.createElement("meta");
    keywordsTag.setAttribute("name", "keywords");
    document.head.appendChild(keywordsTag);
  }
  keywordsTag.setAttribute(
    "content",
    "OpenFOAM workshop India, thermal CFD training, heat transfer simulation course, CHT OpenFOAM tutorial, CFD bootcamp India"
  );
}, []);


  return (
    <section className="relative overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20">
      {/* Gradient background */}
      <div className="absolute inset-0 z-0">
        {/* Dark base */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />

        {/* Subtle green glows (like the image) */}
        <div className="absolute top-0 left-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[520px] w-[520px] translate-x-1/4 translate-y-1/4 rounded-full bg-emerald-400/10 blur-3xl" />

        {/* Soft vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_20%,rgba(16,185,129,0.10),rgba(2,6,23,0)_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        {/* Date badge - centered */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-200">
            <CalendarDays className="h-4 w-4" />
            <span>27th & 28th March 2026</span>
          </div>
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Master Thermal CFD with{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
              OpenFOAM
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 lg:text-lg">
            A 2-Day Intensive Bootcamp. Go from the{" "}
            <span className="font-semibold text-white">{'"Hello World"'}</span>{" "}
            of heated cavities to simulating{" "}
            <span className="font-semibold text-white">
              liquid-cooled 21700 battery packs
            </span>
            .
          </p>

          {/* Countdown in hero */}
          <div className="mt-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Registration Closes In
            </p>
            <CountdownTimer variant="large" />
          </div>

          {/* Time of the event */}
          <div className="mt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200">
              <Clock className="h-4 w-4" />
              <span>Time: 5:00PM(IST) - 12:30 PM (CET)</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
  href="/mech/bootcamp/checkout"
  className="inline-flex items-center gap-3 rounded-lg bg-emerald-500 px-6 py-4 text-base font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
>
  <span className="flex items-baseline gap-2">
    <span>Secure My Spot</span>

    {/* Old price (strikethrough) */}
    <span className="text-sm font-semibold text-slate-700 line-through">
      ₹39,999
    </span>

    {/* New price */}
    <span className="text-base font-bold text-slate-950">
      ₹24,999
    </span>
  </span>

  <ArrowRight className="h-4 w-4" />
</a>

            {/* <a
              href="#curriculum"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-white/5"
            >
              View Full Curriculum
            </a> */}
          </div>

          {/* Value props */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {valueProps.map((prop) => (
              <div
                key={prop.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-800 bg-white/5 p-4 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15">
                  <prop.icon className="h-5 w-5 text-emerald-300" />
                </div>

                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  {prop.label}
                </h3>

                <p className="text-center text-xs text-slate-300">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
