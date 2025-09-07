import React from "react";
import { FolderGit2, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "MERN LMS Platform",
    description:
      "A complete online learning platform with user authentication, course management, and admin controls. Built using the MERN stack for full-stack efficiency.",
    link: "https://github.com/AK-YT/gyanspacefinal",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&auto=format&fit=crop&q=60",
  },
  {
    title: "News Portal",
    description:
      "A modern, full-stack news platform showing latest articles, trending stories, and categories with dynamic content and smooth user experience.",
    link: "https://github.com/AK-YT/NewsPortal",
    image: "https://images.unsplash.com/photo-1583932334951-9a74f88ea6aa?w=600&auto=format&fit=crop&q=60",
  },
  {
    title: "E-Commerce Store",
    description:
      "An intuitive online shopping platform featuring product listings, a dynamic cart, payment integration, and a user-friendly admin dashboard.",
    link: "https://github.com/AK-YT/EcommerceStore",
    image: "https://plus.unsplash.com/premium_photo-1681488262364-8aeb1b6aac56?w=600&auto=format&fit=crop&q=60",
  },
];

const Portfolio = () => {
  return (
    <section className="pt-20 pb-24 bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Projects that reflect my journey as a developer — solving problems, creating experiences, and continuously learning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <FolderGit2 className="w-6 h-6 text-purple-600" />
                  <span className="text-purple-600 font-medium text-sm">Project</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm flex-1">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-700 transition"
                >
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;