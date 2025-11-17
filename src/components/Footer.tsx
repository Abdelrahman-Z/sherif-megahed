import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Experience", path: "/experience" },
        { name: "Contact", path: "/contact" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Museum Visualization", path: "/services" },
        { name: "Medical Modeling", path: "/services" },
        { name: "3D Rendering", path: "/services" },
        { name: "AR/VR Content", path: "/services" }
      ]
    },
    {
      title: "Specializations",
      links: [
        { name: "Artifact Digitization", path: "/projects" },
        { name: "Scientific Animation", path: "/projects" },
        { name: "Heritage Reconstruction", path: "/projects" },
        { name: "Medical Education", path: "/projects" }
      ]
    }
  ];

  const socialLinks = [
    {
      name: "Email",
      icon: Mail,
      href: "mailto:alex.morgan@3dvisualist.com",
      color: "hover:text-primary-400"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/in/alexmorgan3d",
      color: "hover:text-blue-400"
    },
    {
      name: "ArtStation",
      icon: ExternalLink,
      href: "https://artstation.com/alexmorgan3d",
      color: "hover:text-blue-400"
    }
  ];

  return (
    <footer className="bg-dark-900 text-white border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Sherif Megahed</h3>
            <p className="text-dark-400 mb-6 leading-relaxed">
              Professional 3D visualization specialist creating compelling digital experiences
              for museums, medical institutions, and research organizations.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 bg-dark-800 hover:bg-dark-700 rounded-lg transition-all duration-200 ${social.color} border border-dark-700`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-dark-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-dark-400 text-sm">
              © {currentYear} Sherif Megahed. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-dark-400 text-sm">
              <Link to="/contact" className="hover:text-primary-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-primary-400 transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
            <p className="text-dark-400 text-sm flex items-center gap-1">
              Made with <Heart size={16} className="text-red-400" /> for science & culture
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;