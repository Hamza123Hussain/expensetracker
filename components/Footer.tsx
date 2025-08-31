import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white p-4 w-full">
      <div className="sm:flex sm:items-center sm:justify-between bg-white">
        <span className="text-sm sm:text-center text-gray-400">
          © 2025{' '}
          <a href="/" className="hover:underline font-semibold">
            Vantage™
          </a>
          . All Rights Reserved.
        </span>
        <div className="flex mt-4 sm:justify-center sm:mt-0 space-x-6">
          {/* Facebook */}
          <a
            href="#"
            className="text-gray-500 hover:text-blue-600"
            aria-label="Facebook"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12a10 10 0 10-11.63 9.87v-6.99H8.1v-2.88h2.27V9.5c0-2.24 1.33-3.49 3.37-3.49.98 0 2 .18 2 .18v2.2h-1.13c-1.12 0-1.47.7-1.47 1.42v1.7h2.5l-.4 2.88h-2.1v6.99A10 10 0 0022 12z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="#"
            className="text-gray-500 hover:text-pink-500"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.25-.88a.88.88 0 110 1.76.88.88 0 010-1.76z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#"
            className="text-gray-500 hover:text-blue-700"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 01-.02-5zM3 8.98h4v12H3v-12zM9.5 8.98h3.6v1.6h.05c.5-.95 1.72-1.95 3.55-1.95 3.8 0 4.5 2.5 4.5 5.75v6.6h-4v-5.85c0-1.4-.03-3.2-2-3.2-2.02 0-2.33 1.55-2.33 3.1v5.95h-4v-12z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
