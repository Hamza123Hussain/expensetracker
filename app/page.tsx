'use client'
import React from 'react'
import Projects from '@/components/Carosuel/Projects'

const HomePage = () => {
  return (
    <main className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/crane-construction-site-industry.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Building the Future with Excellence
          </h1>
          <p className="text-lg sm:text-xl">
            Leading construction services for residential, commercial, and
            interior projects.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10">
          Who We Are
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 text-lg text-gray-700 leading-relaxed">
            <p className="mb-4">
              We are a forward-thinking construction company, dedicated to
              providing top-tier services in residential, commercial, and
              interior construction. With years of experience, we specialize in
              creating innovative spaces that combine functionality with
              aesthetic appeal.
            </p>
            <p>
              Our team of experts ensures the highest level of quality and
              craftsmanship in every project we undertake. From the initial
              concept to the final handover, we are committed to exceeding our
              clients' expectations.
            </p>
          </div>
          <div className="w-full md:w-1/2">
            <img
              src="/crane-construction-site-industry.jpg"
              alt="Construction Team"
              className="w-full h-72 sm:h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="px-4 py-16 bg-white">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10">
          Our Projects
        </h2>
        <Projects />
      </section>

      {/* Contact Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="mb-6 text-lg">
            Have a project in mind? Let's discuss how we can help make it a
            reality.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  )
}

export default HomePage
