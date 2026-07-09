import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          {/* TODO: Replace with your actual name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 mb-6">
            Parmar Dhruvil
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-4 font-medium">
            MERN Stack Developer
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Building full-stack applications with expertise in React, Node.js, and MongoDB. 
            Passionate about creating seamless user experiences and solving complex problems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/projects"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View Projects
            </Link>
            <Link
              to="/about"
              className="bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold border-2 border-gray-300 hover:border-gray-400 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
            >
              About Me
            </Link>
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
              <div className="text-gray-600">Projects Built</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="text-3xl font-bold text-purple-600 mb-2">250+</div>
              <div className="text-gray-600">LeetCode Problems</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="text-3xl font-bold text-green-600 mb-2">8.04</div>
              <div className="text-gray-600">CGPA</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
