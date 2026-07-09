import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Hotel Booking Platform',
      description: 'Full-stack hotel booking platform with admin dashboard for hotel/room management and booking tracking. Features room availability control, real-time booking updates, search, recommendations, and automated email confirmations.',
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Clerk', 'Stripe', 'Cloudinary', 'Nodemailer'],
      features: ['User Auth', 'Room Booking', 'Stripe Payments', 'Admin Panel', 'Availability Toggle'],
      liveLink: 'https://hotel-booking-frotend.vercel.app',
      githubLink: 'https://github.com/Dhruvil0420/',
      icon: '🏨'
    },
    {
      id: 2,
      title: 'Job Portal',
      description: 'Full-stack job application platform connecting job seekers with employers. Includes job postings, company profiles, user profiles, and real-time updates via webhooks.',
      techStack: ['React 19', 'Vite', 'TailwindCSS', 'Clerk', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Sentry'],
      features: ['Job CRUD', 'Company Management', 'Rich Text Editor', 'Error Tracking (Sentry)'],
      liveLink: 'https://job-protal-new-client.vercel.app/',
      githubLink: 'https://github.com/Dhruvil0420/',
      icon: '💼'
    },
    {
      id: 3,
      title: 'Food Delivery App',
      description: 'MERN stack food delivery app where users browse food, add to cart, and checkout with secure payments. Includes a dedicated admin panel to manage food items and orders.',
      techStack: ['React.js', 'CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcryptjs', 'Stripe', 'Cloudinary'],
      features: ['Cart System', 'JWT Auth', 'Stripe Payments', 'Order Tracking', 'Admin Panel'],
      liveLink: 'https://food-del-frontend-ten.vercel.app',
      githubLink: 'https://github.com/Dhruvil0420/',
      icon: '🍔'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 mb-4">
            My Projects
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Full-stack applications built with MERN stack, featuring real-world functionality and modern design patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-6 flex flex-col border border-gray-100 transform hover:-translate-y-3 hover:scale-105 group"
            >
              {/* Project Icon */}
              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-4 text-3xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-4 flex-grow">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                  Key Features:
                </h4>
                <ul className="space-y-1">
                  {project.features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-2"></span>
                  Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 px-3 py-1 rounded-full text-xs font-medium border border-blue-200 hover:border-purple-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex space-x-3 mt-auto">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-purple-700 transition-all text-center shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                  </svg>
                  Live Demo
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all text-center flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Projects
