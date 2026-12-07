import { site } from '../config/site'

const clients = site.showClientNames
  ? 'Office Beacon, Valserve, and Sansera'
  : 'three clients (Client A, B, and C)'

export const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact']

export const profile = [
  ['Degree', 'B.Tech Computer Engineering'],
  ['University', 'Drs. Kiran and Pallavi Patel Global University'],
  ['Duration', 'Aug 2023 – Apr 2027 (expected)'],
  ['CGPA', '8.05'],
]

export const skills = [
  { title: 'Data Analysis', icon: 'chart', items: ['Data Analysis', 'Data Cleaning', 'Exploratory Data Analysis', 'KPI Analysis', 'Statistics', 'Problem Solving'] },
  { title: 'Programming', icon: 'code', items: ['Python', 'Pandas', 'NumPy', 'SQL', 'MySQL'] },
  { title: 'Visualization & Dashboards', icon: 'dashboard', items: ['Data Visualization', 'Power BI', 'Tableau', 'Google Looker', 'Streamlit'] },
  { title: 'Tools', icon: 'tools', items: ['Advanced Excel', 'Wazuh', 'GitHub'] },
  { title: 'Generative AI', icon: 'spark', items: ['Generative AI', 'Prompt Engineering'] },
]

export const projects = [
  {
    id: 'posture',
    featured: true,
    title: 'Client Security Posture Analysis and Comparison',
    context: 'iSecurify · Nov 2026',
    description: `A cybersecurity analytics platform designed to evaluate and benchmark the security posture of ${clients}.`,
    features: ['Ingests raw SIEM/EDR telemetry', 'Cleans broken data exports', '13 security metrics', 'Monitoring Coverage Rate', 'Weighted Risk Score', 'CIS Hardening Pass Rates', 'CISA KEV and MITRE ATT&CK cross-referencing', 'Executive CISO reports', 'Interactive dashboards', 'Prioritized 80/20 remediation plans'],
    tech: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Excel', 'Streamlit'],
  },
  {
    id: 'wazuh',
    title: 'Wazuh Security Data Analytics & Automated Reporting',
    context: 'iSecurify',
    description: 'Extracted, processed, and analyzed cybersecurity data from Wazuh, with automated reporting workflows for findings and dashboards.',
    features: ['Data cleaning and preprocessing with Python and Pandas', 'Analysis of alerts, vulnerabilities, endpoint activity, SCA and FIM data', 'Automated analytical reports and dashboards', 'Risk prioritization and critical security observations'],
    tech: ['Python', 'Pandas', 'Wazuh', 'Data Reporting'],
  },
  {
    id: 'restaurant',
    title: 'Restaurant Data Analytics',
    context: 'Aug – Sep 2026',
    description: 'A Python-based analytics project that analyzes restaurant data to identify trends in ratings, votes, cuisines, and customer preferences.',
    features: ['Data cleaning', 'Exploratory data analysis', 'Statistical analysis', 'Visualization of insights'],
    tech: ['Python'],
  },
  {
    id: 'contentgen',
    title: 'ContentGen AI',
    context: 'Generative AI project',
    description: 'An AI-powered content generation platform that helps users create customized content from their prompts, reducing manual effort and making content creation faster.',
    features: ['Blog posts', 'Social media captions', 'Marketing copy', 'Product descriptions', 'Content based on user prompts'],
    tech: ['Generative AI'],
  },
  {
    id: 'emergency',
    title: 'Emergency Services Aggregator',
    context: 'AI project',
    description: 'Developed an AI-powered emergency services platform integrating ambulance, hospital, police, fire brigade, and disaster management services.',
    features: ['SOS functionality', 'Location-based services', 'Google Maps integration', 'AI chatbot assistance', 'User, responder, and admin modules'],
    tech: ['AI Chatbot', 'Google Maps', 'Location Services'],
  },
  {
    id: 'youtube',
    title: 'YouTube Analytics Dashboard',
    context: 'Dashboard project',
    description: 'A dashboard project for analyzing YouTube data.',
    features: ['YouTube data analysis', 'Analytics dashboard'],
    tech: ['Data Analytics', 'Dashboard'],
  },
]

export const experience = [
  {
    company: 'iSecurify',
    role: 'Data Analyst Intern',
    meta: 'Sep 2026 – Present · Vadodara, On-site',
    points: ['Extracted, processed, and analyzed cybersecurity data from Wazuh', 'Used Python and Pandas for data cleaning, preprocessing, and analysis', 'Analyzed security alerts, vulnerabilities, endpoint activity, SCA, and File Integrity Monitoring data', 'Developed automated reporting workflows for reports, findings, and dashboards', 'Performed risk prioritization and identified critical security observations', 'Worked on client security posture comparison: monitoring coverage, vulnerability severity, remediation status, VAPT findings, and compliance progress'],
  },
  {
    company: 'Cognifyz IT Solutions Pvt. Ltd.',
    role: 'Data Analyst Intern (Project-based)',
    meta: 'Aug 2026 – Sep 2026 · Remote',
    points: ['Analyzed real-world datasets using Python, SQL, and Power BI', 'Performed data cleaning, EDA, visualization, and KPI analysis to identify trends and insights', 'Developed analytical dashboards and completed project-based deliverables'],
  },
  {
    company: 'IBM SkillsBuild',
    role: 'Intern – Generative AI',
    meta: 'Jun 2026 – Aug 2026 · Remote',
    points: ['Gained hands-on exposure to Generative AI concepts, applications, and AI-powered solutions', 'Developed an understanding of prompt engineering and effective interaction with AI models'],
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Engineering',
    institution: 'Drs. Kiran and Pallavi Patel Global University',
    duration: 'Aug 2023 – Apr 2027 (Expected)',
    cgpa: '8.05 / 10',
    status: '8th Semester',
  },
]

export const certificates = [
  { id: 'codewithharry', name: 'Ultimate Job Ready AI Powered Data Analytics Course', org: 'CodeWithHarry', meta: 'Issued Aug 2026 · ID: CWH-THE-ULTIMATE-JOB-READY-AI-POWERED-DATA-ANALYTICS-COURSE-O8WJQZ22' },
  { id: 'edunet', name: 'Foundation on Green Skills and Artificial Intelligence', org: 'Edunet Foundation', meta: 'Issued Mar 2025 · ID: S4F25_149860' },
  { id: 'bharatcares', name: 'IBM SkillsBuild Gen AI and Cloud Computing', org: 'BharatCares', meta: 'Issued Aug 2026 · ID: BHIBMAC11638' },
  { id: 'ibmgenai', name: 'Getting Started with Generative AI', org: 'IBM', meta: 'Issued Jun 2026' },
  { id: 'tataforage', name: 'Gen AI Powered Data Analytics Job Simulation', org: 'Tata · Forage', meta: 'Issued Jul 2026' },
]

export const achievements = [
  {
    title: '1st Prize – Tug of War',
    category: 'Sports Achievement',
    detail: 'Won 1st prize in Tug of War, demonstrating team coordination, endurance, and determination.',
  },
  {
    title: 'Runner-Up – Cricket',
    category: 'School Sports Promotion Foundation',
    detail: 'Secured Runner-Up position in cricket under the School Sports Promotion Foundation.',
  },
  {
    title: '3rd Place – Cricket',
    category: 'Sports Achievement',
    detail: 'Secured 3rd place in cricket, reflecting teamwork, strategy, and competitive spirit.',
  },
]
