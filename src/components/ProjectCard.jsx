import { ArrowRight, Check } from 'lucide-react'
import Preview from './ui/Preview'
import Button from './ui/Button'
import { Github } from './ui/BrandIcons'
import { ProjectIcon, SkillIcon } from './ui/TopicIcons'
import { site } from '../config/site'

export default function ProjectCard({ project: p, onView }) {
  const links = site.projects[p.id]
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-lg hover:shadow-black/30 ${p.featured ? 'lg:grid lg:grid-cols-2' : ''}`}>
      <div className={p.featured ? 'flex items-center border-b border-line bg-tint lg:border-r lg:border-b-0' : 'border-b border-line'}>
        <div className="w-full"><Preview id={p.id} image={links.image} title={p.title} /></div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {p.featured && <span className="rounded-full bg-accent px-2.5 py-1 text-slate-950">Featured</span>}
          {p.status && <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-300">{p.status}</span>}
          <span className="text-slate-400">{p.context}</span>
        </div>
        <h3 className={`mt-3 flex items-center gap-2.5 font-bold ${p.featured ? 'text-2xl' : 'text-lg'}`}>
          <span className="inline-flex shrink-0 rounded-lg bg-tint p-1.5"><ProjectIcon id={p.id} size={p.featured ? 20 : 18} /></span>
          <span>{p.title}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
        {p.featured && (
          <ul className="mt-4 grid gap-1.5 text-sm sm:grid-cols-2">
            {p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 rounded-md bg-tint px-2.5 py-1 text-xs font-medium text-accent-dark">
              <SkillIcon name={t} size={13} />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Button onClick={() => onView(p)} aria-label={`View project: ${p.title}`}>View Project <ArrowRight size={16} /></Button>
          <Button href={links.github} variant="secondary" external><Github /> GitHub</Button>
        </div>
      </div>
    </article>
  )
}
