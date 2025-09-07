import React from "react";
import { User, Code, Award } from "lucide-react";

const About = () => {
  return (
      <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About Me</h2>
              <div className="space-y-6 text-gray-600">
                <p>
                  I’m a passionate full-stack developer who loves creating web applications and digital solutions.  
                  I enjoy turning complex problems into simple, clean, and beautiful designs that deliver real value.
                </p>
                <p>
                  Beyond coding, I enjoy exploring new technologies, experimenting with different projects, 
                  and steadily improving my skills to grow as a developer every day.
                </p>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'Python', 'MongoDB', 'PostgreSQL', 'Git', 'Docker'].map((skill) => (
                    <span key={skill} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Fast Delivery</h4>
                <p className="text-gray-600 text-sm">
                  Quick turnaround times without compromising on quality.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Clean Code</h4>
                <p className="text-gray-600 text-sm">
                  Well-structured, maintainable code following best practices.
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
                <p className="text-gray-600 text-sm">
                  Ongoing support and maintenance for all projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

);
};

export default About;