import React, { useEffect, useRef } from "react";
import hclLogo from "../../assets/hcl.jpg";
import tcsLogo from "../../assets/tcs.jpg";
import wiproLogo from "../../assets/wipro.png";
import wynsyncLogo from "../../assets/wynsync.png";
import infosysLogo from "../../assets/infosys.jpg";
import zohoLogo from "../../assets/zoho.jpg";

export default function Hiring() {
  const companies = [
    { name: "HCL", logo: hclLogo },
    { name: "TCS", logo: tcsLogo },
    { name: "Wipro", logo: wiproLogo },
    { name: "WYNSYNC", logo: wynsyncLogo },
    { name: "Infosys", logo: infosysLogo },
    { name: "Zoho", logo: zohoLogo },
    { name: "HCL", logo: hclLogo },
    { name: "TCS", logo: tcsLogo },
    { name: "Wipro", logo: wiproLogo },
    { name: "WYNSYNC", logo: wynsyncLogo },
    { name: "Infosys", logo: infosysLogo },
    { name: "Zoho", logo: zohoLogo },
  ];

  // Fallback logos in case images don't load
  const fallbackLogos = {
    HCL: "https://companieslogo.com/img/orig/HCLTECH.NS-0fb6d1ab.png?t=1631943831",
    TCS: "https://companieslogo.com/img/orig/TCS.NS-bf1e6e6f.png?t=1631943831",
    Wipro: "https://companieslogo.com/img/orig/WIPRO.NS-2c8a4b3b.png?t=1631943831",
    WYNSYNC: "https://ui-avatars.com/api/?name=WYNSYNC&background=2563EB&color=fff&size=128",
    Infosys: "https://companieslogo.com/img/orig/INFY-5c1c7b0c.png?t=1631943831",
    Zoho: "https://ui-avatars.com/api/?name=Zoho&background=2563EB&color=fff&size=128",
  };

  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    let scrollPosition = 0;

    const scroll = () => {
      scrollPosition += 0.8;
      
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const handleImageError = (e, companyName) => {
    console.log(`Image failed to load for ${companyName}, using fallback`);
    e.target.src = fallbackLogos[companyName] || `https://ui-avatars.com/api/?name=${companyName}&background=2563EB&color=fff&size=128`;
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Our Hiring Partners
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">
            Top Companies That Hire Our{' '}
            <span className="text-[#2563EB]">Graduates</span>
          </h2>
          
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Our alumni work at leading tech companies across the globe
          </p>
          
          <div className="h-1 w-20 bg-[#2563EB] mx-auto rounded-full mt-6"></div>
        </div>

        {/* Continuous Scrolling Container */}
        <div className="relative overflow-hidden py-6">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white to-transparent z-10"></div>
          
          {/* Scrolling Content */}
          <div
            ref={scrollRef}
            className="flex overflow-x-hidden"
            style={{ scrollBehavior: 'auto' }}
          >
            <div className="flex gap-8 py-4">
              {companies.map((company, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col items-center min-w-[140px]"
                >
                  {/* Logo Container - Inner styling only, no outer card */}
                  <div className="w-20 h-20 md:w-24 md:h-24 p-3 bg-gradient-to-br from-[#2563EB]/5 to-[#1E4B8F]/5 rounded-xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      onError={(e) => handleImageError(e, company.name)}
                      className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                      loading="lazy"
                    />
                  </div>

                  {/* Company Name - Optional, remove if not needed */}
                  <span className="mt-2 text-xs font-medium text-gray-600 group-hover:text-[#2563EB] transition-colors">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
      

        {/* Trust Indicators */}
     

        {/* Company Icons Row */}
    
      </div>
    </section>
  );
}