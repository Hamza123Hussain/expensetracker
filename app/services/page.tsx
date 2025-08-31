'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { services } from '@/utils/Array/Services'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 px-4 py-10 sm:px-6 lg:px-8">
      <section className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <div className="relative w-full h-48 sm:h-56 md:h-48">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}
