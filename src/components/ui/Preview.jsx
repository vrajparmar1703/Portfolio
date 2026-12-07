/* Placeholder illustrations. They contain no real data or results. */
const B = '#38bdf8', M = '#3b82f6', L = '#1e3a8a', G = '#1e293b'

const Panel = ({ x, y, w, h }) => <rect x={x} y={y} width={w} height={h} rx="8" fill="#0f172a" stroke={G} />
const Label = ({ x, y, children }) => <text x={x} y={y} fontSize="10" fontWeight="600" fill="#cbd5e1">{children}</text>

function Posture() {
  return (
    <>
      <Panel x="16" y="16" w="236" h="188" /><Label x="30" y="38">Severity mix by client</Label>
      {[['Client A', [70, 50, 40]], ['Client B', [45, 65, 55]], ['Client C', [55, 40, 70]]].map(([n, v], i) => (
        <g key={n} transform={`translate(30 ${58 + i * 44})`}>
          <text y="12" fontSize="9" fill="#94a3b8">{n}</text>
          <rect x="44" width={v[0]} height="18" fill={B} />
          <rect x={46 + v[0]} width={v[1]} height="18" fill={M} />
          <rect x={48 + v[0] + v[1]} width={v[2] - 30} height="18" fill={L} />
        </g>
      ))}
      <Panel x="264" y="16" w="120" h="188" /><Label x="278" y="38">Gap matrix</Label>
      {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={278 + c * 32} y={52 + r * 28} width="28" height="22" rx="4" fill={[B, L, M, G][(r * 2 + c * 3) % 4]} />
      )))}
    </>
  )
}
function Wazuh() {
  return (
    <>
      <Panel x="16" y="16" w="368" h="112" /><Label x="30" y="38">Security events trend</Label>
      <path d="M30 108 L75 90 L120 98 L165 66 L210 80 L255 54 L300 72 L370 48" fill="none" stroke={B} strokeWidth="3" />
      <Panel x="16" y="138" w="368" h="66" /><Label x="30" y="158">Findings by severity</Label>
      <rect x="30" y="170" width="90" height="18" fill={B} /><rect x="122" y="170" width="100" height="18" fill={M} /><rect x="224" y="170" width="146" height="18" fill={L} />
    </>
  )
}
function Datawise() {
  return (
    <>
      {['Raw data', 'Process', 'KPIs', 'Dashboard'].map((s, i) => (
        <g key={s}>
          <rect x={16 + i * 95} y="16" width="83" height="34" rx="8" fill="#0f172a" stroke={L} />
          <text x={57 + i * 95} y="37" fontSize="10" fontWeight="600" textAnchor="middle" fill="#f8fafc">{s}</text>
        </g>
      ))}
      <Panel x="16" y="64" w="230" h="140" />
      {[40, 66, 52, 88, 74, 104].map((h, i) => <rect key={i} x={34 + i * 34} y={190 - h} width="22" height={h} rx="3" fill={i === 5 ? B : L} />)}
      <Panel x="258" y="64" w="126" h="140" />
      <circle cx="321" cy="134" r="40" fill="none" stroke={L} strokeWidth="16" />
      <path d="M321 94 A40 40 0 0 1 359 146" fill="none" stroke={B} strokeWidth="16" />
    </>
  )
}
function Rakshak() {
  return (
    <>
      <Panel x="16" y="16" w="236" h="188" />
      <path d="M16 80 H252 M16 150 H252 M90 16 V204 M180 16 V204" stroke={G} strokeWidth="8" />
      <path d="M90 150 V80 H180" fill="none" stroke={B} strokeWidth="3" strokeDasharray="6 5" />
      <circle cx="90" cy="150" r="9" fill={B} /><circle cx="180" cy="80" r="9" fill="#0f172a" stroke={B} strokeWidth="5" />
      <Panel x="264" y="16" w="120" h="188" /><Label x="278" y="38">Assistant</Label>
      <rect x="278" y="52" width="80" height="26" rx="10" fill={G} /><rect x="292" y="88" width="78" height="26" rx="10" fill={L} /><rect x="278" y="124" width="92" height="26" rx="10" fill={G} />
    </>
  )
}
function Restaurant() {
  return (
    <>
      <Panel x="16" y="16" w="180" h="188" /><Label x="30" y="38">Ratings spread</Label>
      {[30, 62, 108, 132, 84, 46].map((h, i) => <rect key={i} x={30 + i * 26} y={188 - h} width="20" height={h} rx="3" fill={i === 3 ? B : L} />)}
      <Panel x="208" y="16" w="176" h="188" /><Label x="222" y="38">Popular cuisines</Label>
      {[140, 116, 92, 70, 48].map((w, i) => <rect key={w} x="222" y={54 + i * 28} width={w} height="18" rx="3" fill={i ? M : B} />)}
    </>
  )
}
function ContentGen() {
  return (
    <>
      <Panel x="16" y="16" w="150" h="188" /><Label x="30" y="38">Prompt</Label>
      {[110, 96, 104, 70].map((w, i) => <rect key={w} x="30" y={52 + i * 18} width={w} height="8" rx="4" fill={G} />)}
      <rect x="30" y="162" width="80" height="24" rx="6" fill={B} />
      <Panel x="178" y="16" w="206" h="188" /><Label x="192" y="38">Generated content</Label>
      {[170, 150, 165, 120, 172, 140, 90].map((w, i) => <rect key={w} x="192" y={52 + i * 20} width={w} height="9" rx="4" fill={L} />)}
    </>
  )
}
function YouTube() {
  return (
    <>
      <Panel x="16" y="16" w="368" h="104" /><Label x="30" y="38">Views trend</Label>
      <path d="M30 104 L80 92 L130 96 L180 74 L230 80 L280 58 L370 44" fill="none" stroke={B} strokeWidth="3" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Panel x={16 + i * 125} y="132" w="118" h="72" />
          <path d={`M${60 + i * 125} 152 l26 15 -26 15 Z`} fill={[B, M, L][i]} />
        </g>
      ))}
    </>
  )
}
const art = { contentgen: ContentGen, emergency: Rakshak, youtube: YouTube, restaurant: Restaurant, posture: Posture, wazuh: Wazuh, datawise: Datawise, rakshak: Rakshak }

export default function Preview({ id, image, title }) {
  if (image) return <img src={image} alt={`${title} screenshot`} loading="lazy" className="aspect-[20/11] w-full object-cover" />
  const Art = art[id]
  return (
    <div className="relative bg-tint">
      <svg viewBox="0 0 400 220" className="block w-full" role="img" aria-label={`Illustrative preview for ${title}`}><Art /></svg>
      <span className="absolute right-2 bottom-1.5 rounded bg-slate-900/90 px-1.5 text-[10px] text-slate-400">Illustrative preview</span>
    </div>
  )
}
