import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Preview from './ui/Preview'
import Button from './ui/Button'
import { Github } from './ui/BrandIcons'
import { ProjectIcon } from './ui/TopicIcons'
import { site } from '../config/site'

export default function ProjectDialog({ project: p, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (p && !ref.current.open) ref.current.showModal() }, [p])
  if (!p) return null
  const links = site.projects[p.id]
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto max-h-[90vh] w-[min(42rem,92vw)] rounded-2xl border border-line bg-surface p-0 text-body shadow-2xl backdrop:bg-black/70">
      <div className="relative">
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="absolute top-3 right-3 z-10 rounded-full border border-line bg-surface p-1.5 text-ink"><X size={18} /></button>
        <Preview id={p.id} image={links.image} title={p.title} />
        <div className="p-6">
          <h3 className="flex items-center gap-2.5 text-xl font-bold">
            <span className="inline-flex shrink-0 rounded-lg bg-tint p-1.5"><ProjectIcon id={p.id} size={20} /></span>
            <span>{p.title}</span>
          </h3>
          <p className="mt-1 text-sm text-slate-400">{[p.context, p.status].filter(Boolean).join(' · ')}</p>
          <p className="mt-3 leading-relaxed">{p.description}</p>
          <h4 className="mt-5 font-semibold text-ink">{p.status ? 'Planned scope' : 'What it covers'}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={links.github} variant="secondary" external><Github /> GitHub</Button>
            {links.live && <Button href={links.live} external>Live demo</Button>}
          </div>
        </div>
      </div>
    </dialog>
  )
}
