import React from "react";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";

export default function WebinarCards() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-white shadow-2xl px-6 py-12 sm:px-10 sm:py-16">

      {/* Soft Glow Blobs (lighter for white bg) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-400/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-400/30 blur-3xl" />
        <div className="absolute top-1/3 left-1/3 h-44 w-44 rounded-full bg-blue-400/20 blur-3xl" />
      </div>

      {/* Heading */}
      <h2 className="relative mb-10 text-center text-2xl font-bold text-gray-900 sm:text-3xl">
        Feeling Stuck? You’re Not Alone 👇
      </h2>

      {/* Cards */}
      <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-3">

        <ConfusionCard text="Confused about where to start in web development?" />
        <ConfusionCard text="Stuck watching tutorials but not building real projects?" />
        <ConfusionCard text="Unsure how AI fits into coding careers?" />

      </div>
    </section>
  );
}

/* Card */
function ConfusionCard({ text }) {
  return (
    <div className="h-full min-h-[150px] rounded-3xl border border-gray-200 bg-white/80 p-7 shadow-lg backdrop-blur-xl">
      <div className="flex h-full flex-col items-center text-center gap-3">

        <HiOutlineQuestionMarkCircle className="h-12 w-12 text-pink-500" />

        <p className="text-base font-semibold text-gray-800">
          {text}
        </p>

      </div>
    </div>
  );
}