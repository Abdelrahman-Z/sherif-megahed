import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Download, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    project: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    emailjs
      .send('service_w46x9sd', 'template_phhs742', formData , {
        publicKey: 'JdlPeUbHkF39eawVM',
        
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sherifmedhat2010@gmail.com",
      href: "mailto:sherifmedhat2010@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+20 10 15841131",
      href: "https://wa.me/+201015841131?text=Hello, I would like to inquire about your services."
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Boston, MA, USA",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/in/alexmorgan3d",
      color: "hover:text-blue-600"
    },
    {
      name: "ArtStation",
      icon: ExternalLink,
      href: "https://artstation.com/alexmorgan3d",
      color: "hover:text-blue-500"
    },
    {
      name: "Behance",
      icon: ExternalLink,
      href: "https://behance.net/alexmorgan3d",
      color: "hover:text-purple-600"
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's <span className="text-primary-400">Collaborate</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Ready to bring your vision to life? Whether it's a museum exhibition, medical visualization,
            or scientific project, let's discuss how we can work together.
          </p>
        </div>
      </section>

      <div className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Start a Project</h2>
                <p className="text-lg text-dark-300">
                  Tell me about your project requirements and I'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-200 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-white placeholder-dark-400"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-200 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-white placeholder-dark-400"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-dark-200 mb-2">
                      Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-white placeholder-dark-400"
                      placeholder="Museum, Hospital, University..."
                    />
                  </div>
                  <div>
                    <label htmlFor="project" className="block text-sm font-medium text-dark-200 mb-2">
                      Project Type
                    </label>
                    <select
                      id="project"
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-white"
                    >
                      <option value="">Select project type</option>
                      <option value="museum">Museum & Heritage</option>
                      <option value="medical">Medical Visualization</option>
                      <option value="scientific">Scientific Animation</option>
                      <option value="ar-vr">AR/VR Experience</option>
                      <option value="consultation">Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-200 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-white placeholder-dark-400"
                    placeholder="Describe your project requirements, timeline, and any specific technical needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`w-full py-4 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                    isSubmitted 
                      ? 'bg-green-600 text-white cursor-not-allowed' 
                      : 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg'
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle size={20} />
                      Message Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Get in Touch</h2>
                <p className="text-lg text-dark-300 mb-8">
                  Prefer to reach out directly? Use any of the contact methods below or connect
                  with me on professional networks.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-dark-800 transition-colors duration-200 group"
                  >
                    <div className="bg-primary-500/20 p-3 rounded-lg group-hover:bg-primary-500/30 transition-colors duration-200">
                      <info.icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm text-dark-400 mb-1">{info.label}</p>
                      <p className="text-lg font-medium text-white">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold text-white mb-6">Professional Networks</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 bg-dark-800 hover:bg-dark-700 rounded-xl transition-all duration-200 ${social.color} group border border-dark-700`}
                    >
                      <social.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Resume Download */}
              <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700">
                <h3 className="text-lg font-semibold text-white mb-3">Professional Resume</h3>
                <p className="text-dark-300 mb-4">
                  Download my complete professional resume with detailed experience and project portfolio.
                </p>
                <button className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200">
                  <Download size={20} />
                  Download Resume (PDF)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Response Time Promise */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Professional Response Guarantee
          </h2>
          <p className="text-xl text-primary-50">
            All project inquiries receive a detailed response within 24 hours.
            For urgent requests, I'm available for immediate consultation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;