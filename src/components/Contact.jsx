
import {
  Mail,
  GraduationCap,
  Code2,
  MapPin,
  ArrowUpRight,
  Send,
} from 'lucide-react'

import { motion } from 'motion/react'

const contactLinks = [
  {
    title: 'Personal Email',
    value: 'pontanaresjuliet41@gmail.com',
    href: 'mailto:pontanaresjuliet41@gmail.com',
    icon: Mail,
  },
  {
    title: 'Institutional Email',
    value: 'julpontanares@my.cspc.edu.ph',
    href: 'mailto:julpontanares@my.cspc.edu.ph',
    icon: GraduationCap,
  },
  {
    title: 'GitHub',
    value: 'julpontanares-byte',
    href: 'https://github.com/julpontanares-byte',
    icon: Code2,
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Contact Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <p className="text-blue-400 text-sm tracking-widest uppercase mb-4">
              04 / Get in Touch
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's work together
              <span className="text-blue-400">.</span>
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6">
              I'm open to internship opportunities, entry-level
              roles, collaborative projects, and opportunities
              to learn and grow in the technology industry.
            </p>

            <p className="text-slate-400 leading-relaxed mb-8">
              Whether you have a project in mind, a career
              opportunity, or simply want to connect,
              feel free to reach out.
            </p>

            {/* Location */}
            <div className="flex items-center gap-3 text-slate-400 mb-8">
              <MapPin
                size={20}
                className="text-blue-400"
              />
              <span>Camarines Sur, Philippines</span>
            </div>

            {/* Main Contact Button */}
            <a
              href="mailto:pontanaresjuliet41@gmail.com"
              className="inline-flex items-center gap-3 bg-blue-400 hover:bg-blue-300 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <Send size={18} />
              Send Me a Message
            </a>

          </motion.div>

          {/* Contact Cards */}
          <div className="space-y-4">

            {contactLinks.map(
              ({ title, value, href, icon: Icon }, index) => (

                <motion.a
                  key={title}
                  href={href}
                  target={href.startsWith('https') ? '_blank' : undefined}
                  rel={href.startsWith('https') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group flex items-center gap-4 bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-blue-400/50 transition-all"
                >

                  <div className="shrink-0 p-3 rounded-lg bg-blue-400/10">
                    <Icon
                      size={24}
                      className="text-blue-400"
                    />
                  </div>

                  <div className="flex-1 min-w-0">

                    <h3 className="font-semibold mb-1">
                      {title}
                    </h3>

                    <p className="text-sm text-slate-400 break-all">
                      {value}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-slate-500 group-hover:text-blue-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"
                  />

                </motion.a>
              )
            )}

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
