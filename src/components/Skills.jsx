
import { Code2, Terminal, Layers, Users } from 'lucide-react'
import { motion } from 'motion/react'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Python', 'Java', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Development Tools',
    icon: Terminal,
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'MySQL'],
  },
  {
    title: 'Technical Competencies',
    icon: Layers,
    skills: [
      'Software Development',
      'Web Development',
      'Cloud & DevOps',
      'AI/ML',
    ],
  },
  {
    title: 'Professional Skills',
    icon: Users,
    skills: [
      'UI/UX Design',
      'System Analysis',
      'Problem-solving',
      'Communication',
      'Leadership',
      'Attention to Detail',
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-blue-400 text-sm tracking-widest uppercase mb-4">
          02 / Technical Skills
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My technical toolkit
          <span className="text-blue-400">.</span>
        </h2>

        <p className="text-slate-400 max-w-2xl mb-12">
          Technologies, tools, and competencies I use
          to develop practical solutions.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">

          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-400/50 transition-colors"
            >

              <Icon
                size={28}
                className="text-blue-400 mb-5"
              />

              <h3 className="text-xl font-semibold mb-5">
                {title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 text-slate-300 text-sm px-4 py-2 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Skills
