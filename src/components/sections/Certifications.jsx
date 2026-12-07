import { Award, ExternalLink, Trophy } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { achievements, certificates } from '../../data/content'
import { site } from '../../config/site'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Achievements" intro="Verified certifications, badges, and achievements across Data Analytics, Generative AI, and sports." muted>
      <div className="grid gap-5 sm:grid-cols-2">
        {certificates.map((c, i) => {
          const { url, image } = site.certificates[c.id]
          return (
            <Reveal key={c.id} delay={i * 0.06} className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-colors hover:border-sky-500/50">
              {image
                ? <img src={image} alt={`${c.name} certificate`} loading="lazy" className="aspect-video w-full rounded-lg border border-line object-contain" />
                : <Award size={28} className="text-accent" />}
              <h3 className="mt-4 font-bold">{c.name}</h3>
              <p className="mt-1 text-sm">{c.org}</p>
              <p className="mt-1 mb-4 text-xs break-all text-slate-400">{c.meta}</p>
              <Button href={url} variant="secondary" external className="mt-auto"><ExternalLink size={16} /> View Certificate</Button>
            </Reveal>
          )
        })}
      </div>

      {achievements.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-bold text-ink">Achievements</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-sm transition-colors hover:border-sky-500/50">
                <span className="shrink-0 rounded-xl bg-tint p-3 text-accent">
                  <Trophy size={24} aria-hidden="true" />
                </span>
                <div>
                  <span className="inline-block rounded-full border border-sky-500/30 bg-tint px-2.5 py-0.5 text-xs font-semibold text-accent-dark">
                    {a.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-ink">{a.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </Section>
  )
}
