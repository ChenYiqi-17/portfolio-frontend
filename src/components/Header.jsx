import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-paper-50/90 backdrop-blur-md border-b border-ink-200/30">
      <div className="max-w-6xl mx-auto px-6">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="w-9 h-9 border-2 border-ink-800 flex items-center justify-center transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
              <span className="font-serif text-base font-bold text-ink-800 transform -rotate-45 group-hover:rotate-0 transition-transform duration-500">
                Z
              </span>
            </div>
            <span className="hidden sm:block font-serif text-lg font-semibold text-ink-800 tracking-wider">
              Portfolio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-300
                  ${isActive(link.path)
                    ? 'text-ink-900'
                    : 'text-ink-500 hover:text-ink-800'
                  }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-vermilion-500 transition-all duration-300
                  ${isActive(link.path) ? 'w-full' : 'w-0 hover:w-full'}`}
                />
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  className="hidden sm:block text-sm text-ink-500 hover:text-ink-800 font-medium transition-colors"
                >
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="hidden sm:block text-sm text-ink-400 hover:text-vermilion-600 font-medium transition-colors"
                >
                  Logout
                </button>
                <div className="w-8 h-8 border border-ink-300 flex items-center justify-center text-ink-700 text-sm font-serif font-semibold">
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:block text-sm text-ink-500 hover:text-ink-800 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-ink-800 text-paper-100 text-sm font-medium tracking-wide hover:bg-ink-900 transition-colors"
                >
                  Register
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-ink-600 hover:text-ink-900 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-ink-200/30">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-sm transition-colors
                    ${isActive(link.path)
                      ? 'text-ink-900 bg-paper-200 border-l-2 border-vermilion-500'
                      : 'text-ink-600 hover:bg-paper-100'
                    }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Auth Links */}
              <div className="mt-4 pt-4 border-t border-ink-200/30 flex gap-4 px-4">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-ink-600 font-medium"
                    >
                      Admin
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="text-sm text-vermilion-600 font-medium"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-ink-600 font-medium"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-ink-800 font-medium"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
