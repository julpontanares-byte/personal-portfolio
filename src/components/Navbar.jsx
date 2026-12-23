
import { useState, useEffect } from 'react'

import {
  Menu,
  X,
  Code2,
  Sun,
  Moon,
} from 'lucide-react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

function Navbar({ theme, toggleTheme }) {

  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const isDark = theme === 'dark'

  // Detect the current section while scrolling
  useEffect(() => {

    const handleScroll = () => {

      const scrollPosition = window.scrollY + 120

      const sections = links
        .map((link) =>
          document.getElementById(link.href.substring(1))
        )
        .filter(Boolean)

      // Highlight Contact when reaching the bottom
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5

      if (isAtBottom) {
        setActiveSection('contact')
        return
      }

      // Find the currently visible section
      let currentSection = 'home'

      for (const section of sections) {

        if (scrollPosition >= section.offsetTop) {
          currentSection = section.id
        }

      }

      setActiveSection(currentSection)

    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }

  }, [])

  // Handle navigation clicks
  const handleNavigation = (href) => {
    setActiveSection(href.substring(1))
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">

      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavigation('#home')}
          className="text-2xl font-bold tracking-tight shrink-0"
        >
          JP<span className="text-blue-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden min-[900px]:flex items-center gap-5 xl:gap-8">

          {links.map((link) => {

            const isActive =
              activeSection === link.href.substring(1)

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-sm transition-colors duration-300 ${
                  isActive
                    ? 'text-blue-400 font-semibold'
                    : 'text-slate-400 hover:text-blue-400'
                }`}
              >

                {link.name}

                {/* Active Underline */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-blue-400 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />

              </a>
            )

          })}

        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
            title={
              isDark
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
            className="flex items-center justify-center w-10 h-10 border border-slate-700 rounded-lg text-slate-300 hover:text-blue-400 hover:border-blue-400 transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>

          {/* Desktop GitHub */}
          <a
            href="https://github.com/julpontanares-byte"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-[900px]:flex items-center gap-2 border border-slate-700 px-4 py-2 rounded-lg hover:border-blue-400 hover:text-blue-400 transition-colors"
          >
            <Code2 size={18} />
            <span className="text-sm">GitHub</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="min-[900px]:hidden text-slate-300 cursor-pointer"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="min-[900px]:hidden bg-slate-950 border-t border-slate-800 px-6 py-6 flex flex-col gap-2"
        >

          {links.map((link) => {

            const isActive =
              activeSection === link.href.substring(1)

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-4 py-3 rounded-lg border-l-2 transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-400/10 text-blue-400 border-blue-400 font-semibold'
                    : 'text-slate-300 border-transparent hover:text-blue-400 hover:bg-blue-400/5'
                }`}
              >
                {link.name}
              </a>
            )

          })}

          {/* Mobile GitHub */}
          <a
            href="https://github.com/julpontanares-byte"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors border-t border-slate-800 px-4 pt-5 mt-3"
          >
            <Code2 size={20} />
            GitHub
          </a>

        </div>
      )}

    </header>
  )
}

export default Navbar
