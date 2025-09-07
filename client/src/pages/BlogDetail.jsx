import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "./blogData";

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <p className="text-center py-20">Blog not found.</p>;

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        {/* Cover Image */}
        {blog.image && (
          <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-96 object-cover" // ✅ increased height
            />
          </div>
        )}

        {/* Title and Date */}
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{blog.title}</h1>
        <p className="text-sm text-gray-400 mb-8">{blog.date}</p>

        {/* Blog Content */}
        <div className="prose max-w-none text-gray-700 whitespace-pre-line">
          {blog.content}
        </div>

        {/* Back Link */}
        <Link
          to="/blogs"
          className="inline-block mt-8 text-purple-600 hover:underline font-medium"
        >
          ← Back to Blogs
        </Link>
      </div>
    </section>
  );
};

export default BlogDetail;
