import { motion } from 'framer-motion'
import { ArrowRight, Download, GraduationCap, Mail } from 'lucide-react'
import Button from '../ui/Button'
import { site } from '../../config/site'

function Illustration() {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 shadow-xl shadow-black/40">
      <figcaption className="flex items-center justify-between text-sm">
        <span className="font-display font-bold text-ink">My analytics workflow</span>
        <span className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-medium text-accent">Illustration</span>
      </figcaption>
      <svg viewBox="0 0 400 190" className="mt-4 w-full" role="img" aria-label="Decorative analytics chart">
        {[30, 80, 130, 180].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#e2e8f0" />)}
        {[52, 74, 63, 96, 88, 118, 134].map((h, i) => <rect key={i} x={16 + i * 55} y={180 - h} width="34" height={h} rx="4" fill="#bfdbfe" />)}
        <path d="M33 108 L88 86 L143 96 L198 62 L253 70 L308 40 L363 22" fill="none" stroke="#1d4ed8" strokeWidth="3" />
        {[[33,108],[88,86],[143,96],[198,62],[253,70],[308,40],[363,22]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill="#fff" stroke="#1d4ed8" strokeWidth="3" />)}
      </svg>
      <ol className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {[['Clean', 'Python'], ['Query', 'SQL'], ['Analyze', 'Pandas'], ['Visualize', 'Power BI']].map(([step, tool]) => (
          <li key={step} className="rounded-lg border border-line bg-mist p-2.5">
            <span className="block font-semibold text-ink">{step}</span>{tool}
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden border-b border-line bg-gradient-to-b from-tint/60 via-canvas to-canvas">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-sans text-5xl leading-[1.06] font-black tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-accent">{site.name}</span>
          </h1>
          <p className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
            I am a <span className="text-accent">Data Analyst</span>
          </p>
          <h2 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">
            Turning Data Into <span className="text-accent">Meaningful Insights</span>
          </h2>
          <p className="mt-5 text-sm font-bold tracking-wide text-accent">Python • MySQL • Excel • Power BI • Tableau • Google Looker</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">
            BTech Computer Engineering student passionate about Data Analytics. I enjoy identifying patterns and transforming raw data into meaningful insights that support decision-making.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="#projects">Explore My Projects <ArrowRight size={16} /></Button>
            <Button href={site.resume} variant="secondary" download><Download size={16} /> Download Resume</Button>
            <Button href="#contact" variant="ghost"><Mail size={16} /> Contact Me</Button>
          </div>
          <p className="mt-7 flex items-center gap-2 text-sm"><GraduationCap size={16} className="text-accent" /> B.Tech, expected 2027 · Open to internships and full-time roles across India</p>
        </motion.div>
        {site.photo
          ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative mx-auto w-full max-w-[340px]"
            >
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
              <figure className="relative rounded-[1.75rem] border border-line bg-surface p-3 shadow-2xl shadow-black/50">
                <div className="overflow-hidden rounded-2xl bg-mist">
                  <img
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    width="480"
                    height="600"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </figure>
            </motion.div>
          )
          : <Illustration />}
      </div>
    </section>
  )
}
