import { GraduationCap } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import { education } from '../../data/content'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="max-w-3xl space-y-5">
        {education.map((edu) => (
          <Reveal key={edu.degree} className="rounded-2xl border border-line bg-surface p-6 shadow-sm transition-colors hover:border-sky-500/50">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="shrink-0 rounded-xl bg-tint p-3 text-accent">
                  <GraduationCap size={24} />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <p className="mt-1 font-semibold text-accent">{edu.institution}</p>
                  <p className="mt-1 text-sm text-slate-400">{edu.duration}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                <span className="rounded-full border border-sky-500/30 bg-tint px-3 py-1 text-xs font-semibold text-accent-dark">
                  CGPA: {edu.cgpa}
                </span>
                {edu.status && (
                  <span className="rounded-full border border-line bg-mist px-3 py-1 text-xs font-medium text-ink">
                    {edu.status}
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
