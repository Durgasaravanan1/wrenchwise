
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";


// ✅ Import your project images
import img1 from "../../assets/battery-pack.jpg";
import img2 from "../../assets/chip-cooling.jpg";
import img3 from "../../assets/heated-cavity.jpg";
import img4 from "../../assets/heatsink.jpg";

const projects = [
  {
    title: "Buoyancy-Driven Heated Cavity",
    type: "Natural Convection",
    description:
      "Your first simulation. Understand the fundamentals of buoyancy-driven flow and temperature fields in a classic benchmark case.",
    tags: ["buoyantSimpleFoam", "Natural Convection", "Benchmark"],
    image: img1,
  },
  {
    title: "Electronic Chip Cooling Channel",
    type: "Forced Convection",
    description:
      "Simulate forced convection cooling of an electronic component. Learn how fluid velocity affects heat removal from hot surfaces.",
    tags: ["buoyantSimpleFoam", "Forced Convection", "Electronics"],
    image: img2,
  },
  {
    title: "Custom Heatsink Optimization",
    type: "Mesh Modification",
    description:
      "Modify a blockMesh to add fins, prove the temperature drop, and understand how mesh quality impacts solver convergence.",
    tags: ["blockMesh", "Fin Design", "Optimization"],
    image: img3,
  },
  {
    title: "Full Battery Pack Thermal Analysis",
    type: "Capstone Project",
    description:
      "The crown jewel. A full conjugate heat transfer simulation of a liquid-cooled 21700 battery pack with volumetric heat sources.",
    tags: ["chtMultiRegionFoam", "CHT", "Battery Pack", "Portfolio-Ready"],
    featured: true,
    image: img4,
  },
];

export function ProjectsSection() {

    useEffect(() => {
    // Page Title
    document.title =
      "Advanced OpenFOAM Heat Transfer Workshop – Portfolio Projects";

    // Meta Description
    let descriptionTag = document.querySelector("meta[name='description']");
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute(
      "content",
      "Go beyond theory. Build battery cooling, chip cooling, and CHT simulations in this advanced OpenFOAM workshop with real engineering case studies."
    );

    // Meta Keywords
    let keywordsTag = document.querySelector("meta[name='keywords']");
    if (!keywordsTag) {
      keywordsTag = document.createElement("meta");
      keywordsTag.setAttribute("name", "keywords");
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.setAttribute(
      "content",
      "advanced OpenFOAM training, battery cooling simulation, chip cooling CFD, CHT modeling course, industrial CFD workshop"
    );
  }, []);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            What You Will Build
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            4 Portfolio-Ready Projects
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-600">
            Walk away with real simulation results, professional animations, and
            case studies you can showcase to employers.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:border-emerald-400"
            >
              {/* ✅ Image Instead of SVG */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />

                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                      Capstone
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  {project.type}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 font-mono text-xs text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SINGLE CTA BUTTON */}
        <div className="mt-12 flex justify-center">
          <a
            href="/mech/bootcamp/checkout"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Secure My Spot
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
