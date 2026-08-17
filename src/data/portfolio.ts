// ---------------------------------------------------------------------------
// All portfolio copy lives here. Edit this file to update site content —
// no other file should contain hardcoded résumé content.
// Every fact below is taken directly from the two provided résumés.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Bharathi Priya Y',
  roles: ['AI/ML Engineer', 'Data Analyst'],
  location: 'Chengalpattu, Tamil Nadu',
  email: 'bharathipriya768@gmail.com',
  phone: '8015780898',
  linkedin: 'https://linkedin.com/in/bharathipriyay',
  github: 'https://github.com/bharathipriya07',
  headline: 'Building Intelligent Systems from Data to AI',
  summary:
    'Final-year B.E. I’m a CSE ( Artificial Intelligence and Machine Learning), passionate about using technology to solve real-world problems. I enjoy working with Python, SQL, data analytics, and AI/ML, while continuously learning and building practical projects. I’m a curious and motivated learner who enjoys turning ideas into simple, meaningful solutions.',
  resumeFile: '/assets/Bharathi_Priya_Resume.pdf',
  photo: '/assets/profile.jpg',
}

export const about = {
  
  heading: 'About Me',
  paragraphs: [
    'I’m a final-year AI & Machine Learning engineering student at Adhiparasakthi Engineering College with a CGPA of 8.7. I enjoy building things that solve real problems, especially where AI, data, and software come together.I’ve worked on GenAI, NLP, Machine Learning, AI Agents, Full-Stack Development, and Data Analytics. From building AI-powered applications and chatbots to creating Power BI and Tableau dashboards, I like turning ideas into practical solutions. I’m always curious to learn, experiment with new technologies, and improve through every project I work on.',
  ],
  stats: [
    { label: 'CGPA', value: '8.7', suffix: '/10' },
    { label: 'AI/ML Projects', value: '4', suffix: '+' },
    { label: 'BI Dashboards', value: '5', suffix: '+' },
    { label: 'Certifications', value: '10', suffix: '+' },
  ],
}

export const aimlSkills = [
  { name: 'Python', level: 92 },
  { name: 'Machine Learning (Scikit-learn)', level: 86 },
  { name: 'NLP & Chatbot Development', level: 82 },
  { name: 'Generative AI (Gemini APIs)', level: 82 },
  { name: 'Flask / Streamlit', level: 84 },
  { name: 'Java / Spring Boot', level: 76 },
  { name: 'REST APIs', level: 78 },
  { name: 'Git / GitHub', level: 86 },
]

export const dataAnalystSkills = [
  { name: 'SQL', level: 88 },
  { name: 'Power BI (DAX, Power Query)', level: 90 },
  { name: 'Tableau', level: 82 },
  { name: 'Advanced Excel', level: 86 },
  { name: 'Python (Pandas, NumPy)', level: 88 },
  { name: 'Exploratory Data Analysis', level: 85 },
  { name: 'Matplotlib', level: 76 },
  { name: 'MySQL / SQLite', level: 80 },
]

export const toolset = [
  'Python', 'Java', 'SQL', 'HTML/CSS', 'Scikit-learn', 'Pandas', 'NumPy',
  'Matplotlib', 'Gemini API', 'Flask', 'Streamlit', 'Spring Boot',
  'Power BI', 'Tableau', 'DAX', 'Power Query', 'MySQL', 'SQLite',
  'Git', 'GitHub', 'Node.js', 'Jupyter Notebook', 'VS Code', 'Excel',
  'PowerPoint', 'TensorFlow',
]

export interface SkillGroup {
  title: string
  icon: 'Code2' | 'Cpu' | 'Database' | 'Cloud' | 'Tools' | 'Star'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    icon: 'Code2',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    title: 'AI / ML & NLP',
    icon: 'Cpu',
    items: ['Scikit-learn', 'NLP', 'Generative AI', 'Gemini API'],
  },
  {
    title: 'Analytics & BI',
    icon: 'Star',
    items: ['Power BI', 'Tableau', 'Advanced Excel', 'Power Query'],
  },
  {
    title: 'Backend & Databases',
    icon: 'Database',
    items: ['Flask', 'Streamlit', 'Spring Boot', 'MySQL', 'SQLite'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
  {
    title: 'Specialized Domains',
    icon: 'Cloud',
    items: ['Data Science','Data Analytics', 'Machine Learning', 'NLP', 'Generative AI'],
  },
]

export type ProjectCategory =
  | 'AI/ML'
  | 'NLP'
  | 'Generative AI'
  | 'Data Analytics'
  | 'Dashboards'
  | 'Full Stack'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  tech: string[]
  summary: string
  highlights: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'Water-Intake-Tracker',
    title: 'AI-Based Water Intake Tracker',
    category: 'AI/ML',
    tech: ['Python', 'Gemini API', 'Streamlit'],
    summary:
      'A personalized, ML-driven hydration tracker that computes daily intake goals from user activity and environmental inputs, powered by the Gemini API.',
    highlights: [
      'Dynamically computes personalized hydration goals from activity and environmental inputs',
      'Interactive Streamlit dashboard with smart reminders, gamification, and voice input',
      'Tested across 5+ user profiles, achieving consistent goal accuracy',
    ],
  },
  {
    id: 'Ticket-Booking-Chatbot',
    title: 'Online Chatbot for Ticket Booking System',
    category: 'NLP',
    tech: ['Python', 'NLP', 'Generative AI'],
    summary:
      'A multilingual AI-powered chatbot for museum ticket reservations, handling conversation flow and booking end-to-end.',
    highlights: [
      'Multilingual conversation support (2+ languages) with NLP-based dialogue flows',
      'Estimated 60% reduction in manual booking steps through automation',
      'Integrated payment gateway and an analytics dashboard for booking-trend visibility',
    ],
  },
  {
    id: 'E-commerce-webapp',
    title: 'E-Commerce Web Application',
    category: 'Full Stack',
    tech: ['Spring Boot', 'REST APIs', 'HTML/CSS/JS'],
    summary:
      'A full-stack e-commerce platform with RESTful APIs connecting the front end and back end, covering product, cart, and order management.',
    highlights: [
      'Designed RESTful APIs connecting front-end and back-end layers',
      'Applied structured data modelling for product, cart, and order management',
      'Built as part of the GB Tech Java Full Stack internship',
    ],
  },
  {
    id: 'Revenue-Customer-Transporter-Dashboard',
    title: 'Revenue, Customer & Transporter Performance Dashboard',
    category: 'Data Analytics',
    tech: ['Power BI', 'Tableau', 'DAX'],
    summary:
      'An interactive BI dashboard monitoring revenue, profit, expenses, customer performance, and transporter efficiency.',
    highlights: [
      'Dynamic KPIs, DAX measures, and drill-through reports for data-driven decisions',
      'Customer segmentation and transporter payment analysis via interactive visuals',
      'Monthly revenue and profitability reports with advanced filtering and slicers',
    ],
  },
  {
    id: 'Freight-Operations-Dashboard',
    title: 'Freight Operations Data Analysis Dashboard',
    category: 'Data Analytics',
    tech: ['Power BI', 'DAX', 'Power Query'],
    summary:
      'An end-to-end freight operations dashboard analyzing logistics performance across shipments and routes.',
    highlights: [
      'KPIs for shipment volume, revenue, delivery status, route profitability, and cost',
      'Trend identification in freight movement and transporter utilization',
      'Interactive drill-down reports supporting operational planning',
    ],
  },
  {
    id: 'Social-Media-Performance-Dashboard',
    title: 'Social Media Performance Analysis Dashboard',
    category: 'Data Analytics',
    tech: ['Power BI'],
    summary:
      'A campaign-performance dashboard tracking engagement metrics across multiple social media platforms.',
    highlights: [
      'Monitors impressions, reach, clicks, engagement rate, and audience growth',
      'Cross-platform performance comparison to identify top-performing content',
      'Automated marketing reporting with dynamic Power BI filters',
    ],
  },
  {
    id: 'Student-Performance-Analysis',
    title: 'Student Performance Analysis',
    category: 'Data Analytics',
    tech: ['Python', 'Pandas', 'Power BI', 'Excel'],
    summary:
      'Analysed student marks, attendance and subject-wise performance to identify pass percentage and weak areas for targeted interventions.',
    highlights: [
      'Data cleaning and exploratory analysis to surface subject-wise weak areas',
      'Computed pass percentage, attendance correlations and trend visualizations',
      'Delivered actionable insights through reports and a Power BI dashboard for educators',
    ],
  },
  {
    id: 'Fleet-Maintenance-Dashboard',
    title: 'Fleet Maintenance & Vehicle Efficiency Analytics Dashboard',
    category: 'Dashboards',
    tech: ['Power BI', 'SQL', 'Python'],
    summary:
      'A professional dashboard focused on fleet maintenance, vehicle efficiency, operational performance and maintenance trends to guide operational decisions.',
    highlights: [
      'KPIs for fuel efficiency, mean time between failures, maintenance schedules and downtime analysis',
      'Operational performance tracking with route- and vehicle-level drill-downs',
      'Actionable maintenance and fuel-efficiency insights presented through Power BI reports',
    ],
  },
  {
    id: 'Fake-News-Detection',
    title: 'Fake News Detection (NLP)',
    category: 'NLP',
    tech: ['Python', 'NLP', 'Scikit-learn'],
    summary:
      'A Fake News Detection project developed during an AI/ML internship using NLP pipelines and classical ML classifiers to flag likely misinformation.',
    highlights: [
      'Text preprocessing, tokenization and TF-IDF feature pipelines',
      'Model training and evaluation with cross-validation and confusion analysis',
      'Focused on explainability to assist future model improvements',
    ],
  },
]

export const experience = [
  {
    company: 'Decode Lab',
    role: 'AI Intern',
    category: 'AI/ML',
    period: 'Internship',
    points: [
      'Worked on a rule-based AI chatbot integrating deterministic dialog rules with ML fallbacks',
      'Implemented data classification pipelines using AI models for content tagging and routing',
      'Designed and prototyped AI recommendation logic for personalized suggestions',
    ],
  },
  {
    company: 'TVK Technologies',
    role: 'AI/ML Intern',
    category: 'AI/ML',
    period: 'Internship',
    points: [
      'Developed a Fake News Detection prototype using NLP preprocessing and classical ML classifiers',
      'Built evaluation pipelines for text vectorization, cross-validation and error analysis',
    ],
  },
  {
    company: 'AL Arsh Freight Carrier',
    role: 'Data Analyst Intern',
    category: 'Data Analytics',
    period: 'Present',
    current: true,
    points: [
      'Performing data analytics and producing business insights to support operations',
      'Developing dashboards and reports to monitor fleet and transport KPIs',
    ],
  },
  {
    company: 'GB Tech',
    role: 'Java Full Stack Intern',
    category: 'Full Stack',
    period: 'June 2025 – July 2025',
    points: [
      'Built and maintained responsive front-end components in HTML, CSS, and JavaScript, contributing to 3+ customer-facing UI modules',
      'Collaborated in a team of 5 to design and implement a Spring Boot e-commerce backend with product catalogue, cart, and order-management REST APIs',
    ],
  },
]

export const education = [
  {
    school: 'Adhiparasakthi Engineering College',
    degree: 'B.E. — CSE (Artificial Intelligence & Machine Learning)',
    period: '2023 – 2027 (Pursuing)',
    detail: 'CGPA: 8.70 / 10',
  },
]

export const certifications = [
  {
    title: 'Generative AI in Data Analytics',
    issuer: 'Meta & Google Cloud',
    year: '2024',
  },
  {
    title: 'GenAI-Powered Data Analytics Job Simulation',
    issuer: 'Tata',
    year: '2024',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'IBM / Cognitive Class',
    year: '2024',
  },
  {
    title: 'SQL Bootcamp',
    issuer: 'Certification',
    year: '2024',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
