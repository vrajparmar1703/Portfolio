import { useState } from 'react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import ProjectCard from '../ProjectCard'
import ProjectDialog from '../ProjectDialog'
import { projects } from '../../data/content'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="projects" title="Featured Projects" intro="Projects in security analytics, data analysis, and AI.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <Reveal key={p.id} className={p.featured ? 'md:col-span-2' : ''}>
            <ProjectCard project={p} onView={setSelected} />
          </Reveal>
        ))}
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
