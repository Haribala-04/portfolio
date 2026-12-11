import { Reveal } from './Reveal'

export function SectionHeading({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">
        {index} / {kicker}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple" />
    </Reveal>
  )
}
