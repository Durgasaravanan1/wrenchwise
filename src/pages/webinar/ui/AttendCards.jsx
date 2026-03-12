import React from "react";

export default function NewAttend() {
  const benefits = [
    {
      icon: "🚀",
      title: "Build a working AI MVP",
      description: "in 120 minutes",
      highlight: "From zero to deployed AI product in one session"
    },
    {
      icon: "⚡",
      title: "Learn AI integration",
      description: "into real software projects",
      highlight: "Practical workflows you can reuse immediately"
    },
    {
      icon: "🎯",
      title: "Resume-ready project idea",
      description: "you can showcase",
      highlight: "Stand out to employers with AI experience"
    },
    {
      icon: "🎁",
      title: "Bonus: Free career consultation",
      description: "AI & Full Stack career path",
      highlight: "Personalized guidance for your tech journey"
    }
  ];

  return (
    <section className="px-4 sm:px-6 py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What You'll Get from This Session
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Walk away with practical skills and a real project - not just theory
          </p>
        </div>

        {/* Benefits Grid - 2 cards per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="relative">
                {/* Icon with background */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{benefit.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-lg font-semibold text-purple-700 mb-3">
                  {benefit.description}
                </p>

                {/* Highlight text */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.highlight}
                </p>

                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-600/5 to-pink-600/5 rounded-bl-3xl rounded-tr-2xl"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 inline-flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Limited spots available - reserve yours now
          </p>
        </div>
      </div>
    </section>
  );
}