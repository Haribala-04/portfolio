import { ArrowUp } from 'lucide-react'
import { personal } from '../data/personal'
import { socialLinks } from '../data/socialLinks'
import { navItems } from '../components/Navbar'
import { SocialIcon } from '../utils/icons'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold text-white">{personal.name}</p>
          <p className="mt-1 text-sm text-slate-400">{personal.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-slate-400 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-start gap-3 md:justify-end">
          {socialLinks.map((s) => (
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
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {personal.name}. All rights reserved.
      </div>
      <a
        href="#home"
        aria-label="Back to top"
        className="btn btn-primary fixed bottom-5 right-5 z-40 !h-11 !w-11 !p-0 shadow-glow"
      >
        <ArrowUp size={18} />
      </a>
    </footer>
  )
}
