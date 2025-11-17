import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Cuboid as Cube,
  Microscope,
  Mouse as Museum,
  ExternalLink,
  Eye,
} from "lucide-react";
import ImageGalleryModal from "../components/ImageGalleryModal";

const Home = () => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<{
    title: string;
    images: string[];
  } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const featuredServices = [
    {
      icon: Museum,
      title: "Museums & Cultural Heritage",
      description:
        "Blending 3D reconstruction and restoration of heritage artifacts with creative direction and digital scenography for museum projects and immersive exhibitions.",
      features: [
        "Digital 3D reconstruction and interpretation of heritage collections",
        "Integration of 3D assets into immersive and narrative displays",
        "Artistic direction and visual composition for museum environments",
      ],
    },
    {
      icon: Microscope,
      title: "Medical / Scientific Visualization",
      description:
        "Precise anatomical modeling and interactive tools that support education, research, and surgical planning.",
      features: [
        "Anatomical & surgical 3D models",
        "XR training simulations for medical education",
        "Scientific visualization for publications & research labs",
      ],
    },
    {
      icon: Cube,
      title: "Mixed Reality / Digital Experience Design",
      description:
        "Designing interactive and immersive 3D environments for museums, education, and cultural storytelling.",
      features: [
        "Interactive exhibits & spatial storytelling",
        "Digital scenography & projection design",
        "Integration of 3D assets into XR applications",
      ],
    },
  ];

  const featuredProjects = [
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
      year: "2025",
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
      link: "https://sketchfab.com/Ebers",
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
  ];

  const openGallery = (project: (typeof featuredProjects)[0]) => {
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

  const handleGoogleSearch = (projectTitle: string) => {
    const searchQuery = encodeURIComponent(projectTitle);
    window.open(`https://www.google.com/search?q=${searchQuery}`, "_blank");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        {/* Floating 3D Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 animate-float">
            <Cube className="w-8 h-8 text-primary-300 opacity-60" />
          </div>
          <div
            className="absolute top-1/3 right-20 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <Museum className="w-10 h-10 text-primary-400 opacity-40" />
          </div>
          <div
            className="absolute bottom-1/3 left-1/4 animate-float"
            style={{ animationDelay: "4s" }}
          >
            <Microscope className="w-12 h-12 text-primary-300 opacity-50" />
          </div>
        </div>

        <div className="relative z-10 flex items-center min-h-screen py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="text-center lg:text-left">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                  <span className="text-primary-400">Digital Heritage</span> &
                  Scientific Visualization
                  <br />
                  Specialist
                  <br />
                  <span className="text-primary-400"></span>
                </h1>

                <p className="text-lg md:text-xl text-dark-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                  I create scientifically and culturally accurate 3D assets
                  through modeling, scan refinement, and optimization of
                  digitized objects — supporting research, documentation, and
                  museum visualization with high-quality, ready-to-use digital
                  models.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/projects"
                    className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                  >
                    View Projects
                    <ArrowRight size={20} />
                  </Link>
                  <Link
                    to="/contact"
                    className="border-2 border-white text-white hover:bg-white hover:text-dark-900 px-8 py-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Contact Me
                    <Play size={20} />
                  </Link>
                </div>
              </div>

              {/* Designer Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-2xl transform scale-110"></div>
                  <div className="relative bg-dark-800 p-2 rounded-full border-4 border-primary-500/30">
                    <img
                      src="/personal/sherif.jpeg"
                      alt="Sherif Megahed - 3D Visualization Specialist"
                      className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-primary-500 text-white p-4 rounded-xl shadow-lg">
                    <Cube className="w-8 h-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-dark-800/50 border-y border-dark-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Trusted{" "}
              <span className="text-primary-400">
                by Leading Museums, Universities, and Medical Institutions{" "}
              </span>
            </h2>
            <p className="text-lg text-dark-300 max-w-3xl mx-auto">
              Here’s what curators, researchers, collaborators and clients say
              about working with me
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Working with Sherif is a pleasure. His expertise in 3D reconstruction, photogrammetry optimization, and digital augmentation has been central to projects such as Animating the Avant-Garde Puppets and Double Truth 2. His ability to enhance artifacts and statues with precision and creativity continues to enrich our exhibitions and their impact on audiences.",
                name: "Sarah Kenderdine",
                role: "Professor of Digital Museology",
                institution:
                  "Laboratory for Experimental Museology (eM+), EPFL, Switzerland",
                avatar: "/images/4.png",
              },
              {
                quote:
                  "We have been collaborating with Sherif to sculpt and rig several models of Triassic reptiles. His understanding of biology and passion for minute details were key to creating bigger than life and photo-realistic animals.",
                name: "Bertrand Loyer",
                role: "Wildlife film writer, cameraman, producer and director",
                institution: "SAINT THOMAS PRODUCTIONS, France",
                avatar: "/images/2.png",
              },
              {
                quote:
                  "Working with Sherif on multiple projects is consistently a great experience thanks to his speed, flexibility, openness to feedback, and the quality of the work he delivered.",
                name: "Adriano Viegas Milani  ",
                role: "Software Engineer",
                institution:
                  "Laboratory for Experimental Museology (eM+), EPFL, Switzerland",
                avatar: "/images/3.png",
              },
              {
                quote:
                  "The molecular visualizations for our research publications were scientifically accurate and visually compelling. Sherif understands both the art and science.",
                name: "Giovanni Landi",
                role: "Head of XR Design presso",
                institution: "CREAL, Switzerland",
                avatar: "/images/1.png",
              },
              {
                quote:
                  "I had the pleasure of working with Sherif, who has strong expertise in ZBrush, Maya, Houdini, and Unreal Engine. He quickly picks up new tools when needed and is curious and dedicated. I highly recommend him for any 3D or technical art role.",
                name: "Fabrice Berger",
                role: "Senior 3D Generalist",
                institution: "LANE, University of Geneva, Switzerland",
                avatar: "/images/6.png",
              },
              {
                quote:
                  "The neurosurgical training simulator has become an invaluable tool for our residents. The realistic tissue behavior and haptic feedback are extraordinary.",
                name: "Mohamed Diab",
                role: "MBA, Pharmacist, Tech Entrepreneur",
                institution: "Ebers,, Dubai, UAE",
                avatar: "/images/5.png",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-dark-700 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-600 hover:border-primary-500/30 group flex flex-col"
              >
                <div className="mb-4 flex-grow">
                  <div className="text-primary-400 text-4xl mb-2">"</div>
                  <p className="text-dark-200 leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                </div>

                <div className="flex items-start gap-4 mt-auto">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 flex-shrink-0 rounded-full object-cover border-2 border-primary-500/30 group-hover:border-primary-500 transition-colors duration-300"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-primary-400 text-sm font-medium">
                      {testimonial.role}
                    </p>
                    <p className="text-dark-400 text-sm">
                      {testimonial.institution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-dark-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span>10+ Major Projects Exhibited Internationally</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span>
                  5+ Research & Cultural Institutions Collaborated With
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span>8+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Professional <span className="text-primary-400">Services</span>
            </h2>
            <p className="text-lg md:text-xl text-dark-300 max-w-3xl mx-auto">
              Specialized 3D Reconstruction, Visualization, and Digital Design
              for Museums, Cultural Heritage, Medicine, and Science
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredServices.map((service, index) => (
              <div
                key={index}
                className="bg-dark-700 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-600 group"
              >
                <service.icon className="w-12 h-12 text-primary-400 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-dark-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-2 text-dark-200 text-sm"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-400 rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured <span className="text-primary-400">Projects</span>
            </h2>
            <p className="text-lg md:text-xl text-dark-300 max-w-3xl mx-auto">
              A selection of recent work showcasing expertise in museum
              visualization and medical modeling.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-dark-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-700"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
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
                          onClick={() => handleGoogleSearch(project.title)}
                          className="bg-primary-500 text-white p-3 rounded-full hover:bg-primary-600 transition-colors duration-200"
                        >
                          <ExternalLink size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-primary-400 font-medium">
                      {project.category}
                    </span>
                    <span className="w-1 h-1 bg-dark-600 rounded-full"></span>
                    <span className="text-sm text-dark-400">
                      {project.client}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-dark-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Vision into Reality?
          </h2>
          <p className="text-xl text-primary-50 mb-8">
            Let's collaborate on your next museum exhibition, medical
            visualization, or scientific project.
          </p>
          <Link
            to="/contact"
            className="bg-white text-primary-700 hover:bg-primary-50 px-8 py-4 rounded-lg font-medium transition-all duration-200 inline-flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            Start a Project
            <ArrowRight size={20} />
          </Link>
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

export default Home;
