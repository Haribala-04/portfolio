import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import { personal } from '../data/personal'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  const facts = [
    { icon: GraduationCap, label: 'Degree', value: personal.degree },
    { icon: GraduationCap, label: 'College', value: personal.college },
    { icon: Calendar, label: 'Graduation', value: personal.graduationYear },
    { icon: MapPin, label: 'Location', value: personal.location },
  ]
  return (
    <section id="about" className="section">
      <SectionHeading index="02" kicker="About" title={personal.aboutHeading} />
      <div className="grid items-start gap-10 md:grid-cols-[320px_1fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-neon-blue to-neon-purple opacity-40 blur-xl" aria-hidden />
            <img
              src={personal.profileImage}
              alt={`Portrait of ${personal.name}`}
              width={400}
              height={400}
              loading="lazy"
              className="relative aspect-square w-full rounded-3xl border border-white/10 object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Reveal className="space-y-4 text-base leading-relaxed sm:text-lg">
            {personal.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="glass flex items-start gap-3 rounded-2xl p-4">
                  <f.icon size={18} className="mt-0.5 shrink-0 text-neon-cyan" aria-hidden />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">{f.label}</dt>
                    <dd className="text-sm text-slate-100">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
