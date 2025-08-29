import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const hasSubmittedRef = useRef(false);

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 text-black p-6 md:p-12 overflow-hidden">
      {/* Animated Background SVG */}
      <div className="absolute inset-0 -z-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="#dbeafe"
            d="M0,192L60,170.7C120,149,240,107,360,90.7C480,75,600,85,720,106.7C840,128,960,160,1080,176C1200,192,1320,192,1380,192L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center space-y-6"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          I make <span className="text-blue-600">AI</span> make sense.
        </h1>
        <p className="text-xl md:text-2xl text-gray-700">
          Smart, simple AI implementation for nonprofits and small businesses. Turn complex tools
          into workflows that save time and raise revenue.
        </p>
        <a
          href="#contact"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-2xl text-lg font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Book a Free 30-Min AI Audit
        </a>
      </motion.section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto mt-20 text-center space-y-6">
        <h2 className="text-3xl font-bold">Hi, I'm Ryan 👋</h2>
        <div className="flex flex-col items-center gap-4">
          <img
            src="/profile.jpg"
            alt="Ryan Uhler headshot"
            className="w-32 max-w-xs rounded-full shadow-md border-4 border-blue-200 object-cover"
          />
          <p className="text-lg text-gray-700 max-w-2xl">
            I’ve spent the last 9 years leading digital fundraising and marketing at a major
            nonprofit food bank. Now, I help mission-driven teams integrate AI in a way that's clear,
            ethical, and effective — without the overwhelm.
          </p>
          <p className="text-blue-600 text-xl font-medium">
            (Creating easy-to-use, customized solutions that save you time and raise revenue)
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-5xl mx-auto mt-20 space-y-12 text-center">
        <h2 className="text-3xl font-bold">What I Can Do For You</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Whether you need quick wins or full-scale automation, I’ve got a simple solution that fits
          your team, your tech, and your goals.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div whileHover={{ scale: 1.03 }} className="bg-white p-6 rounded-2xl shadow-md border">
            <h3 className="text-xl font-semibold mb-2">🧠 AI Workflow Audit</h3>
            <p className="text-gray-700">
              Get a personalized map of where AI can save you time and boost results. Includes a
              Loom walkthrough and Notion summary.
            </p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} className="bg-white p-6 rounded-2xl shadow-md border">
            <h3 className="text-xl font-semibold mb-2">⚙️ Custom AI Implementation</h3>
            <p className="text-gray-700">
              From GPT tools to automation pipelines — I’ll build what works, integrate it smoothly,
              and teach your team to use it.
            </p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} className="bg-white p-6 rounded-2xl shadow-md border">
            <h3 className="text-xl font-semibold mb-2">🔁 Ongoing AI Support</h3>
            <p className="text-gray-700">
              Keep your workflows fresh and growing with monthly updates, new ideas, and continuous
              tuning support.
            </p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} className="bg-white p-6 rounded-2xl shadow-md border">
            <h3 className="text-xl font-semibold mb-2">✍️ Workshops + Training</h3>
            <p className="text-gray-700">
              Live or recorded training sessions tailored to your team’s comfort level and
              mission-driven needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact / Booking Section */}
      <section className="bg-gray-100 py-20" id="contact">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center">Get In Touch</h2>
          <p className="mt-4 text-lg text-gray-700 text-center">
            Have a project in mind or just want to chat about AI? Send me a message below.
          </p>

          {/* Hidden iframe keeps you on-page after Google Forms submission */}
          <iframe
            name="gf_hidden_iframe"
            style={{ display: "none" }}
            onLoad={() => {
              // Avoid firing on initial mount; only react after a submit.
              if (hasSubmittedRef.current) setSubmitted(true);
            }}
            title="hidden-form-target"
          />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="mt-8 rounded-xl bg-green-50 border border-green-200 p-6 text-center"
            >
              <h3 className="text-2xl font-semibold text-green-800">Thank you!</h3>
              <p className="mt-2 text-green-700">
                Your message has been sent. I’ll get back to you shortly.
              </p>
            </motion.div>
          ) : (
            <form
              action="https://docs.google.com/forms/d/e/1FAIpQLScU_dyMTL6Z21B-slBSxD8m5hjvKCxS2euXD0lYxgwxJbOF9w/formResponse"
              method="POST"
              target="gf_hidden_iframe" /* submit to hidden iframe to stay on-page */
              className="space-y-4 text-left mt-8"
              onSubmit={() => {
                hasSubmittedRef.current = true; // mark that a submit happened
              }}
            >
              <label className="block">
                <span className="sr-only">Your name</span>
                <input
                  type="text"
                  name="entry.1860669469" /* Your Name (correct entry id) */
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </label>

              <label className="block">
                <span className="sr-only">Your email address</span>
                <input
                  type="email"
                  name="entry.1910815322" /* Your Email (correct entry id) */
                  placeholder="Your email address"
                  autoComplete="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </label>

              <label className="block">
                <span className="sr-only">Your message</span>
                <textarea
                  name="entry.495162937" /* Message (correct entry id) */
                  placeholder="Your message"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </label>

              {/* Optional honeypot to deter bots */}
              <input
                type="text"
                name="entry.anti_bot"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <button
                type="submit"
                className="w-full bg-black text-white py-3 px-6 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
              >
                Send Message
              </button>
            </form>
          )}

          {/* Calendly alternative */}
          <div className="text-center mt-6">
            <a
              href="https://calendly.com/rruhler/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 font-medium hover:underline"
            >
              Or schedule a 30-minute call →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
