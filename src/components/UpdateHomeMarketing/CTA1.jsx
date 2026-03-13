// export default function CTA1() {
//   return (
//     <section
//       className="relative overflow-hidden py-12 px-4"
//       style={{ background: "linear-gradient(135deg, #059669 0%, #0d9488 100%)" }}
//     >
//       {/* Subtle dot pattern overlay */}
//       <div
//         className="absolute inset-0 opacity-10 pointer-events-none"
//         style={{
//           backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
//           backgroundSize: "24px 24px",
//         }}
//       />

//       <div className="max-w-3xl mx-auto text-center relative z-10">
//         <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug mb-3">
//           Not Sure Which Program Is{" "}
//           <span style={{ color: "#a7f3d0" }}>Right for You?</span>
//         </h2>
//         <p className="text-emerald-100 text-base mb-7">
//           Talk to our career experts and get personalized guidance based on your goals.
//         </p>
//         <button className="bg-white text-emerald-700 font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300">
//           Get a Free Expert Call Back
//         </button>
//       </div>
//     </section>
//   );
// }


// export default function CTA1() {

// const scrollToHero = () => {
//   document.getElementById("hero-form")?.scrollIntoView({
//     behavior: "smooth"
//   });

//   window.history.pushState(null,"","#FreeExpert");
// };

//   return (
//     <section
//       className="relative overflow-hidden py-12 px-4"
//       style={{ background: "linear-gradient(135deg, #059669 0%, #0d9488 100%)" }}
//     >

//       <div
//         className="absolute inset-0 opacity-10 pointer-events-none"
//         style={{
//           backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
//           backgroundSize: "24px 24px",
//         }}
//       />

//       <div className="max-w-3xl mx-auto text-center relative z-10">
//         <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug mb-3">
//           Not Sure Which Program Is{" "}
//           <span style={{ color: "#a7f3d0" }}>Right for You?</span>
//         </h2>

//         <p className="text-emerald-100 text-base mb-7">
//           Talk to our career experts and get personalized guidance based on your goals.
//         </p>

//         <button
//           onClick={scrollToHero}
//           className="bg-white text-emerald-700 font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
//         >
//           Get a Free Expert Call Back
//         </button>

//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from "react";

export default function CTA1() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToHero = () => {
    document.getElementById("hero-form")?.scrollIntoView({
      behavior: "smooth"
    });
    window.history.pushState(null, "", "#FreeExpert");
  };

  return (
    <section className="relative overflow-hidden py-10 px-4 bg-gradient-to-br from-emerald-100 via-emerald-50 to-cyan-100">
      {/* Animated background elements - Enhanced visibility */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-2xl opacity-80 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-2xl opacity-80 animate-blob animation-delay-2000"></div>
        <div className="absolute top-60 left-1/3 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-80 animate-blob animation-delay-4000"></div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #10b981 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className={`max-w-3xl mx-auto text-center relative z-10 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-snug mb-3">
          Not Sure Which Program Is{" "}
          <span className="text-emerald-600">Right for You?</span>
        </h2>

        <p className="text-gray-700 text-base mb-7">
          Talk to our career experts and get personalized guidance based on your goals.
        </p>

        <button
          onClick={scrollToHero}
          className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
        >
          Get a Free Expert Call Back
        </button>
      </div>
    </section>
  );
}