
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import ImageModal from './ImageModal'

import {
  Bot,
  House,
  Timer,
  Network,
  Scan,
  Code2,
  ArrowUpRight,
  Layers,
  ExternalLink,
  Maximize2,
} from 'lucide-react'

import { projects, categories } from '../data/projects'

const projectIcons = {
  robot: Bot,
  house: House,
  timer: Timer,
  network: Network,
  scan: Scan,
}

function ProjectCard({ project }) {

  const [imageError, setImageError] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [isImageOpen, setIsImageOpen] = useState(false)

  const closeImage = useCallback(() => {
    setIsImageOpen(false)
  }, [])

  const Icon = projectIcons[project.icon] || Layers

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-400/50 transition-colors"
    >

      
    {/* Project Image */}
    <div className="relative h-52 bg-slate-800 overflow-hidden">

      {project.image && !imageError ? (

        <button
          type="button"
          onClick={() => setIsImageOpen(true)}
          aria-label={`Enlarge ${project.title} image`}
          className="group/image relative block w-full h-full cursor-zoom-in"
        >

          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={project.title}
            onError={() => setImageError(true)}
            loading="lazy"
            className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-500"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/25 transition-colors duration-300" />

          {/* View Image Indicator */}
          <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/75 text-white px-3 py-2 rounded-lg text-xs backdrop-blur-sm">

            <Maximize2 size={15} />

            <span>View Image</span>

          </div>

        </button>

      ) : (

        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-800 to-slate-900">

          <Icon size={52} className="text-blue-400" />

          <span className="text-sm text-slate-500">
            {project.title}
          </span>

        </div>

      )}

      {/* Category Badge */}
      <span className="pointer-events-none absolute top-4 left-4 bg-slate-950/90 text-blue-400 text-xs px-3 py-1.5 rounded-full">
        {project.category}
      </span>

    </div>

    {/* Image Preview Modal */}
    <AnimatePresence>

      {isImageOpen && project.image && !imageError && (

        <ImageModal
          image={project.image}
          title={project.title}
          onClose={closeImage}
        />

      )}

    </AnimatePresence>


      {/* Project Information */}
      <div className="p-6 flex flex-col flex-1">

        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">
          {project.type}
        </p>

        <h3 className="text-2xl font-bold mb-1">
          {project.title}
        </h3>

        <p className="text-sm text-blue-400 mb-4">
          {project.subtitle}
        </p>

        <p className="text-sm text-slate-400 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Role */}
        <div className="mb-5">
          <span className="text-xs text-slate-500 uppercase tracking-wider">
            My Role
          </span>

          <p className="text-sm text-slate-200 mt-1">
            {project.role}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-5">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs text-blue-300 bg-blue-400/10 border border-blue-400/10 px-3 py-1.5 rounded-md"
            >
              {tech}
            </span>
          ))}

        </div>

        {/* Expandable Project Highlights */}
        <AnimatePresence initial={false}>

          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >

              <h4 className="text-sm font-semibold mb-3">
                Project Highlights
              </h4>

              <ul className="space-y-2 mb-5">

                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-slate-400"
                  >
                    <span className="text-blue-400">•</span>
                    {highlight}
                  </li>
                ))}

              </ul>

            </motion.div>
          )}

        </AnimatePresence>

        
        {/* Project Links */}
        <div className="mt-auto pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">

        <div className="flex flex-wrap items-center gap-4">

            {/* GitHub Source Code */}
            {project.github && (
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
            >
                <Code2 size={18} />
                Source Code
            </a>
            )}

            {/* Live Demo or Prototype */}
            {project.demo && (
            <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
                <ExternalLink size={18} />
                {project.category === 'Research'
                ? 'View Prototype'
                : 'Live Demo'}
            </a>
            )}

            {/* No Public Links */}
            {!project.github && !project.demo && (
            <span className="text-xs text-slate-500">
                Source code not publicly available
            </span>
            )}

        </div>

        {/* Project Details */}
        <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 cursor-pointer transition-colors"
        >
            {expanded ? 'Show Less' : 'View Details'}
            <ArrowUpRight size={16} />
        </button>

        </div>


      </div>

    </motion.article>
  )
}

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState('All Projects')

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  return (
    <section
      id="projects"
      className="py-24 px-6 lg:px-12 bg-slate-900/40 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        <p className="text-blue-400 text-sm tracking-widest uppercase mb-4">
          03 / Selected Work
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Featured projects
          <span className="text-blue-400">.</span>
        </h2>

        <p className="text-slate-400 max-w-2xl leading-relaxed mb-10">
          A collection of academic, research, and collaborative
          projects showcasing my experience in software development,
          artificial intelligence, and practical problem-solving.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all cursor-pointer ${
                activeCategory === category
                  ? 'bg-blue-400 border-blue-400 text-slate-950'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-blue-400 hover:text-blue-400'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >

          <AnimatePresence>

            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </AnimatePresence>

        </motion.div>

        {/* GitHub Repository Link */}
        <div className="flex justify-center mt-12">

          <a
            href="https://github.com/julpontanares-byte/projects-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-slate-700 rounded-lg text-slate-300 hover:text-blue-400 hover:border-blue-400 transition-colors"
          >
            <Code2 size={20} />
            Explore My GitHub Repository
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Projects
