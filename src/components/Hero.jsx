
import {
  ArrowUpRight,
  FileText,
  Code2,
  Mail,
  GraduationCap,
} from 'lucide-react'

import { motion } from 'motion/react'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 min-[900px]:grid-cols-[1.3fr_0.7fr] gap-8 min-[900px]:gap-10 xl:gap-16 items-center">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="min-w-0 order-2 min-[900px]:order-1"
        >

          <p className="text-blue-400 uppercase tracking-[0.25em] text-sm font-medium mb-6">
            Hello, I'm
          </p>

          <h1 className="text-[clamp(2rem,6.5vw,3.5rem)] min-[900px]:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
            Juliet S.
            <br className="hidden min-[900px]:block" />
            {' '}
            Pontanares<span className="text-blue-400">.</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-slate-300 mt-6 leading-relaxed">
            Computer Science Student & Aspiring Software Developer
          </h2>

          <p className="text-slate-400 leading-relaxed mt-6 max-w-xl">
            Passionate about building practical software solutions,
            exploring artificial intelligence, and creating meaningful
            digital experiences through technology.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="inline-flex justify-center items-center gap-2 bg-blue-400 text-slate-950 px-5 xl:px-6 py-3 rounded-lg font-semibold hover:bg-blue-300 transition-colors"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`${import.meta.env.BASE_URL}Vita_Pontanares.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 border border-slate-700 px-5 xl:px-6 py-3 rounded-lg text-slate-300 hover:border-blue-400 hover:text-blue-400 transition-colors"
            >
              <FileText size={18} />
              View Resume
            </a>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-10 text-slate-400">

            {/* GitHub */}
            <a
              href="https://github.com/julpontanares-byte"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Code2 size={22} />
            </a>

            {/* Personal Email */}
            <a
              href="mailto:pontanaresjuliet41@gmail.com"
              aria-label="Personal Email"
              title="Personal Email"
              className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={22} />
            </a>

            {/* CSPC Email */}
            <a
              href="mailto:julpontanares@my.cspc.edu.ph"
              aria-label="CSPC Email"
              title="CSPC Institutional Email"
              className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
            >
              <GraduationCap size={24} />
            </a>

          </div>

        </motion.div>

        {/* Profile Photo Area */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center min-w-0 pr-4 pb-4 order-1 min-[900px]:order-2"
        >

          <div className="relative w-full max-w-[240px] sm:max-w-[280px] min-[900px]:max-w-[320px] xl:max-w-[400px] aspect-[4/5]">

            {/* Decorative Border */}
            <div className="absolute inset-0 border border-blue-400 rounded-2xl translate-x-4 translate-y-4" />

            {/* Profile Image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-800">

              <img
                src={`${import.meta.env.BASE_URL}images/profile.jpg`}
                alt="Juliet S. Pontanares"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default Hero
