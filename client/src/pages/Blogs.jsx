import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { blogs } from "./blogData";

const Blogs = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Reflections & Writings</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Thoughts on life, money, and human behavior — exploring meaning in the modern world.
          </p>  
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8 auto-rows-fr">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition duration-500 bg-white"
            >
              {/* Blog Image */}
              <div className="relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover rounded-t-2xl transform group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-4 left-4 text-xs font-medium text-white bg-purple-600/90 px-3 py-1 rounded-full">
                  {blog.date}
                </span>
              </div>

              {/* Content below image */}
              <div className="p-6 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>
                <Link
                  to={`/blogs/${blog.id}`}
                  className="mt-auto inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
