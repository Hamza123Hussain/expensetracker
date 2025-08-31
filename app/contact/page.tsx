'use client'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 px-4 py-10 sm:px-6 lg:px-8">
      <section className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">Contact Us</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <form className="bg-white p-6 sm:p-8 rounded-2xl shadow-md space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                placeholder="Your message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 resize-none text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white text-base font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info and Map */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Our Office</h2>
              <p className="text-gray-600 leading-relaxed">
                123 Main Street, Suite 400
                <br />
                City, State ZIP
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>

            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-600">info@constructionco.com</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Find Us Here</h3>
              <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm">
                Map Placeholder
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
