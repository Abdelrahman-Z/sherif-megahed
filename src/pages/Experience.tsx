import React from 'react';
import { MapPin, Calendar, Award, Users, Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  const workExperience = [
  {
    role: "Design Team Lead",
    company: "GameIN",
    location: "Alexandria, Egypt",
    period: "July 2023 - Present",
    type: "hybrid",
    achievements: [
      "Leading the 3D design and visualization team for gaming and interactive media projects.",
      "Managing workflow and collaboration between artists and developers.",
      "Overseeing design quality, consistency, and project delivery timelines.",
      "Implementing new tools and techniques for real-time visualization and animation."
    ]
  },
  {
    role: "3D Generalist",
    company: "University of Geneva",
    location: "Geneva, Switzerland",
    period: "May 2021 - July 2023",
    type: "remote",
    achievements: [
      "Created 3D educational and scientific visualizations for research and public engagement.",
      "Developed assets and animations for digital learning experiences.",
      "Worked closely with researchers to visualize complex data and biological structures.",
      "Contributed to projects integrating VFX and 3D graphics for interactive platforms."
    ]
  },
  {
    role: "3D Artist",
    company: "Ebers | Where Science is Visualized",
    location: "Zizinia, Alexandria, Egypt",
    period: "Dec 2015 - Sep 2021",
    type: "full-time",
    achievements: [
      "Produced high-quality scientific and medical visualizations for educational and marketing purposes.",
      "Developed 3D models and animations for publications and presentations.",
      "Collaborated with medical experts to accurately represent complex biological systems.",
      "Handled lighting, rendering, and digital sculpting tasks using advanced 3D pipelines."
    ]
  }
];

  const education = [
    {
      degree: "Master of Fine Arts in Digital Media",
      institution: "Rhode Island School of Design",
      period: "2016 - 2018",
      details: "Specialized in 3D visualization and scientific illustration"
    },
    {
      degree: "Bachelor of Science in Biology",
      institution: "Boston University",
      period: "2012 - 2016",
      details: "Focus on anatomy and medical sciences"
    }
  ];

  const certifications = [
    "Certified Medical Illustrator (CMI) - Association of Medical Illustrators",
    "Advanced Photogrammetry Certification - Cultural Heritage Institute",
    "Unity Certified 3D Artist",
    "Autodesk Maya Certified Professional"
  ];

  const collaborations = [
    { name: "Smithsonian Institution", projects: 12 },
    { name: "British Museum", projects: 8 },
    { name: "Mayo Clinic", projects: 15 },
    { name: "Natural History Museum", projects: 6 },
    { name: "Harvard Medical School", projects: 22 },
    { name: "Getty Museum", projects: 4 }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Professional <span className="text-primary-400">Experience</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            A decade of expertise in 3D visualization, working with world-renowned institutions
            and contributing to groundbreaking projects.
          </p>
        </div>
      </section>

      {/* Work Experience Timeline */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Work Experience</h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              Professional journey spanning museums, medical institutions, and cultural organizations.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-primary-500/30"></div>
            
            {workExperience.map((job, index) => (
              <div key={index} className="relative mb-12 md:mb-16">
                <div className={`flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="bg-dark-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-700">
                      <div className="flex items-center gap-2 mb-4">
                        <Briefcase size={20} className="text-primary-400" />
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          job.type === 'museum' ? 'bg-blue-500/20 text-blue-400' :
                          job.type === 'medical' ? 'bg-green-500/20 text-green-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {job.type === 'museum' ? 'Museum' : job.type === 'medical' ? 'Medical' : 'Freelance'}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-white mb-2">{job.role}</h3>
                      <p className="text-lg text-primary-400 mb-2">{job.company}</p>
                      
                      <div className="flex items-center gap-4 text-dark-300 mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span className="text-sm">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span className="text-sm">{job.period}</span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2">
                        {job.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start gap-2 text-dark-200">
                            <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="absolute left-2 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-dark-900 shadow-lg"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <GraduationCap size={24} className="text-primary-400" />
                <h2 className="text-3xl font-bold text-white">Education</h2>
              </div>
              
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="bg-dark-700 p-6 rounded-xl shadow-lg border border-dark-600">
                    <h3 className="text-lg font-semibold text-white mb-2">{edu.degree}</h3>
                    <p className="text-primary-400 mb-2">{edu.institution}</p>
                    <p className="text-dark-300 text-sm mb-2">{edu.period}</p>
                    <p className="text-dark-200 text-sm">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Award size={24} className="text-primary-400" />
                <h2 className="text-3xl font-bold text-white">Certifications</h2>
              </div>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-dark-700 p-4 rounded-xl shadow-lg border border-dark-600 flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-400 rounded-full flex-shrink-0"></div>
                    <span className="text-dark-200">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Collaborations */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users size={24} className="text-primary-400" />
              <h2 className="text-4xl font-bold text-white">Institutional Collaborations</h2>
            </div>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              Trusted partner to leading museums, medical centers, and research institutions worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collaborations.map((collab, index) => (
              <div key={index} className="bg-dark-800 p-6 rounded-xl hover:shadow-xl transition-all duration-300 text-center border border-dark-700">
                <h3 className="text-lg font-semibold text-white mb-2">{collab.name}</h3>
                <p className="text-primary-400 font-medium">{collab.projects} Projects</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;