import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Section from '../ui/Section'
import Button from '../ui/Button'
import { Github, Linkedin } from '../ui/BrandIcons'
import { site } from '../../config/site'

const field = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-ink focus:border-accent focus:outline-2 focus:outline-blue-200'

export default function Contact() {
  const [note, setNote] = useState('')

  /* No backend: opens the visitor's email app with the message filled in. */
  function submit(e) {
    e.preventDefault()
    if (!site.email) return setNote('The email address has not been added yet, so this form cannot send.')
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`
    setNote('Your email app should open with the message ready. Press send there to deliver it.')
  }

  const allChannels = [
    ['Email', <Mail size={18} />, site.email, site.email && `mailto:${site.email}`],
    ['LinkedIn', <Linkedin />, site.linkedin, site.linkedin],
    ['GitHub', <Github />, site.github, site.github],
  ]

  const channels = allChannels.filter((c) => c[3])

  return (
    <Section id="contact" title="Let's Connect" intro="Open to internships, projects, and opportunities to learn from industry professionals.">
      <div className={site.email ? 'grid gap-8 lg:grid-cols-[1fr_1.4fr]' : 'max-w-xl'}>
        <ul className="space-y-3">
          {channels.map(([label, icon, text, href]) => (
            <li key={label} className="flex items-center gap-4 rounded-xl border border-line p-4">
              <span className="rounded-lg bg-tint p-2.5 text-accent">{icon}</span>
              <div className="min-w-0">
                <p className="font-semibold text-ink">{label}</p>
                <a href={href} className="block break-all text-sm text-accent hover:underline" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{text}</a>
              </div>
            </li>
          ))}
        </ul>
        {site.email && <form onSubmit={submit} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-ink">Name<input name="name" required autoComplete="name" className={field} /></label>
            <label className="text-sm font-medium text-ink">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
          </div>
          <label className="mt-4 block text-sm font-medium text-ink">Subject<input name="subject" required className={field} /></label>
          <label className="mt-4 block text-sm font-medium text-ink">Message<textarea name="message" rows="5" required className={field} /></label>
          <Button type="submit" className="mt-5"><Send size={16} /> Send Message</Button>
          <p role="status" className="mt-3 text-sm">{note}</p>
        </form>}
      </div>
    </Section>
  )
}
