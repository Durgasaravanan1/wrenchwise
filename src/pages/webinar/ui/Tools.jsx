// ToolsWeUse.jsx
import React from "react";
import { Code2 } from "lucide-react";

export default function ToolsWeUse() {
  const tools = [
    { tool: "Visual Studio Code", desc: "Modern code editor for development" },
    { tool: "Node.js and npm", desc: "JavaScript runtime and package manager" },
    { tool: "GitHub", desc: "Version control for your projects" },
    { tool: "Browser DevTools", desc: "Debug and test your applications" },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20">
      {/* Light background like screenshot */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-indigo-50/60" />
      <div className="pointer-events-none absolute -top-28 -left-40 h-80 w-80 rounded-full bg-pink-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-indigo-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Tools You Will Use
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            These are the main tools you’ll work with during the bootcamp.
          </p>
        </div>

        {/* ✅ Single row 4 cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center shadow-md hover:shadow-lg transition"
            >
              {/* Pink icon circle */}
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-pink-500 bg-white">
                <Code2 className="h-6 w-6 text-pink-600" />
              </div>

              <p className="text-base font-bold text-slate-900">
                {item.tool}
              </p>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white px-6 py-5 text-center shadow-md">
          <p className="text-sm text-slate-700">
            ✅ Setup instructions will be shared before the bootcamp starts.
          </p>
        </div>
      </div>
    </section>
  );
}
