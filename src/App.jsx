
import { useState, useEffect } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {

  // Load the saved theme or use dark mode by default
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('portfolio-theme')
      return savedTheme === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  // Apply and save the selected theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)

    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Theme still works if storage is unavailable
    }
  }, [theme])

  // Switch between light and dark mode
  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === 'dark' ? 'light' : 'dark'
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />

    </div>
  )
}

export default App
