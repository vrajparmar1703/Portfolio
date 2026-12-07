import Reveal from './Reveal'

export default function Section({ id, title, intro, muted, children }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${muted ? 'bg-mist border-y border-line' : ''}`}>
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <div className="mt-3 h-1 w-10 rounded bg-accent" />
          {intro && <p className="mt-4 max-w-2xl leading-relaxed">{intro}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
