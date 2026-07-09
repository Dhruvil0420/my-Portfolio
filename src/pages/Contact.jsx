import React from 'react'

const Contact = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly chat!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Email Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              📧
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
            <a
              href="mailto:dhruvilparmar1819@gmail.com"
              className="text-gray-600 hover:text-blue-600 transition-colors text-lg"
            >
              dhruvilparmar1819@gmail.com
            </a>
          </div>

          {/* LinkedIn Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              💼
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/dhruvil-parmar-964b80346/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors text-lg"
            >
              dhruvil-parmar-964b80346
            </a>
          </div>

          {/* GitHub Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              💻
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">GitHub</h3>
            <a
              href="https://github.com/Dhruvil0420/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors text-lg"
            >
              Dhruvil0420
            </a>
          </div>

          {/* LeetCode Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              🔥
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">LeetCode</h3>
            <a
              href="https://leetcode.com/u/Dhruvilparmar20/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors text-lg"
            >
              Dhruvilparmar20
            </a>
          </div>

          {/* Location Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              📍
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Location</h3>
            <p className="text-gray-600 text-lg">
              Gujarat, India
            </p>
          </div>

          {/* Education Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-lg">
              🎓
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Education</h3>
            <p className="text-gray-600 text-lg">
              Government Engineering College, Bharuch
            </p>
            <p className="text-gray-500 text-sm mt-1">
              CGPA: 8.04/10.0
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-gray-100 mb-6">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <a
              href="mailto:dhruvilparmar1819@gmail.com"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Send Me a Message
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
