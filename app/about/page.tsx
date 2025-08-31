'use client'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-800 px-4 sm:px-6 lg:px-8 py-12">
      <section className="max-w-6xl mx-auto space-y-20">
        {/* Page Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-gray-900">
          About Us
        </h1>

        {/* Company Overview */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-md">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-gray-800">
            Who We Are
          </h2>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Vantage is a well-known construction company with the technical and
            project management expertise to take on a wide variety of projects.
            Founded in 2017, we have evolved into a strong construction and
            development company with a proven track record. We’ve successfully
            completed numerous projects on time.
            <br />
            <br />
            Our clients appreciate our ability to adapt to their business needs
            and information flow, allowing us to offer value and service at any
            point in the project lifecycle.
          </p>
        </div>

        {/* CEO Message */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-md">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-800">
            Message from Our CEO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* CEO Image */}
            <div className="relative w-full h-64 md:h-full rounded-xl overflow-hidden shadow-md">
              <Image
                src="/placeholder-ceo.jpg"
                alt="CEO"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* CEO Text */}
            <div className="md:col-span-2 text-gray-600 text-base sm:text-lg leading-relaxed">
              Mr. Aziz ur Rehman, our CEO, is a retired Captain of the Pakistan
              Army. A Civil Engineering graduate from NUST (2003), he has worked
              on diverse civil engineering projects, including:
              <ul className="list-disc list-inside mt-2 ml-2">
                <li>Dualization of railway tracks</li>
                <li>Road infrastructure projects</li>
                <li>Tunneling and building construction</li>
              </ul>
              <br />
              After retirement, he transitioned into the private sector, serving
              as Project Manager at Taameer Associates (2008–2011), a leading
              construction company. Later, he worked as a Project Engineer at
              Defense Housing Authority (2012–2017), managing large-scale
              residential projects.
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
