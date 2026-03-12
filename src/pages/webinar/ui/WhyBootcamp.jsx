import React from "react";
import { HelpCircle, Youtube, TrendingUp, IndianRupee } from "lucide-react";

export default function WhyThisWebinar() {
  return (
    <section className="relative overflow-hidden px-6 py-12">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-50 via-white to-indigo-50" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Why This Webinar Exists
          </h2>
        </div>

        {/* Problem Alignment Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProblemCard
            icon={HelpCircle}
            title="AI Confusion"
            desc="AI is everywhere, but most people aren’t sure how to use it properly to build something real."
          />
          <ProblemCard
            icon={Youtube}
            title="Random YouTube Learning"
            desc="Tutorials help, but jumping video-to-video often feels unstructured and hard to complete."
          />
          <ProblemCard
            icon={TrendingUp}
            title="Career Stagnation"
            desc="You may be working hard, but still feel stuck about what skill will actually move you forward."
          />
          <ProblemCard
            icon={IndianRupee}
            title="Salary Growth Uncertainty"
            desc="Many learners don’t know what to build or show to unlock better opportunities and higher pay."
          />
        </div>

        {/* Paragraphs BELOW Cards */}
        <div className="text-center mt-12">
          <div className="text-center mt-12">
  <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
    Learning today feels noisy and confusing - endless tutorials, AI tools, and mixed advice.
  </p>
  <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
    This webinar gives you a clear path to build real projects and gain confidence.
  </p>
</div>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/70 p-7 shadow-sm backdrop-blur-sm hover:shadow-md transition">
      <div className="flex flex-col items-center text-center gap-3">
        {/* Icon */}
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/10">
          <Icon size={22} />
        </div>

        {/* Title */}
        <p className="text-base font-semibold text-slate-900">{title}</p>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
