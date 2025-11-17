import React from 'react';
import { Mouse as Museum, Microscope, Cuboid as Cube, Smartphone, Camera, Brain, Palette, Monitor } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Museum,
      title: "Museum Visualization & Artifact Digitization",
      description: "High-fidelity 3D reconstruction, restoration, and optimization of cultural artifacts and heritage sites. Crafting digital scenography and visual narratives for exhibitions, installations, and research archives.",
      features: [
        "Photogrammetry cleanup & mesh optimization",
        "Digital reconstruction and restoration",
        "Interactive museum displays",
        "Interactive and projection-based museum experiences"
      ]
    },
    {
      icon: Microscope,
      title: "Medical Modeling & Scientific Animation",
      description: "Precise anatomical modeling and visualization for education, research, and surgical planning. Blending scientific accuracy with artistic clarity to communicate complex biological systems.",
      features: [
        "Anatomical & surgical 3D models",
        "Interactive simulations for medical education",
        "Visualizations for scientific publications and research"
      ]
    },
    {
      icon: Cube,
      title: "Digital Scenography & Interactive Experiences",
      description: "Creative design and visualization for museum, cultural, and educational installations. Combining 3D art direction, projection content, and real-time media to enhance storytelling and audience engagement.",
      features: [
        "Projection design & digital augmentation",
        "3D environment creation for exhibitions",
        "Immersive narrative visualization"
      ]
    },
    {
      icon: Smartphone,
      title: "XR-Ready Assets & Cross-Platform Optimization",
      description: "Optimized 3D content for real-time engines, AR/VR applications, and cross-platform experiences. Ensuring technical efficiency and high visual quality across media and devices.",
      features: [
        "XR model preparation & retopology",
        "Texture baking and LOD optimization",
        "Real-time rendering and multi-platform compatibility",
      ]
    }
  ];

  const additionalServices = [
    {
      icon: Camera,
      title: "Scan Processing & Data Cleanup",
      description: "Optimization and refinement of raw photogrammetry or LiDAR scans for accurate topology, UVs, and texture fidelity — ready for use in exhibitions or research."
    },
    {
      icon: Brain,
      title: "Technical Consultation & Workflow Design",
      description: "Advising institutions and studios on 3D digitization pipelines, asset optimization, and XR-ready preparation for large-scale museum or scientific projects."
    },
    {
      icon: Palette,
      title: "Visual Development & Digital Compositing",
      description: "Creative direction and visual layering for digital scenography — blending rendered elements, lighting, and atmospheric effects into museum projections or media displays."
    },
    {
      icon: Monitor,
      title: "Mentorship & Knowledge Sharing",
      description: "Tailored sessions on 3D reconstruction, digital restoration, or efficient workflows for museum and research visualization teams."
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Professional <span className="text-primary-400">3D Services</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Comprehensive 3D visualization solutions tailored for museums, cultural institutions,
            medical professionals, and research organizations.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Core Specializations</h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              Each service combines technical expertise with artistic vision to deliver exceptional results.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="bg-dark-800 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border border-dark-700">
                <div className="flex items-start gap-6">
                  <div className="bg-primary-500 p-4 rounded-xl flex-shrink-0">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                    <p className="text-dark-300 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-dark-200">
                          <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Additional Services</h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              Complementary services supporting 3D reconstruction, visualization, and digital museum projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-dark-700 p-6 rounded-xl hover:shadow-xl transition-all duration-300 text-center border border-dark-600">
                <div className="bg-primary-500/20 p-4 rounded-xl inline-flex mb-4">
                  <service.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">My Process</h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              A collaborative and structured approach that ensures accuracy, creativity, and meaningful results for every project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Research & Planning",
                description: "Understanding your project’s goals, historical or scientific context, and technical needs through in-depth consultation and reference analysis."
              },
              {
                step: "02",
                title: "Creation & Development",
                description: "Building high-fidelity 3D models and visual content using advanced reconstruction, optimization, and digital design techniques."
              },
              {
                step: "03",
                title: "Review & Delivery",
                description: "Refining through feedback to ensure visual, scientific, and curatorial accuracy — delivering polished assets ready for exhibition, research, or publication."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-500 text-white text-2xl font-bold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-dark-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;