import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Name */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold text-white hover:text-blue-100 transition-colors animate-pulse">
              Dhruvil
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-blue-100 font-medium transition-all hover:scale-110 transform">
              Home
            </Link>
            <Link to="/about" className="text-white hover:text-blue-100 font-medium transition-all hover:scale-110 transform">
              About
            </Link>
            <Link to="/projects" className="text-white hover:text-blue-100 font-medium transition-all hover:scale-110 transform">
              Projects
            </Link>
            <Link to="/contact" className="text-white hover:text-blue-100 font-medium transition-all hover:scale-110 transform">
              Contact Me
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blue-100 focus:outline-none transition-transform hover:scale-110"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                className="text-white hover:text-blue-100 font-medium py-2 transition-all hover:translate-x-2"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-white hover:text-blue-100 font-medium py-2 transition-all hover:translate-x-2"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/projects"
                className="text-white hover:text-blue-100 font-medium py-2 transition-all hover:translate-x-2"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/contact"
                className="text-white hover:text-blue-100 font-medium py-2 transition-all hover:translate-x-2"
                onClick={() => setIsOpen(false)}
              >
                Contact Me
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
