

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "I have zero CFD experience. Can I still join?",
    a: "Absolutely. This bootcamp is designed to take you from zero to portfolio-ready. We start with the fundamentals of OpenFOAM directory structure and build up to advanced CHT. You just need basic heat transfer knowledge (conduction, convection concepts).",
  },
  {
    q: "What if I can't install OpenFOAM before Day 1?",
    a: "No worries. Upon registration, you'll receive a detailed step-by-step installation guide. We also host a pre-bootcamp setup session to help you troubleshoot any installation issues.",
  },
  {
    q: "Will I get recordings if I miss a session?",
    a: "Yes. All sessions are recorded and you get lifetime access. However, we strongly recommend attending live since the hands-on debugging and Q&A is where the real learning happens.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes, 100%. If you attend Day 1 and feel the bootcamp isn't for you, we'll refund your full payment. No questions asked.",
  },
  {
    q: "What's the difference between this and free YouTube tutorials?",
    a: "YouTube teaches you what buttons to click. This bootcamp teaches you why things break and how to fix them. The rm -rf drill, live debugging, and the capstone battery pack project are experiences you won't find anywhere else.",
  },
  {
    q: "Can I use this for my college project or thesis?",
    a: "Definitely. Many of our students use the battery pack simulation as a foundation for their M.Tech thesis or final year project. The skills and methodology transfer directly to academic research.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Got Questions?
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={`faq-${i}`}
              className={`rounded-xl border bg-white px-6 transition-all ${
                openIndex === i
                  ? "border-emerald-400 shadow-sm"
                  : "border-gray-200"
              }`}
            >
              <button
                onClick={() => toggleFAQ(i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span
                  className={`text-sm font-semibold sm:text-base ${
                    openIndex === i ? "text-emerald-700" : "text-gray-900"
                  }`}
                >
                  {faq.q}
                </span>
                {openIndex === i ? (
                  <ChevronUp className="h-5 w-5 text-emerald-700" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-96 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-sm leading-relaxed text-gray-600">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

