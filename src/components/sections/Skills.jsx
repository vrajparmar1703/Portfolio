import { BarChart3, Code2, LayoutDashboard, Sparkles, Wrench } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import { SkillIcon } from '../ui/TopicIcons'
import { skills } from '../../data/content'

const icons = { chart: BarChart3, code: Code2, dashboard: LayoutDashboard, tools: Wrench, spark: Sparkles }

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills" muted>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = icons[g.icon]
          return (
            <Reveal key={g.title} delay={i * 0.05} className="rounded-2xl border border-line bg-surface p-6 shadow-sm transition-colors hover:border-sky-500/50">
              <h3 className="flex items-center gap-3 text-lg font-bold">
                <span className="rounded-lg bg-tint p-2 text-accent"><Icon size={20} /></span>{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-mist px-3 py-1 text-sm text-ink">
                    <SkillIcon name={s} />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
