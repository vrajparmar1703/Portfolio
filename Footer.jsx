import { site } from '../config/site'

export default function Footer() {
  const links = [
    ['LinkedIn', site.linkedin],
    ['GitHub', site.github],
    ['Email', site.email && `mailto:${site.email}`],
  ]
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-bold text-ink">{site.name}</p>
          <p>Data Analyst Portfolio</p>
        </div>
        <ul className="flex flex-wrap gap-5">
          {links.filter(([, href]) => href).map(([label, href]) => (
            <li key={label}><a href={href} className="font-medium text-accent hover:underline">{label}</a></li>
          ))}
        </ul>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
