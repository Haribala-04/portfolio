import { Briefcase, GraduationCap } from 'lucide-react'
import { experiences } from '../data/experience'
import { education } from '../data/education'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading index="05" kicker="Experience" title="Learning Through Experience" />
      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {experiences.map((e, i) => (
          <Reveal key={e.organization} delay={i * 0.08}>
            <li className="relative list-none">
              <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-blue sm:-left-[41px]" aria-hidden>
                <Briefcase size={9} className="text-white" />
              </span>
              <div className="glass rounded-2xl p-5">
                <h3 className="font-display text-lg font-semibold text-white">{e.role}</h3>
                <p className="text-neon-cyan">{e.organization}</p>
                {e.duration && <p className="mt-1 text-xs text-slate-500">{e.duration}</p>}
                <p className="mt-3 text-sm text-slate-400">{e.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.technologies.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <h3 className="mb-6 mt-16 font-display text-2xl font-semibold text-white">Education</h3>
      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {education.map((ed) => (
          <Reveal key={ed.degree}>
            <li className="relative list-none">
              <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-purple sm:-left-[41px]" aria-hidden>
                <GraduationCap size={9} className="text-white" />
              </span>
              <div className="glass rounded-2xl p-5">
                <h4 className="font-display text-lg font-semibold text-white">{ed.degree}</h4>
                <p className="text-neon-cyan">
                  {ed.institution}, {ed.location}
                </p>
                <p className="mt-1 text-sm text-slate-400">Graduation: {ed.graduation}</p>
                {ed.cgpa && <p className="text-sm text-slate-400">CGPA: {ed.cgpa}</p>}
                {ed.highlights.length > 0 && (
                  <ul className="mt-3 list-inside list-disc text-sm text-slate-400">
                    {ed.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
