
import { HeroSection } from "../../components/Mech-Bootcamp/hero-section";
import { WhySection } from "../../components/Mech-Bootcamp/why-section";
import { CurriculumSection } from "../../components/Mech-Bootcamp/curiculumsection";
import { ProjectsSection } from "../../components/Mech-Bootcamp/projectssection";
import { TestimonialsSection } from "../../components/Mech-Bootcamp/testimonial-sections";
import { RequirementsSection } from "../../components/Mech-Bootcamp/requirementssection";
import { PricingSection } from "../../components/Mech-Bootcamp/pricingsection";
import { FAQSection } from "../../components/Mech-Bootcamp/faqsection";
import { FloatingCTA } from "../../components/Mech-Bootcamp/floating-cta";
import { SEO } from "../../components/SEO/SEO";

export default function MechBootcampPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <SEO 
        title="Mechanical Engineering Bootcamp - CFD & Simulation Training | Wrench Wise"
        description="Intensive Mechanical Engineering Bootcamp. Master CFD, FEA, CAD, and simulation tools with hands-on projects. Industry-ready training for mechanical engineers."
        url="https://wrench-wise.com/mech/bootcamp"
        keywords="mechanical engineering bootcamp, CFD training, FEA course, simulation bootcamp, CAD training, OpenFOAM course, ANSYS training"
      />
      {/* <Navbar /> */}
      <HeroSection />
      {/* <SocialProofBar /> */}
      <WhySection />
      <CurriculumSection />
      <ProjectsSection />
      <TestimonialsSection />
      <RequirementsSection />
      <PricingSection />
      <FAQSection />
      {/* <Footer /> */}
      <FloatingCTA />
    </main>
  );
}