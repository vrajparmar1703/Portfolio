import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react'
import Section from '../ui/Section'
import Button from '../ui/Button'
import { Github, Linkedin } from '../ui/BrandIcons'
import { site } from '../../config/site'

const field = 'mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-500 focus:border-accent focus:outline-2 focus:outline-sky-500/30'
const topics = ['Data Analytics Role / Internship', 'Analytics Project', 'Dashboard Collaboration', 'General Inquiry']

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [note, setNote] = useState('')

  function buildBody() {
    return `${message}\n\nFrom: ${name} (${email})`
  }

  /* Opens the visitor's default email app with fields pre-filled. */
  function submit(e) {
    e.preventDefault()
    if (!site.email) return setNote('The email address has not been added yet, so this form cannot send.')
    const body = buildBody()
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setNote('Opening your email app with the message pre-filled. You can also use "Open in Gmail" or copy the email address on the left.')
  }

  function openGmail() {
    if (!site.email) return
    const body = message ? buildBody() : ''
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  async function copyEmail() {
    if (!site.email) return
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setNote(`Copy this address: ${site.email}`)
    }
  }

  const allChannels = [
    ['Email', <Mail size={18} />, site.email, site.email && `mailto:${site.email}`, true],
    ['LinkedIn', <Linkedin />, site.linkedin, site.linkedin, false],
    ['GitHub', <Github />, site.github, site.github, false],
  ]

  const channels = allChannels.filter((c) => c[3])

  return (
    <Section id="contact" title="Let's Connect" intro="Have a Data Analytics internship, full-time role, or project in mind? Reach out directly or send a quick message below.">
      <div className={site.email ? 'grid gap-8 lg:grid-cols-[1fr_1.45fr]' : 'max-w-xl'}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            <span className="size-2.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            <span><strong>Available for Data Analytics Internships / Full-Time Roles</strong> · Anywhere in India</span>
          </div>
          <ul className="space-y-3">
            {channels.map(([label, icon, text, href, isEmail]) => (
              <li key={label} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 shadow-xs transition-colors hover:border-sky-500/50">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="shrink-0 rounded-lg bg-tint p-2.5 text-accent">{icon}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{label}</p>
                    <a href={href} className="block truncate text-sm text-accent hover:underline" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{text}</a>
                  </div>
                </div>
                {isEmail && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-mist px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {copied ? <><Check size={14} className="text-emerald-400" /> Copied</> : <><Copy size={14} /> Copy</>}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {site.email && (
          <form onSubmit={submit} className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">Quick Topic</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSubject(t)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      subject === t
                        ? 'border-accent bg-tint text-accent-dark'
                        : 'border-line bg-mist text-body hover:border-sky-500/50 hover:text-ink'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-ink">
                Name
                <input name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required autoComplete="name" className={field} />
              </label>
              <label className="text-sm font-medium text-ink">
                Email
                <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" className={field} />
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-ink">
              Subject
              <input name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What would you like to discuss?" required className={field} />
            </label>

            <label className="mt-4 block text-sm font-medium text-ink">
              Message
              <textarea name="message" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share details about the role, dataset, or opportunity..." required className={field} />
            </label>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button type="submit"><Send size={16} /> Send Message</Button>
              <Button type="button" variant="secondary" onClick={openGmail}><ExternalLink size={16} /> Open in Gmail</Button>
            </div>
            {note && <p role="status" className="mt-3 rounded-lg bg-tint px-3.5 py-2 text-sm text-accent-dark">{note}</p>}
          </form>
        )}
      </div>
    </Section>
  )
}
