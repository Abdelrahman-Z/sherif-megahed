import React, { useState } from "react";
import { ExternalLink, Eye, Filter } from "lucide-react";
import ImageGalleryModal from "../components/ImageGalleryModal";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<{
    title: string;
    images: string[];
  } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      id: 1,
      link: "https://www.epfl.ch/labs/emplus/exhibitions/museum-of-the-future-17-digital-experiments/",
      title: "Animating the Avant-Garde",
      category: "Museum & Heritage",
      image: "/projects/avante-grade/Puppets.jpg",
      images: [
        "/projects/avante-grade/Puppets.jpg",
        "/projects/avante-grade/2.png",
        "/projects/avante-grade/3.png",
        "/projects/avante-grade/4.png",
        "/projects/avante-grade/5.png",
        "/projects/avante-grade/6.jpg",
        "/projects/avante-grade/7.jpg",
        "/projects/avante-grade/8.jpg",
        "/projects/avante-grade/9.jpg",
        "/projects/avante-grade/10.jpg",
        "/projects/avante-grade/11.jpg",
      ],
      description:
        "An interactive installation that reimagines Sophie Taeuber-Arp's avant-garde marionettes through 3D scanning, digital restoration, and gesture-based animation.",
      client: "Museum für Gestaltung Zürich",
      year: "2025",
      technicalDescription:
        "Original marionettes were meticulously 3D scanned, optimized, and cleaned to prepare them for integration into an interactive application. A gesture-based interface translates visitors' movements into the expressive motions of Taeuber-Arp's geometric puppets, creating a real-time digital choreography that embodies the spirit of the avant-garde.",
    },
    {
      id: 2,
      link: "https://www.epfl.ch/labs/emplus/exhibitions/museum-of-the-future-17-digital-experiments/",
      title: "Double Truths II",
      category: "Museum & Heritage",
      year:"2025",
      image: "/projects/double-truths/20.png", // or the correct local path to your Eagle.jpg
      images: [
        "/projects/double-truths/20.png",
        "/projects/double-truths/1.jpg",
        "/projects/double-truths/2.jpg",
        "/projects/double-truths/3.jpg",
        "/projects/double-truths/4.jpg",
        "/projects/double-truths/5.jpg",
        "/projects/double-truths/6.jpg",
        "/projects/double-truths/7.jpg",
        "/projects/double-truths/8.jpg",
        "/projects/double-truths/9.jpg",
        "/projects/double-truths/10.jpg",
        "/projects/double-truths/11.jpg",
        "/projects/double-truths/12.jpg",
        "/projects/double-truths/13.jpg",
        "/projects/double-truths/14.jpg",
        "/projects/double-truths/15.jpg",
        "/projects/double-truths/16.jpg",
        "/projects/double-truths/17.jpg",
        "/projects/double-truths/18.jpg",
        "/projects/double-truths/19.jpg",
      ],
      description:
        "An immersive installation that reimagines sacred sculptures from the Bihar Museum through photorealistic 3D scanning and procedural reinterpretation.",
      client: "Laboratory for Experimental Museology (eM+), EPFL",
      technicalDescription:
        "Double Truth II explores how contemporary technologies replicate and reimagine cultural artifacts with striking fidelity. The 3D scans of the statues were cleaned and optimized for interactive use, then processed through Houdini to create metaphysical visual effects that evoke the spiritual essence of each object. The installation uses a rotating platform as both interface and stage—revealing photorealistic models when turned clockwise, and abstract visualizations when turned counterclockwise. This layered sensory experience bridges the material and the immaterial, offering new ways to perceive and interpret heritage.",
    },
    {
      id: 3,
      link : "https://sketchfab.com/Ebers",
      title: "Ebers Medical 3D Model Library",
      category: "scientific",
      image: "/projects/ebers-library/2.png",
      images: [
        "/projects/ebers-library/2.png",
        "/projects/ebers-library/3.png",
        "/projects/ebers-library/4.png",
        "/projects/ebers-library/5.png",
        "/projects/ebers-library/6.png",
      ],
      description:
        "A comprehensive 3D anatomy and biology model library created at Ebers, featuring detailed visualizations of the human stomach, skeletal and muscular systems, jaw and teeth structure, male reproductive system, and bacterial anatomy. Designed for medical, scientific, and educational use, each model is optimized for VR and real-time rendering. NoAI: These models may not be used in datasets for, in the development of, or as inputs to generative AI programs.",
      client: "Ebers",
      year: "2023",
      tags: [
        "3D Anatomy",
        "Medical Visualization",
        "Scientific Library",
        "VR Education",
        "Ebers",
      ],
    },

    {
      id: 4,
      link: "https://saint-thomas.net/",
      title: "Creature Development – Sculpting & Texturing",
      category: "creature_design",
      image: "/projects/creatures-bertrand/1.jpg",
      images: [
        "/projects/creatures-bertrand/1.jpg",
        "/projects/creatures-bertrand/2.jpg",
        "/projects/creatures-bertrand/3.jpg",
        "/projects/creatures-bertrand/4.jpg",
        "/projects/creatures-bertrand/5.jpg",
        "/projects/creatures-bertrand/6.jpg",
        "/projects/creatures-bertrand/7.jpg",
        "/projects/creatures-bertrand/8.jpg",
        "/projects/creatures-bertrand/9.jpg",
        "/projects/creatures-bertrand/10.jpg",
        "/projects/creatures-bertrand/11.jpg",
        "/projects/creatures-bertrand/12.jpg",
        "/projects/creatures-bertrand/13.jpg",
      ],
      description:
        "High-resolution 3D sculpting and texturing of prehistoric marine reptiles, including Guizhouichthyosaurus, Thalattosaur, and Tanystropheus. Created in ZBrush and textured in Substance Painter with a focus on anatomical accuracy, realistic skin patterns, and fine surface details. Final renders were produced in Arnold with consistent black backgrounds for clarity and presentation. NoAI: These assets may not be used in datasets for, in the development of, or as inputs to generative AI programs.",
      client: "Bertrand Lefebvre",
      year: "2023",
      tags: [
        "Creature Design",
        "ZBrush",
        "Texturing",
        "Substance Painter",
        "Arnold Renderer",
      ],
    },
    {
      id: 5,
      link: "https://sjpp.springeropen.com/counter/pdf/10.1186/s13358-025-00396-z.pdf",
      title: "Digital Sculptures for the Monte San Giorgio Museum",
      category: "creature_design",
      image: "/projects/Ticino Switzerland/15.jpg",
      images: [
        "/projects/Ticino Switzerland/1.jpg",
        "/projects/Ticino Switzerland/2.jpg",
        "/projects/Ticino Switzerland/3.jpg",
        "/projects/Ticino Switzerland/4.jpg",
        "/projects/Ticino Switzerland/5.jpg",
        "/projects/Ticino Switzerland/6.jpg",
        "/projects/Ticino Switzerland/7.jpg",
        "/projects/Ticino Switzerland/8.jpg",
        "/projects/Ticino Switzerland/9.jpg",
        "/projects/Ticino Switzerland/10.jpg",
        "/projects/Ticino Switzerland/11.jpg",
        "/projects/Ticino Switzerland/12.jpg",
        "/projects/Ticino Switzerland/13.jpg",
        "/projects/Ticino Switzerland/14.jpg",
        "/projects/Ticino Switzerland/15.jpg",
        "/projects/Ticino Switzerland/16.jpg",
        "/projects/Ticino Switzerland/17.jpg",
        "/projects/Ticino Switzerland/18.jpg",
      ],
      description: `This project showcases several creature models that I sculpted for the Monte San Giorgio Museum — including Lariosaurus valceresii, the species at the center of the recent exceptional discovery of a specimen with preserved skin.

EXCEPTIONAL DISCOVERY AT MONTE SAN GIORGIO – First specimen in the world with the preserved skin of Lariosaurus valceresii discovered in #meride #montesangiorgio by the Cantonal Museum of Natural History (Fabio Magnani and Luca Zulliger).

Press release: https://lnkd.in/gniS9UGA

Scientific publication by Silvio Renesto, Cinzia Ragni and Fabio Magnani: https://lnkd.in/g2mWqqKX

3D models made for the Mixed Reality experience "Dragons Alive" of the #museodeifossili in #meride (www.museodeifossili.ch
) and for the scientific publication by Sherif Megahed (ArchonXR by Giovanni Landi)`,
      client: "Monte San Giorgio museum, Ticino Switzerland",
      year: "2023",
      tags: [
        "Creature Design",
        "ZBrush",
        "Texturing",
        "Substance Painter",
        "Arnold Renderer",
      ],
    },
  ];

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "museum", label: "Museum & Heritage" },
    { id: "medical", label: "Medical & Healthcare" },
    { id: "scientific", label: "Scientific Research" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const openGallery = (project: (typeof projects)[0]) => {
    setCurrentProject({ title: project.title, images: project.images });
    setCurrentImageIndex(0);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setCurrentProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (currentProject) {
      setCurrentImageIndex((prev) => (prev + 1) % currentProject.images.length);
    }
  };

  const previousImage = () => {
    if (currentProject) {
      setCurrentImageIndex(
        (prev) =>
          (prev - 1 + currentProject.images.length) %
          currentProject.images.length
      );
    }
  };

  const handleGoogleSearch = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Featured <span className="text-primary-400">Projects</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            A showcase of professional 3D visualization work across museums,
            medical institutions, and research organizations worldwide.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      {/* <section className="py-12 bg-dark-800 border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-dark-300 mr-6">
              <Filter size={20} />
              <span className="font-medium">Filter by:</span>
            </div>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  activeFilter === filter.id
                    ? "bg-primary-500 text-white shadow-md"
                    : "bg-dark-700 text-dark-200 hover:bg-primary-500/20 hover:text-primary-400 border border-dark-600"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section> */}

      {/* Projects Grid */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-dark-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-700 flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-fill group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex gap-3">
                        <button
                          onClick={() => openGallery(project)}
                          className="bg-white text-dark-900 p-3 rounded-full hover:bg-primary-50 transition-colors duration-200"
                        >
                          <Eye size={20} />
                        </button>
                        <button
                          onClick={() => handleGoogleSearch(project.link)}
                          className="bg-primary-500 text-white p-3 rounded-full hover:bg-primary-600 transition-colors duration-200"
                        >
                          <ExternalLink size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-dark-400">
                      {project.client}
                    </span>
                    <span className="w-1 h-1 bg-dark-600 rounded-full"></span>
                    <span className="text-sm text-dark-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-dark-300 mb-4 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Interested in Collaborating?
          </h2>
          <p className="text-xl text-dark-300 mb-8">
            Let's discuss how we can bring your vision to life through
            professional 3D visualization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2">
              View Full Portfolio
              <ExternalLink size={20} />
            </button>
            <button className="border-2 border-primary-400 text-primary-400 hover:bg-primary-500 hover:text-white px-8 py-4 rounded-lg font-medium transition-all duration-200">
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      <ImageGalleryModal
        isOpen={galleryOpen}
        onClose={closeGallery}
        images={currentProject?.images || []}
        currentIndex={currentImageIndex}
        onNext={nextImage}
        onPrevious={previousImage}
        projectTitle={currentProject?.title || ""}
      />
    </div>
  );
};

export default Projects;
