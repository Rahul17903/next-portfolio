"use client";
import { useState } from "react";

export default function SimpleContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required!");
      return;
    }

    setError("");
    alert("Form submitted successfully (no API)!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-md mt-10 p-6 bg-[#0f172a] border border-[#334155] rounded-xl text-white">
      <h2 className="text-xl font-semibold mb-4 text-[#16f2b3] uppercase">Contact Me</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* NAME */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Your Name</label>
          <input
            type="text"
            className="bg-[#10172d] px-3 py-2 rounded-md border border-[#475569] focus:border-[#16f2b3] outline-none"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* EMAIL */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Your Email</label>
          <input
            type="email"
            className="bg-[#10172d] px-3 py-2 rounded-md border border-[#475569] focus:border-[#16f2b3] outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* MESSAGE */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Your Message</label>
          <textarea
            rows="4"
            className="bg-[#10172d] px-3 py-2 rounded-md border border-[#475569] focus:border-[#16f2b3] outline-none"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          ></textarea>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          className="bg-gradient-to-r from-pink-500 to-violet-600 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
