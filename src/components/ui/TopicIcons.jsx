import {
  Activity,
  BarChart2,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  Filter,
  GitBranch,
  Grid3x3,
  LayoutDashboard,
  LayoutGrid,
  Lightbulb,
  MapPin,
  Monitor,
  PieChart,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Siren,
  Sparkles,
  Table2,
  Target,
  Terminal,
  TrendingUp,
  UtensilsCrossed,
  Wand2,
  Youtube,
} from 'lucide-react'

const skillIcons = {
  'Data Analysis': BarChart3,
  'Data Analytics': BarChart3,
  'Data Cleaning': Filter,
  'Exploratory Data Analysis': Search,
  'KPI Analysis': Target,
  Statistics: Sigma,
  'Problem Solving': Lightbulb,
  Python: Terminal,
  Pandas: Table2,
  NumPy: Grid3x3,
  SQL: Database,
  MySQL: Server,
  'Data Visualization': PieChart,
  'Power BI': BarChart2,
  Tableau: LayoutGrid,
  'Google Looker': TrendingUp,
  Streamlit: Monitor,
  Dashboard: LayoutDashboard,
  'Advanced Excel': FileSpreadsheet,
  Excel: FileSpreadsheet,
  Wazuh: ShieldAlert,
  GitHub: GitBranch,
  'Data Reporting': TrendingUp,
  'Generative AI': Sparkles,
  'Prompt Engineering': Wand2,
  'AI Chatbot': BrainCircuit,
  'Google Maps': MapPin,
  'Location Services': MapPin,
}

const projectIcons = {
  posture: ShieldCheck,
  wazuh: Activity,
  restaurant: UtensilsCrossed,
  contentgen: Sparkles,
  emergency: Siren,
  youtube: Youtube,
}

export function SkillIcon({ name, size = 14 }) {
  const Icon = skillIcons[name] ?? Code2
  return <Icon size={size} className="shrink-0 text-accent" aria-hidden="true" />
}

export function ProjectIcon({ id, size = 18 }) {
  const Icon = projectIcons[id] ?? BarChart3
  return <Icon size={size} className="shrink-0 text-accent" aria-hidden="true" />
}
