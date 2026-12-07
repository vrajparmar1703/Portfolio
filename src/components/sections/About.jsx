import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import { profile } from '../../data/content'

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-4 text-lg leading-relaxed">
          <p>I am a <strong className="text-ink">Computer Engineering</strong> student passionate about <strong className="text-ink">Data Analytics</strong>. I am developing my skills in Excel, SQL, Python, Power BI, and data visualization techniques.</p>
          <p>I enjoy working with data, identifying patterns, and transforming raw information into meaningful insights that support decision-making.</p>
          <p>I am actively building projects to strengthen my analytical, problem-solving, and reporting skills while preparing for a career in Data Analytics.</p>
          <p>I am open to internships, projects, and opportunities to learn from industry professionals.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
            {profile.map(([k, v]) => (
              <div key={k} className="border-b border-line py-3 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-sm">{k}</dt>
                <dd className="font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
