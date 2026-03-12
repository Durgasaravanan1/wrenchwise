// internship.jsx
import React from "react";
import { CheckCircle2, Sparkles, Trophy } from "lucide-react";

export default function Internship() {
  const criteria = [
    { title: "Code quality", desc: "Clean structure, readable commits, and working outputs." },
    { title: "Problem-solving", desc: "How you break down tasks and debug issues live." },
    { title: "Learning attitude", desc: "Consistency, participation, and how you apply feedback." },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20">
      {/* light + pink combo */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-indigo-50/60" />
      <div className="pointer-events-none absolute -top-28 -left-40 h-80 w-80 rounded-full bg-pink-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-indigo-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Internship Opportunity
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl mx-auto">
            Participants who complete the bootcamp and actively participate in hands-on
            exercises will be evaluated. Top performers get real opportunities.
          </p>
        </div>

        {/* ✅ Boosted highlight offer */}
        <div className="mx-auto max-w-5xl mb-10">
          <div className="rounded-3xl border-2 border-pink-200 bg-white shadow-lg px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-50 border-2 border-pink-300">
                  <Trophy className="h-6 w-6 text-pink-600" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-xs font-semibold text-pink-700">
                      <Sparkles className="h-4 w-4" />
                      Merit-Based
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      Internship Offer
                    </span>
                  </div>

                  <p className="mt-2 text-sm sm:text-base font-bold text-slate-900">
                    Top 3 performers will be offered an internship opportunity with our team.
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    Selection is based on performance during the bootcamp - not just attendance.
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <div className="inline-flex rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-5 py-2 text-xs font-semibold text-white shadow-md">
                  Limited: Top 3 only
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Criteria in card model */}
        <div className="mx-auto max-w-5xl">
          <h3 className="text-center text-lg sm:text-xl font-extrabold text-slate-900 mb-6">
            Evaluation Criteria
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {criteria.map((c, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 bg-white px-6 py-8 text-center shadow-md hover:shadow-lg transition"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-pink-500 bg-white">
                  <CheckCircle2 className="h-6 w-6 text-pink-600" />
                </div>

                <p className="text-base font-extrabold text-slate-900">{c.title}</p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-10 mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white px-6 py-5 text-center shadow-md">
            <p className="text-sm text-slate-700">
              ✅ Evaluation is based on live participation, assignments, and clarity in problem-solving -
              not just attendance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
