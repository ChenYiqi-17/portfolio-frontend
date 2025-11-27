import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            {/* Status */}
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-celadon-500 rounded-full animate-pulse"></span>
              <span className="text-sm text-ink-500">Available for new projects</span>
            </div>

            {/* Main Title */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-ink-900 leading-tight tracking-wide">
              Crafting Digital
              <span className="block text-ink-500">Experiences</span>
            </h1>
            <div className="decorative-line mt-8"></div>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-ink-500 leading-relaxed max-w-xl mt-8">
              Full-stack developer with a passion for creating elegant,
              user-centered web applications with clean code and thoughtful design.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link to="/projects" className="btn-primary text-center">
                View Projects
              </Link>
              <Link to="/contact" className="btn-secondary text-center">
                Get in Touch
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-ink-200/50">
              <span className="text-xs text-ink-400 tracking-widest uppercase">Connect</span>
              <div className="flex gap-4">
                <a href="#" className="text-ink-400 hover:text-ink-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" className="text-ink-400 hover:text-ink-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-ink-400 hover:text-ink-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-paper-50 border-t border-ink-200/30">
        <div className="max-w-6xl mx-auto px-6">
          {/* Title */}
          <div className="text-center mb-16">
            <span className="text-xs text-ink-400 tracking-[0.3em] uppercase">Expertise</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-800 mt-4">
              Skills & Technologies
            </h2>
            <div className="decorative-line-center mt-6"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'React', category: 'Frontend' },
              { name: 'Node.js', category: 'Backend' },
              { name: 'MongoDB', category: 'Database' },
              { name: 'TypeScript', category: 'Language' },
              { name: 'Tailwind', category: 'Styling' },
              { name: 'Express', category: 'Framework' },
              { name: 'Git', category: 'Tools' },
              { name: 'REST API', category: 'Integration' },
            ].map((skill, index) => (
              <div
                key={index}
                className="group p-5 bg-paper-100 border border-ink-200/30 hover:border-ink-300 transition-all duration-300"
              >
                <span className="text-xs text-ink-400 tracking-wider">{skill.category}</span>
                <h3 className="font-medium text-ink-800 mt-1">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-paper-100 border-t border-ink-200/30">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="text-xs text-ink-400 tracking-[0.3em] uppercase">Collaboration</span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-800 mt-4">
            Let's Work Together
          </h2>
          <div className="decorative-line-center mt-6"></div>
          <p className="text-ink-500 text-lg mt-8 leading-relaxed max-w-xl mx-auto">
            Whether you have a project in mind or just want to chat about possibilities,
            I'd love to hear from you.
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-ink-800 text-paper-100 font-medium tracking-wide hover:bg-ink-900 transition-all duration-300 group"
            >
              <span>Start a Conversation</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
