
import { GraduationCap, Code2, Brain, MapPin } from 'lucide-react'
import { motion } from 'motion/react'

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-12 bg-slate-900/40 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-400 text-sm tracking-widest uppercase mb-4">
            01 / About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            A little about myself<span className="text-blue-400">.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">

            <div className="space-y-5 text-slate-400 leading-relaxed text-justify">

              <p>
                I am a Computer Science student at Camarines Sur Polytechnic Colleges 
                with an interest in software development, artificial intelligence, 
                and practical technology solutions.
              </p>

              <p>
                Through academic projects and collaborative development, 
                I have gained experience in programming, user interface design, 
                system analysis, and technical documentation.
              </p>

              <p>
                I value effective communication, logical problem-solving, 
                and teamwork. I am eager to apply my academic knowledge 
                to real-world challenges while continuously improving 
                my technical skills and adapting to emerging technologies.
              </p>

            </div>

            <div className="grid sm:grid-cols-2 gap-4">

              {[
                {
                  icon: GraduationCap,
                  title: 'Education',
                  text: 'BS Computer Science',
                },
                {
                  icon: Code2,
                  title: 'Development',
                  text: 'Software & Web Development',
                },
                {
                  icon: Brain,
                  title: 'Interests',
                  text: 'AI & Computer Vision',
                },
                {
                  icon: MapPin,
                  title: 'Location',
                  text: 'Philippines',
                },
              ].map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="border border-slate-800 bg-slate-900 p-6 rounded-xl hover:border-blue-400/50 transition-colors"
                >
                  <Icon className="text-blue-400 mb-4" size={26} />

                  <h3 className="font-semibold mb-2">
                    {title}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {text}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default About
