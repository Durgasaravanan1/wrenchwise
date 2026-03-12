import { Star } from "lucide-react";
import Logo from "../../assets/Siddharthabg.png";

const testimonials = [
  {
    quote:
      "I went from zero OpenFOAM experience to confidently running CHT simulations. The hands-on approach made all the difference.",
    name: "Rahul Sharma",
    role: "Mechanical Engineer, Tata Motors",
    stars: 5,
  },
  {
    quote:
      "The rm -rf drill terrified me at first, but it completely eliminated my fear of the terminal. Best investment in my career.",
    name: "Priya Nair",
    role: "M.Tech Student, IIT Madras",
    stars: 5,
  },
  {
    quote:
      "I added the battery pack simulation to my portfolio and got called for 3 interviews the same week. This bootcamp is the real deal.",
    name: "Ankit Verma",
    role: "CFD Analyst, Mahindra Electric",
    stars: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-3xl mx-auto ">
        <h2 className="text-2xl font-black text-white mb-6 text-center">
          Your Mentor
        </h2>

        <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-xl hover:scale-105 transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-shrink-0">
              <div className="w-20 overflow-hidden h-20 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg">
                <img src={Logo} alt="siddhartha" />
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-black text-white">
                Siddhartha
              </h3>

              <p className="text-sm font-bold text-emerald-400">
                BU Head – Mechanical Engineering
              </p>

              <p className="text-slate-300 text-xs leading-relaxed mt-2">
                MS in Aerospace Engineering, 4+ years hands-on CFD expertise.
                Specializes in combustion modeling, thermal systems, and
                OpenFOAM.
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {["Combustion CFD", "Thermal Management"].map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-emerald-500/10 text-emerald-300 font-semibold rounded text-xs border border-emerald-500/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
