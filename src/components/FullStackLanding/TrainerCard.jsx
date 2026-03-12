import React from "react";

export default function TrainerCard() {

  const trainerFeatures = [
    {
      icon: "👨‍🏫",
      title: "10+ Years Experienced Trainers",
      description:
        "Learn directly from senior developers with more than a decade of industry experience."
    },
    {
      icon: "🧑‍💼",
      title: "Industry Mentors",
      description:
        "Get guidance from working professionals from top tech companies."
    },
    {
      icon: "🛠",
      title: "Real Production Projects",
      description:
        "Work on real-world applications used in production environments."
    },
    {
      icon: "💼",
      title: "Placement Support",
      description:
        "Receive resume guidance, mock interviews, and job placement assistance."
    }
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="bg-[#2563EB]/10 text-[#2563EB] px-4 py-1.5 text-sm font-semibold rounded-full">
            Program Benefits
          </span>

          <h2 className="text-4xl font-bold text-[#1E293B] mt-4">
            Learn From <span className="text-[#2563EB]">Industry Experts</span>
          </h2>

          <p className="text-[#1E293B]/70 mt-3 max-w-2xl mx-auto">
            Our program is designed to give you real industry exposure with
            expert trainers, real projects, and dedicated placement support.
          </p>

          <div className="h-1 w-20 bg-[#2563EB] mx-auto mt-5 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {trainerFeatures.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-[#2563EB]/10 hover:border-[#2563EB] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >

              {/* Icon */}
              <div className="relative mb-5">
                <div className="absolute inset-0 bg-[#2563EB] blur-xl opacity-10 rounded-xl group-hover:opacity-20 transition"></div>

                <div className="relative w-16 h-16 flex items-center justify-center text-3xl bg-[#2563EB] text-white rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#1E293B] mb-2 group-hover:text-[#2563EB] transition">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#1E293B]/70 leading-relaxed">
                {item.description}
              </p>

              {/* bottom hover line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2563EB] rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}