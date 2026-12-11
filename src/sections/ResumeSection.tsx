import { useState } from 'react'
import { Download, Eye, EyeOff } from 'lucide-react'
import { personal } from '../data/personal'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function ResumeSection() {
  const [preview, setPreview] = useState(false)
  return (
    <section id="resume" className="section">
      <SectionHeading index="08" kicker="Resume" title="My Resume" />
      <Reveal>
        <div className="glass rounded-2xl p-6 sm:p-8">
          <p className="max-w-xl text-slate-400">Download the latest version of my resume, or preview it right here.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={personal.resumePath} download className="btn btn-primary">
              <Download size={16} /> Download Resume
            </a>
            <button className="btn btn-ghost" onClick={() => setPreview((p) => !p)} aria-expanded={preview}>
              {preview ? <EyeOff size={16} /> : <Eye size={16} />} {preview ? 'Hide preview' : 'Preview'}
            </button>
          </div>
          {preview && (
            <iframe
              title="Resume preview"
              src={`${personal.resumePath}#view=FitH`}
              className="mt-6 h-[70vh] w-full rounded-xl border border-white/10 bg-white"
            />
          )}
        </div>
      </Reveal>
    </section>
  )
}
