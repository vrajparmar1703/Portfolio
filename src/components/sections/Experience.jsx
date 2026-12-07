import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import { experience } from '../../data/content'

export default function Experience() {
  return (
    <Section id="experience" title="Internship Experience" muted>
      <ol className="max-w-3xl space-y-6 border-l-2 border-sky-500/30 pl-6">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span className="absolute top-7 -left-[33px] size-4 rounded-full border-4 border-mist bg-accent" aria-hidden="true" />
            <Reveal className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <h3 className="text-xl font-bold">{job.role}</h3>
              <p className="font-semibold text-accent">{job.company}</p>
              <p className="text-sm text-slate-400">{job.meta}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">{job.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
