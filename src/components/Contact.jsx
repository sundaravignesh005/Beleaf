// src/components/Contact.jsx
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#7B4DFF] via-[#5A4AE3] to-[#2D2A86] px-6">
      <div className="w-full max-w-3xl text-center text-white">
        {/* Top label */}
        <p className="text-sm tracking-widest opacity-80 mb-4">
          GET IN TOUCH
        </p>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold mb-12">
          Ask anything from anywhere!
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name + Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="text-left">
              <label className="text-sm opacity-80">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g. Jhon"
                className="w-full mt-2 px-5 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-white/40"
                required
              />
            </div>

            <div className="text-left">
              <label className="text-sm opacity-80">Email address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="info@"
                className="w-full mt-2 px-5 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-white/40"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div className="text-left">
            <label className="text-sm opacity-80">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Let us know"
              className="w-full mt-2 px-5 py-4 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-white/40 resize-none"
              required
            />
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="mx-auto flex items-center gap-2 bg-black px-8 py-3 rounded-md text-sm font-semibold hover:bg-black/80 transition"
            >
              ⚡ SUBMIT
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
