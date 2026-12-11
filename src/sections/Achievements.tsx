import { Award, ExternalLink, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { achievements } from '../data/achievements'
import { certifications } from '../data/certifications'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Achievements() {
  const reduce = useReducedMotion()
  return (
    <section id="achievements" className="section">
      <SectionHeading index="06" kicker="Achievements" title="Beyond Technology" />
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.02 }}
              className="glass flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                <Trophy size={24} aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{a.title}</h3>
                <p className="text-sm text-slate-400">{a.category}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-6 mt-16 font-display text-2xl font-semibold text-white">Certifications</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title + c.issuer} delay={i * 0.06}>
            <div className="glass h-full overflow-hidden rounded-2xl">
              {c.image && <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
              <div className="p-5">
                <Award size={20} className="text-neon-cyan" aria-hidden />
                <h4 className="mt-3 font-display font-semibold text-white">{c.title}</h4>
                <p className="text-sm text-slate-400">{c.issuer}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-neon-cyan hover:underline">
                    Verify <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
