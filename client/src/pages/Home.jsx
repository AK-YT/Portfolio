import React, { useState, useEffect } from "react";
import { ArrowRight, CheckCircle, Monitor, Server, Database, Code, Sparkles, Globe, Github, Linkedin, Mail, Download } from "lucide-react";
import { Link } from "react-router-dom";
import About from "./About";
import Portfolio from "./Portfolio";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSkill, setCurrentSkill] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const skills = ['Frontend', 'Backend', 'Database'];
  const colors = ['text-blue-500', 'text-green-500', 'text-purple-500'];

  return (
    <div className="bg-gradient-to-br from-orange-50 via-white to-blue-50 min-h-screen relative overflow-hidden">

      {/* Hero Section */}
      <section className="relative pt-10 pb-32 px-6">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Hero Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-purple-100/20 backdrop-blur-sm border border-purple-200/30 px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                <span className="text-gray-900 font-medium text-sm">Available for Work</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl lg:text-6xl font-black text-gray-900 leading-tight">
                Hi, I'm <span className="text-purple-600">Anish</span>
              </h1>
              <div className="flex items-center gap-2 text-2xl lg:text-3xl font-bold text-gray-700">
                <span>Full Stack</span>
                <span className={`${colors[currentSkill]} transition-colors duration-500`}>{skills[currentSkill]}</span>
                <span>Developer</span>
              </div>
            </div>

            <p className="text-gray-600 text-xl leading-relaxed max-w-lg">
              I craft digital experiences that blend beautiful design with powerful functionality. 
              Let's build something <span className="text-purple-600 font-semibold">extraordinary</span> together.
            </p>

            <div className="flex flex-wrap gap-4">
              {/* View My Work */}
              <Link
                to="/portfolio"
                className="group bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-purple-700 transition-all duration-300 flex items-center gap-3 shadow-lg hover:scale-105"
              >
                <span>View My Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Download CV */}
              <a
                href="https://drive.google.com/file/d/1QkzyfbDQGrCcHoPNG_zs_aGMg0UWLM75/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-2 border-purple-500 text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-all duration-300 flex items-center gap-2"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 inline ml-1" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/AK-YT"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-gray-200 rounded-xl flex items-center justify-center text-gray-700 hover:text-purple-600 hover:bg-white/20 transition-all duration-300 hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/anish-kandel-b55762346/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-gray-200 rounded-xl flex items-center justify-center text-gray-700 hover:text-purple-600 hover:bg-white/20 transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:anishkandel000@gmail.com"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-gray-200 rounded-xl flex items-center justify-center text-gray-700 hover:text-purple-600 hover:bg-white/20 transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className={`relative transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1580983559367-0dc2f8934365?q=80&w=1170&auto=format&fit=crop"
                alt="Anish Kandel"
                className="relative w-full max-w-lg rounded-3xl object-cover mx-auto shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-purple-200 rounded-xl flex items-center justify-center shadow-lg animate-bounce">
                <Code className="w-6 h-6 text-purple-600" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-blue-200 rounded-xl flex items-center justify-center shadow-lg animate-bounce" style={{animationDelay: '1s'}}>
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Turning Ideas Into <span className="text-purple-600">Digital Reality</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              I specialize in creating end-to-end web solutions that are fast, scalable, and user-friendly. 
              From concept to deployment, I've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{
              icon: Monitor,
              title: "Frontend Development",
              description: "Creating stunning, responsive interfaces that users love to interact with.",
              skills: ["React", "Tailwind CSS & Framer Motion", "JavaScript, HTML & CSS"],
              bgColor: "bg-blue-50",
              borderColor: "border-blue-100"
            },{
              icon: Server,
              title: "Backend Development",
              description: "Building robust APIs and server architecture that scales with your needs.",
              skills: ["Node.js & Express", "REST & GraphQL APIs", "Authentication & Security"],
              bgColor: "bg-green-50",
              borderColor: "border-green-100"
            },{
              icon: Database,
              title: "Database Management",
              description: "Designing efficient data structures and optimizing database performance.",
              skills: ["MongoDB & PostgreSQL", "Data Modeling", "Optimization"],
              bgColor: "bg-purple-50",
              borderColor: "border-purple-100"
            }].map((service, i) => (
              <div key={i} className={`p-8 rounded-2xl border ${service.borderColor} ${service.bgColor} shadow-lg hover:shadow-2xl transition`}>
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-gray-700" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.skills.map((skill, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gray-50">
        <About />
      </section>

      {/* Portfolio Section */}
      <section className="py-24">
        <Portfolio />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        &copy; 2025 Anish Kandel. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
