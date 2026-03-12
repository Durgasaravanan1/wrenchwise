import { Terminal, Wrench, Zap, ShieldAlert } from "lucide-react";

const features = [
  {
    icon: ShieldAlert,
    title: 'The "Fearless Engineering" Hook',
    subtitle: "The rm -rf Drill",
    description:
      "Most courses teach you to copy-paste. We teach you to break things. You will delete critical files, read error logs, and fix them live to demystify the Linux command line.",
  },
  {
    icon: Wrench,
    title: 'The "Wrench Wise" Method',
    subtitle: "Skip the Fluff",
    description:
      "We skip the fluff and focus on the Wrench Wise workflow: Domain Decomposition → Coupling → Sources → Solving. Every minute is hands-on.",
  },
  {
    icon: Terminal,
    title: "Real Terminal. Real Errors.",
    subtitle: "No Sandboxes",
    description:
      "No pre-configured cloud environments. You set up your own OpenFOAM installation, learn to navigate the terminal, and debug real solver crashes.",
  },
  {
    icon: Zap,
    title: "From Zero to Battery Pack",
    subtitle: "In Just 48 Hours",
    description:
      "Start with the fundamentals of transport phenomena and end with a full conjugate heat transfer simulation of a liquid-cooled 21700 battery pack.",
  },
];

export function WhySection() {
  return (
    <section id="why" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Why This Bootcamp?
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Stop Copy-Pasting. Start Engineering.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-600">
            This isn't another passive lecture series. It's a
            battle-tested, hands-on workshop designed to make you fearless with
            OpenFOAM.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-emerald-400 hover:bg-emerald-50/50"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 transition-colors group-hover:bg-emerald-200">
                  <feature.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {feature.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}