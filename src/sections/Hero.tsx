import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { personal } from '../data/personal'
import { socialLinks } from '../data/socialLinks'
import { SocialIcon } from '../utils/icons'
import { useMediaQuery } from '../hooks/useDesktopPointer'

const HeroScene = lazy(() => import('../components/HeroScene'))

export function Hero() {
  const reduce = useReducedMotion() ?? false
  const mobile = useMediaQuery('(max-width: 767px)')
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.15 * i, ease: 'easeOut' as const },
  })
  const social = socialLinks.filter((s) => s.id !== 'leetcode')

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-80">
        <Suspense fallback={null}>
          <HeroScene mobile={mobile} reduceMotion={reduce} />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05060a_85%)]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8">
        <motion.p {...item(0)} className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">
          01 / Hello, world
        </motion.p>
        <motion.h1 {...item(1)} className="mt-4 font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl lg:text-8xl">
          {personal.heroName}
        </motion.h1>
        <motion.h2
          {...item(2)}
          className="mt-3 bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple bg-clip-text font-sora text-xl font-semibold text-transparent sm:text-3xl"
        >
          {personal.title}
        </motion.h2>
        <motion.p {...item(3)} className="mt-6 max-w-xl text-lg text-slate-200">
          {personal.tagline}
        </motion.p>
        <motion.p {...item(4)} className="mt-3 max-w-xl text-slate-400">
          {personal.heroDescription}
        </motion.p>
        <motion.div {...item(5)} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            <ArrowDown size={16} /> Explore My Work
          </a>
          <a href={personal.resumePath} download className="btn btn-ghost">
            <Download size={16} /> Download Resume
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail size={16} /> Contact Me
          </a>
        </motion.div>
        <motion.div {...item(6)} className="mt-8 flex gap-3">
          {social.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="btn btn-ghost !h-11 !w-11 !p-0"
            >
              <SocialIcon id={s.id} size={18} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
