/** Portfolio content grounded in Venkat Ramana Nemani's résumé. */
export const profile = {
  fullName: 'Venkat Ramana Nemani',
  name: 'Venkat Ramana Nemani',
  first: 'Venkat',
  email: 'venkata.nemani99@gmail.com',
  location: 'Hyderabad, Telangana, India',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://linkedin.com/in/venkat-ramana-nemani',
    github: 'https://github.com/venkat5203',
    portfolio: 'https://venkat-data-analyst-portfolio.vercel.app',
    project: 'https://venkat-data-analyst-portfolio.vercel.app/?view=airline-project',
    projectSource: 'https://github.com/venkat5203/venkat-data-analyst-portfolio/tree/main/projects/airline-operations-analytics-2026',
  },
  resume: '/assets/Venkat_Nemani_Resume.pdf',
  availability: 'Open to Data Analyst opportunities',
  roles: ['Data Analyst', 'SQL & BI Reporting', 'Data Quality Analyst', 'Operations Analytics'],
  interests: ['Data Quality', 'Business Intelligence', 'Operations Analytics'],
};

export const stats = [
  { value: 2, decimals: 0, suffix: '+', label: 'Years of professional experience' },
  { value: 1, decimals: 0, suffix: '', label: 'Featured case study' },
];

export const education = [
  { school: 'MLR Institute of Technology and Management', place: 'Hyderabad', degree: 'Bachelor of Engineering, Mechanical Engineering', period: '2016–2020', score: '' },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };
export const skillCategories: SkillCategory[] = [
  { id: 'sql', index: '01', title: 'SQL & Data Analysis', blurb: 'Querying, validating and investigating structured data to surface patterns, discrepancies and operational insights.', skills: ['SQL', 'Joins', 'CTEs', 'Window Functions', 'Subqueries', 'Trend Analysis', 'Data Validation'] },
  { id: 'bi', index: '02', title: 'BI & Reporting', blurb: 'Creating KPI reports and dashboards that make operational performance easier to monitor.', skills: ['Power BI', 'Tableau (working knowledge)', 'Excel Dashboards', 'Pivot Tables', 'Data Visualization'] },
  { id: 'transform', index: '03', title: 'Data Transformation', blurb: 'Preparing, cleaning and reconciling data for analysis and reliable reporting.', skills: ['Python', 'Pandas', 'NumPy', 'Data Cleaning', 'Data Preparation', 'Reconciliation', 'Excel Automation'] },
  { id: 'ops', index: '04', title: 'Operations Analytics', blurb: 'Tracking performance, quality and workflow health across high-volume operational processes.', skills: ['SLA', 'Turnaround Time', 'Throughput', 'Accuracy', 'Exception Tracking', 'Root-Cause Analysis'] },
  { id: 'db', index: '05', title: 'Data & Databases', blurb: 'Understanding relational data, relationships and business-rule-based validation.', skills: ['Relational Databases', 'Data Models', 'SQL', 'Business Rules'] },
  { id: 'tools', index: '06', title: 'Tools', blurb: 'Tools used for analysis, reporting and organizing operational data.', skills: ['Excel', 'Power BI', 'Tableau', 'Python', 'SQL'] },
];
export const fundamentals = ['SQL', 'Data Cleaning', 'Data Validation', 'Excel', 'Python', 'Power BI', 'Statistics'];
export type Metric = { value: string; label: string };
export type Project = { id: string; index: string; title: string; year: string; kind: string; summary: string; stack: string[]; contribution: string[]; features: string[]; metrics: Metric[]; github?: string; live?: string; motif: 'scan' | 'flow' | 'tenants' };
export const projects: Project[] = [
  {
    id: 'airline-operations-service-quality-2026',
    index: '01',
    title: 'Airline Operations & Service Quality Analytics — 2026',
    year: '2026 published data · through October',
    kind: 'Operations Analytics · Service Quality · Business Intelligence',
    summary: 'Analyzed official U.S. DOT / BTS airline-performance tables to compare national punctuality, marketed-carrier networks, airport reliability, cancellation exposure and delay attribution. The project uses published aggregate tables through October 2026 and distinguishes marketing-carrier network results from operating-carrier results.',
    stack: ['SQL', 'DuckDB', 'Python', 'Pandas', 'Excel', 'Power BI', 'DAX', 'Streamlit', 'Plotly'],
    contribution: [
      'Extracted and validated monthly national, marketing-carrier, carrier-by-major-airport, airport-ranking and delay-cause tables from official BTS / U.S. DOT publications.',
      'Prepared reusable DuckDB analytical views, Python validation checks, Power BI KPI measures and an Excel executive analysis workbook.',
      'Translated the observed performance gaps into operational follow-up questions while documenting scope, denominators, missing combinations and the limits of aggregate reporting.'
    ],
    features: ['10 national monthly observations · Jan–Oct 2026', '8 October marketing-carrier networks · 30 major airports', '79.8% national on-time share · Oct 2026', '17 automated tests passed'],
    metrics: [
      { value: '79.8%', label: 'October on-time share' },
      { value: '16.18 pp', label: 'Carrier network spread' },
      { value: '30', label: 'Major airports' },
      { value: '44.99%', label: 'Late-aircraft delay-minute share' }
    ],
    github: 'https://github.com/venkat5203/venkat-data-analyst-portfolio/tree/main/projects/airline-operations-analytics-2026',
    live: '/?view=airline-project',
    motif: 'flow'
  },
];
export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };
export const timeline: TimelineItem[] = [
  { period: 'Apr 2024 — Present', title: 'Analyst – Data Operations & Reporting', org: 'ARDEM Data Services Pvt. Ltd.', place: 'Remote', kind: 'Work', points: ['Extract and analyze 1,800+ monthly supplier and contract records across 3 enterprise systems to identify operational trends, process gaps and data-quality risks.', 'Developed 15+ reusable SQL queries and reporting workflows for cross-system reconciliation, exception analysis and data preparation.', 'Validate 90+ records daily, maintaining 95% data accuracy and reducing recurring defects by 20% through business-rule checks and root-cause analysis.', 'Develop and maintain 5+ Power BI and Excel dashboards tracking accuracy, turnaround time, exceptions and processing volumes.', 'Automated recurring validation and reporting with SQL, Excel VBA and advanced formulas, reducing manual effort by 25% and saving 20+ hours monthly.', 'Investigated historical trends and bottlenecks using SQL, Python and Excel, contributing to a 15% improvement in operational turnaround time.', 'Collaborate with 3 cross-functional teams to define reporting requirements and prioritize corrective actions.'] },
  { period: 'Oct 2023 — Jan 2024', title: 'Associate – Data Annotation & Quality', org: 'Amazon Development Centre India Pvt. Ltd.', place: 'Remote', kind: 'Work', points: ['Annotated, classified and validated high-volume content datasets, maintaining 95% accuracy and documenting errors, edge cases and recurring quality defects.', 'Analyzed operational quality metrics in Excel, investigated discrepancies and documented findings to support corrective actions and dataset reliability.', 'Maintained data integrity, confidentiality and documentation accuracy while meeting quality, productivity and turnaround requirements.'] },
  { period: '2016–2020', title: 'Bachelor of Engineering, Mechanical Engineering', org: 'MLR Institute of Technology and Management', place: 'Hyderabad', kind: 'Education', points: ['Bachelor of Engineering in Mechanical Engineering.'] },
];
export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };
export const recognitions: Recognition[] = [
  { title: 'Data & Business Analytics Certification', org: 'Naresh IT', kind: 'Certification', detail: 'Covered Excel, SQL, Python, Power BI/Tableau and Statistics.' },
];
export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [
  { issuer: 'Naresh IT', name: 'Data Analytics & Business Analytics', link: '' },
];
export const navItems = [ { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'expertise', label: 'Expertise' }, { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' } ];
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase().replace(/\.js$/, '');
  return projects.filter((p) => p.stack.some((t) => t.toLowerCase().replace(/\.js$/, '') === s)).map((p) => p.title);
}
