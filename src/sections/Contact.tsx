import { useState, type FormEvent } from 'react'
import { Loader2, Mail, Send } from 'lucide-react'
import { personal } from '../data/personal'
import { socialLinks } from '../data/socialLinks'
import { SocialIcon } from '../utils/icons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

type Status = 'idle' | 'sending' | 'success' | 'error'
type Errors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

const env = import.meta.env as Record<string, string | undefined>
const SERVICE = env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE = env.VITE_EMAILJS_TEMPLATE_ID
const KEY = env.VITE_EMAILJS_PUBLIC_KEY

function validate(v: Record<string, string>): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState('')

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const form = ev.currentTarget
    const fd = new FormData(form)
    const values = Object.fromEntries(['name', 'email', 'subject', 'message'].map((k) => [k, String(fd.get(k) ?? '')]))
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!SERVICE || !TEMPLATE || !KEY) {
      setStatus('error')
      setNotice('The contact form is not configured yet. Please reach out via LinkedIn or GitHub for now.')
      return
    }
    setStatus('sending')
    try {
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(SERVICE, TEMPLATE, values, { publicKey: KEY })
      setStatus('success')
      setNotice("Thanks! Your message was sent. I'll get back to you soon.")
      form.reset()
    } catch {
      setStatus('error')
      setNotice('Something went wrong while sending. Please try again or contact me on LinkedIn.')
    }
  }

  const field = 'w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:border-neon-cyan focus:outline-none'
  const Err = ({ id, msg }: { id: string; msg?: string }) =>
    msg ? (
      <p id={`${id}-err`} className="mt-1 text-xs text-rose-400">
        {msg}
      </p>
    ) : null

  return (
    <section id="contact" className="section">
      <SectionHeading index="09" kicker="Contact" title="Let's Build Something Together" />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="text-lg text-slate-300">
            I'm always interested in connecting with people, exploring opportunities and discussing exciting projects.
          </p>
          <ul className="mt-8 space-y-3">
            {personal.email && (
              <li>
                <a href={`mailto:${personal.email}`} className="btn btn-ghost w-full !justify-start">
                  <Mail size={18} /> {personal.email}
                </a>
              </li>
            )}
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full !justify-start">
                  <SocialIcon id={s.id} size={18} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-4 rounded-2xl p-5 sm:p-7">
            {(
              [
                ['name', 'Name', 'text', 'name'],
                ['email', 'Email', 'email', 'email'],
                ['subject', 'Subject', 'text', 'off'],
              ] as const
            ).map(([id, label, type, ac]) => (
              <div key={id}>
                <label htmlFor={id} className="mb-1 block text-sm text-slate-300">
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  autoComplete={ac}
                  className={field}
                  aria-invalid={!!errors[id]}
                  aria-describedby={errors[id] ? `${id}-err` : undefined}
                />
                <Err id={id} msg={errors[id]} />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1 block text-sm text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className={field}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-err' : undefined}
              />
              <Err id="message" msg={errors.message} />
            </div>
            <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
              {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p
              role={status === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`text-sm ${status === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {status === 'success' || status === 'error' ? notice : ''}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
