import { motion, useReducedMotion } from 'framer-motion'
import { skillCategories } from '../data/skills'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Skills() {
  const reduce = useReducedMotion()
  return (
    <section id="skills" className="section">
      <SectionHeading index="03" kicker="Skills" title="My Technical Arsenal" />
      <Reveal className="mb-8 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan" /> Worked with
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-neon-purple bg-neon-purple/30" /> Currently learning
        </span>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.title} delay={i * 0.05}>
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              className="glass h-full rounded-2xl p-5 transition-colors hover:border-neon-blue/50"
            >
              <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <li
                    key={s.name}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                      s.status === 'familiar'
                        ? 'border-neon-cyan/30 bg-neon-cyan/10 text-slate-100'
                        : 'border-neon-purple/40 bg-neon-purple/10 text-slate-200'
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-2 w-2 rounded-full ${s.status === 'familiar' ? 'bg-neon-cyan' : 'border border-neon-purple bg-neon-purple/30'}`}
                    />
                    {s.name}
                    <span className="sr-only">{s.status === 'familiar' ? '(worked with)' : '(currently learning)'}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
