
import {
  Code2,
  Mail,
  GraduationCap,
  ArrowUp,
} from 'lucide-react'

function Footer() {

  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 lg:px-12 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Footer Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8">

          {/* Branding */}
          <div>

            <a
              href="#home"
              className="text-2xl font-bold tracking-tight"
            >
              JP<span className="text-blue-400">.</span>
            </a>

            <p className="text-sm text-slate-400 mt-2">
              Computer Science Student & Aspiring Developer
            </p>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 text-slate-400">

            <a
              href="https://github.com/julpontanares-byte"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="hover:text-blue-400 transition-colors"
            >
              <Code2 size={22} />
            </a>

            <a
              href="mailto:pontanaresjuliet41@gmail.com"
              aria-label="Personal Email"
              title="Personal Email"
              className="hover:text-blue-400 transition-colors"
            >
              <Mail size={22} />
            </a>

            <a
              href="mailto:julpontanares@my.cspc.edu.ph"
              aria-label="Institutional Email"
              title="CSPC Email"
              className="hover:text-blue-400 transition-colors"
            >
              <GraduationCap size={24} />
            </a>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-800 pt-6 flex items-center justify-between gap-4">

          <div>

            <p className="text-sm text-slate-400">
              © {currentYear} Juliet S. Pontanares.
              All rights reserved.
            </p>

            <p className="text-xs text-slate-500 mt-2">
              Designed and developed with React & Tailwind CSS.
            </p>

          </div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="shrink-0 p-3 border border-slate-800 rounded-lg text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-colors cursor-pointer"
          >
            <ArrowUp size={20} />
          </button>

        </div>

      </div>

    </footer>
  )
}

export default Footer
