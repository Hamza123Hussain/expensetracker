import React, { useState, useEffect } from 'react'

const Projects = () => {
  const slides = [
    '/Picture1.png',
    '/Picture2.png',
    '/Picture12.jpg',
    '/Picture16.jpg',
    '/Picture21.jpg',
    '/Picture32.jpg',
    '/Picture40.jpg',
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  useEffect(() => {
    const interval = setInterval(goToNext, 4000)
    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="relative h-64 sm:h-80 md:h-[28rem] overflow-hidden rounded-xl shadow-md">
        {slides.map((src, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Prev Button */}
      <button
        onClick={goToPrev}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 bg-white/50 hover:bg-white text-gray-700 rounded-full p-2 shadow"
        aria-label="Previous Slide"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={goToNext}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 bg-white/50 hover:bg-white text-gray-700 rounded-full p-2 shadow"
        aria-label="Next Slide"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default Projects
