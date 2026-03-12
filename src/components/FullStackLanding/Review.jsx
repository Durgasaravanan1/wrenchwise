import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Award, Briefcase, TrendingUp, Users } from "lucide-react";

export default function Review() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const reviews = [
    {
      quote:
        "This course is thorough and well organized, and many of the concepts directly matched what I have seen in real engineering teams. The full-stack training gives strong practical exposure.",
      name: "Boopesh Mahendran",
      role: "Co-Founder - Cybermind Works",
      exp: "Ex Amazon | Ex Adobe",
      rating: 5,
    },
    {
      quote:
        "As a founder, I look for people who can actually build and ship products. This program helps freshers develop exactly that mindset with real development experience.",
      name: "Kiruba Karan",
      role: "Founder - Bigfanbro",
      exp: "Ex Calibraint | Ex Traco | Ex Binaryl",
      rating: 5,
    },
    {
      quote:
        "The MERN Stack course is well structured and industry focused. It covers frontend, backend, and database with strong hands-on implementation.",
      name: "Sidhart Shan",
      role: "Software Engineer - NatWest Group",
      exp: "Ex Virtusa | Ex Photon | Ex JumpStartNinja",
      rating: 5,
    },
    {
      quote:
        "The WrenchWise Full Stack Course is thoughtfully structured with a strong balance of fundamentals and practical implementation.",
      name: "Thivakar K",
      role: "CTO - WYN SYNC Technologies Pvt Ltd",
      exp: "Ex Blockworks India | Ex Terareum Digital",
      rating: 5,
    },
    {
      quote:
        "Enrolling in this program is a great career decision. The course progresses from fundamentals to advanced full-stack development.",
      name: "Anthony Dass",
      role: "Asset Management - Kaseya",
      exp: "Ex The Zuri Whitefield | Ex Radisson",
      rating: 5,
    },
    {
      quote:
        "Full Stack 4.0 by WrenchWise stands out for its strong foundation-first approach and real-world engineering focus.",
      name: "Akhil Arun Menon",
      role: "Senior Program Manager - The Innovation Story",
      exp: "Ex UNext Learning | Ex Indian Software Systems",
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Simple Header */}
        <div className="text-center mb-12">
          <span className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-3 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">
            What Industry Experts Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from technology leaders about the impact of our Full Stack program
          </p>
        </div>

        {/* Desktop Grid - Clean and Simple */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#2563EB] text-[#2563EB]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                "{item.quote}"
              </p>

              {/* Author Info - Simplified */}
              <div>
                <h4 className="font-semibold text-[#1E293B]">
                  {item.name}
                </h4>
                <p className="text-sm text-[#2563EB] mt-0.5">
                  {item.role}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {item.exp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel - Simplified */}
        <div className="lg:hidden">
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {reviews.map((item, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                      {/* Rating */}
                      <div className="flex justify-center gap-1 mb-4">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#2563EB] text-[#2563EB]" />
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="text-gray-700 text-sm text-center leading-relaxed mb-6">
                        "{item.quote}"
                      </p>

                      {/* Author Info */}
                      <div className="text-center">
                        <h4 className="font-semibold text-[#1E293B]">
                          {item.name}
                        </h4>
                        <p className="text-sm text-[#2563EB] mt-0.5">
                          {item.role}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.exp}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simple Navigation */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md border border-gray-200"
            >
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md border border-gray-200"
            >
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </button>

            {/* Simple Dots */}
            <div className="flex justify-center gap-1.5 mt-6">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    activeIndex === index 
                      ? 'w-6 bg-[#2563EB]' 
                      : 'w-1.5 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Simple Stats */}
    
      </div>
    </section>
  );
}