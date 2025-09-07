import React, { useState } from "react";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // For success/error message

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("https://formspree.io/f/mqadwqqp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus("Message sent! 🚀");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Oops! Something went wrong.");
      }
    } catch (error) {
      setStatus("Oops! Something went wrong.");
    }

    setTimeout(() => setStatus(""), 5000); // Remove message after 5 seconds
  };

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Me</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Let’s connect! Whether you have a project in mind or just want to say
            hi, drop me a message.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-blue-500" />
                <span>anishkandel000@gmail.com</span>
              </div>
            </div>
            <div className="bg-green-50 p-6 rounded-xl shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="w-5 h-5 text-green-500" />
                <span>+977-9825153065</span>
              </div>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Find me on</h4>
              <div className="flex items-center gap-4 mt-2">
                <a
                  href="https://github.com/AK-YT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-gray-200 rounded-lg px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-white/20 transition"
                >
                  <Github className="w-5 h-5" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/anish-kandel-b55762346/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-gray-200 rounded-lg px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-white/20 transition"
                >
                  <Linkedin className="w-5 h-5" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
          >
            <div>
              <label className="block text-gray-700 font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg transition"
            >
              Send Message <Send className="w-5 h-5" />
            </button>

            {status && (
              <p className="mt-4 text-center text-green-600 font-medium">{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
