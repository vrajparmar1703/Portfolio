import { Award, ExternalLink } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { certificates } from '../../data/content'
import { site } from '../../config/site'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Achievements" intro="Verified certifications, badges, and milestone achievements in Data Analytics and Generative AI." muted>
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
    </Section>
  )
}
