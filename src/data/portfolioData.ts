import employeeSelfServiceDashboard from '../assets/images/project_employee_self_service_dashboard.jpg';
import employeeSelfServiceRequests from '../assets/images/project_employee_self_service_requests.jpg';
import employeeSelfServiceLogin from '../assets/images/project_employee_self_service_login.jpg';
import plantGateManagementImage from '../assets/images/project_plant_gate_management.jpg';
import salesForceDashboard from '../assets/images/project_sales_force_dashboard.jpg';
import salesForceTracking from '../assets/images/project_sales_force_tracking.jpg';
import technicalSalesOfficerImage from '../assets/images/project_technical_sales_officer.jpg';
import blackTigerHomepage from '../assets/images/project_black_tiger_homepage.jpg';
import blackTigerJananiAi from '../assets/images/project_black_tiger_janani_ai.jpg';

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'database' | 'tooling';

export type TechIconKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'javascript'
  | 'nodejs'
  | 'express'
  | 'postgresql'
  | 'mongodb'
  | 'mongodb'
  | 'mysql'
  | 'sequelize'
  | 'prisma'
  | 'redis'
  | 'swagger'
  | 'zod'
  | 'aws'
  | 'docker'
  | 'postman'
  | 'git'
  | 'github'
  | 'jira';

export interface SkillItem {
  id: TechIconKey;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  role: string;
  summary: string;
}

export type ProjectCategory = 'all' | 'fullstack' | 'backend' | 'ai';

export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  images: { src: string; alt: string }[];
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'college' | 'diploma';
  period: string;
  title: string;
  institution: string;
  location: string;
  scoreOrRole: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Aritra Sarkar',
  shortName: 'Aritra',
  email: 'aritras1999@gmail.com',
  phone: '+91 82408 58582',
  location: 'Kolkata, India',
  currentRole: 'Software Engineer · Goldstone Cements Limited',
  educationSummary: 'Future Institute of Engineering & Management',
  githubUrl: 'https://github.com/Aritra-901',
  linkedinUrl: 'https://www.linkedin.com/in/aritra-sarkar-a29078243',
  portraitImage: '/photo.jpg',
  portraitAlt: 'Portrait of Aritra Sarkar, Full Stack Developer',
  headline: 'Building dependable software and efficient workflows.',
  bio: 'Full Stack Developer with nearly 4 years of experience building secure, scalable enterprise applications, with a strong focus on backend engineering. Skilled in Node.js, Express.js, PostgreSQL, and MySQL, with front-end delivery in React.js and Next.js. Experienced in AWS, Docker, and LLM integration.',
  typewriterRoles: [
    'Full Stack Developer',
    'Node.js · React.js · Next.js',
    'Enterprise Backend Engineer',
    'AI & LLM Integration Developer',
  ],
};

export const HERO_METRICS = [
  { count: 4, prefix: 'Nearly ', suffix: ' years', label: 'Full Stack Development' },
  { count: 10, prefix: '', suffix: '+', label: 'Projects Delivered' },
  { count: 2, prefix: '', suffix: '', label: 'Engineering Qualifications' },
];

export const CORE_SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    role: 'Component Architecture',
    summary: 'Modular SPAs, custom hooks, state synchronization, and responsive interactive UIs.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    role: 'React Framework',
    summary: 'Production web interfaces, server-rendered pages, and dealer administration panels.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    role: 'Typed Application Development',
    summary: 'Typed application code for safer full-stack feature development.',
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    role: 'Application Language',
    summary: 'Modern JavaScript for responsive frontend features and full-stack development.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    role: 'Backend Runtime',
    summary: 'Secure enterprise APIs, scheduled jobs, real-time services, and background processing.',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    role: 'REST API Development',
    summary: 'Backend APIs, authentication, business logic, and integrations for web applications.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    role: 'Relational Database',
    summary: 'Relational schemas, transactions, data integrity, and enterprise application storage.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    role: 'Relational Database',
    summary: 'Normalized schemas, stored procedures, transactional integrity, and reporting queries.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    role: 'Document Database',
    summary: 'Document-oriented data storage and application persistence.',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    role: 'Caching & Queues',
    summary: 'Fast data access and queue-based background processing.',
  },
  {
    id: 'sequelize',
    name: 'Sequelize',
    category: 'backend',
    role: 'ORM',
    summary: 'Structured relational database access and model management.',
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'backend',
    role: 'Database ORM',
    summary: 'Type-safe database queries and schema-managed persistence.',
  },
  {
    id: 'swagger',
    name: 'Swagger / OpenAPI',
    category: 'backend',
    role: 'API Documentation',
    summary: 'Documented REST endpoints and interactive API specifications.',
  },
  {
    id: 'zod',
    name: 'Zod',
    category: 'backend',
    role: 'Input Validation',
    summary: 'Schema-based validation for secure and predictable API inputs.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'tooling',
    role: 'Containerization',
    summary: 'Multi-stage container builds, reproducible local stacks, and portable deployments.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tooling',
    role: 'Collaboration & CI',
    summary: 'Pull request reviews, automated workflows, issue tracking, and release pipelines.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tooling',
    role: 'Version Control',
    summary: 'Source control and collaborative development workflows.',
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'tooling',
    role: 'Project Tracking',
    summary: 'Issue tracking and team project workflows.',
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'tooling',
    role: 'API Testing',
    summary: 'REST endpoint testing and API workflow validation.',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'tooling',
    role: 'EC2 · S3 · SQS',
    summary: 'Cloud deployments, object storage, and queue-based background processing.',
  },
];

export const EXTENDED_STACK = [
  'RESTful APIs',
  'WebSockets',
  'Cron Jobs',
  'AWS S3 & SQS',
  'Docker Compose',
  'Nginx',
  'JWT & Refresh Tokens',
  'OAuth 2.0 · RBAC · NextAuth',
  'Tailwind CSS · Material UI · Ant Design · Bootstrap',
  'Sarvam AI · Firebase Cloud Messaging · Google Maps',
  'Microsoft 365 · ExcelJS · PDFKit',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'employee-self-service',
    title: 'Employee Self Service Portal',
    kicker: 'HRMS · Attendance · Employee Experience',
    category: 'fullstack',
    year: '2024 – Present',
    images: [
      { src: employeeSelfServiceDashboard, alt: 'Employee Self Service dashboard and attendance summary' },
      { src: employeeSelfServiceRequests, alt: 'Employee Self Service requests and employee services page' },
      { src: employeeSelfServiceLogin, alt: 'Employee Self Service sign-in page' },
    ],
    summary: 'A role-based HR platform for attendance regularization, leave, rosters, payslips, travel claims, recruitment, and performance goals.',
    architecture: 'Built with Node.js, Express.js, React.js, PostgreSQL, Prisma, JWT authentication, RBAC, and scheduled jobs. Includes Microsoft 365 user synchronization and scheduled reporting.',
    highlights: [
      'Centralized employee attendance, leave, rosters, payslips, and travel claims',
      'Added recruitment and performance-goal workflows with role-based access',
      'Synchronized users with Microsoft 365 and automated scheduled reports',
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'Vite', 'PostgreSQL', 'Prisma', 'JWT', 'RBAC', 'node-cron'],
  },
  {
    id: 'material-handling-gate-management',
    title: 'Material Handling & Gate Management',
    kicker: 'Plant Operations · Gate, Weighbridge & Dispatch',
    category: 'fullstack',
    year: '2024 – Present',
    images: [
      { src: plantGateManagementImage, alt: 'Black Tiger Cement plant gate management sign-in page' },
    ],
    summary: 'A real-time plant operations system for visitor and truck passes, weighbridge updates, material quality checks, and dispatch tracking.',
    architecture: 'Built with Node.js, Express.js, React.js, MySQL, Sequelize, and WebSockets, with external logistics and invoicing integrations. Packaged for Windows using Electron.',
    highlights: [
      'Digitized gate passes, weighbridge activity, and dispatch workflows',
      'Added quality checks for coal, limestone, and bamboo deliveries',
      'Packaged the desktop client as a Windows installer with Electron',
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'Sequelize', 'WebSocket', 'Electron'],
  },
  {
    id: 'sales-force-automation',
    title: 'Sales Force Automation',
    kicker: 'Field Sales · Routes, Claims & Analytics',
    category: 'fullstack',
    year: '2024 – Present',
    images: [
      { src: salesForceDashboard, alt: 'Sales Force Automation visits and orders dashboard' },
      { src: salesForceTracking, alt: 'Sales Force Automation field visit tracking map and history' },
    ],
    summary: 'A field sales platform for GPS attendance, geofenced visits, journey planning, claims, stock audits, and team analytics.',
    architecture: 'Developed with Node.js, Express.js, React.js, PostgreSQL, and Sequelize, integrating Google Maps, AWS S3, push notifications, and automated reporting.',
    highlights: [
      'Added GPS attendance and geofenced field activity',
      'Built journey planning, claims, stock audits, and sales analytics',
      'Integrated maps, push notifications, and scheduled reports',
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'Sequelize', 'Google Maps', 'AWS S3'],
  },
  {
    id: 'tso-dealer-platform',
    title: 'Technical Sales Officer & Dealer Platform',
    kicker: 'Dealer Admin · Orders, Ledgers & Background Jobs',
    category: 'backend',
    year: '2024 – Present',
    images: [
      { src: technicalSalesOfficerImage, alt: 'Technical Sales Officer dealer administration dashboard' },
    ],
    summary: 'A sales and dealer management platform for orders, ledgers, targets, and field visits, supported by queued background processing.',
    architecture: 'Built with Node.js, Express.js, Next.js, TypeScript, PostgreSQL, Prisma, Redis, AWS SQS/S3, Docker, and Swagger.',
    highlights: [
      'Built dealer, order, ledger, sales-target, and visit management',
      'Delivered a Next.js administration experience',
      'Added queue-based processing and documented APIs',
    ],
    stack: ['Node.js', 'Express.js', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'AWS SQS/S3', 'Docker'],
  },
  {
    id: 'black-tiger-janani',
    title: 'Black Tiger Website · JANANI AI',
    kicker: 'Corporate Website · AI Product Assistant',
    category: 'ai',
    year: 'Project',
    images: [
      { src: blackTigerHomepage, alt: 'Black Tiger Cement corporate website homepage' },
      { src: blackTigerJananiAi, alt: 'Black Tiger Cement JANANI AI product guidance page' },
    ],
    summary: 'A responsive corporate website with an AI chatbot that helps visitors with product and quantity guidance, plus a cement calculator and installable PWA.',
    architecture: 'Built with React.js, Vite, Tailwind CSS, and Express.js, integrating the Sarvam AI API and progressive web app capabilities.',
    highlights: [
      'Added conversational product and quantity guidance',
      'Built a cement calculator and installable PWA experience',
      'Integrated the Sarvam AI API with the website backend',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Express.js', 'Sarvam AI API', 'PWA'],
  },
];

export const JOURNEY_ENTRIES: TimelineEntry[] = [
  {
    id: 'goldstone-software-engineer',
    type: 'experience',
    period: 'Nov 2024 – Present',
    title: 'Software Engineer',
    institution: 'Goldstone Cements Limited',
    location: 'Kolkata, India',
    scoreOrRole: 'Full-Time',
    summary: 'Leading end-to-end development of four enterprise systems: HRMS, plant operations, sales force automation, and dealer management.',
    highlights: [
      'Designed JWT and revocable refresh-token authentication, RBAC, PIN lockout, device binding, and audit alerts',
      'Built real-time plant workflows for gates, weighbridge, quality checks, and dispatch',
      'Designed PostgreSQL/MySQL schemas with transactions, migrations, Redis, and AWS SQS',
      'Delivered responsive dashboards, exports, Docker deployments, and an LLM-powered chatbot',
    ],
  },
  {
    id: 'kaizen-junior-developer',
    type: 'experience',
    period: 'Jan 2023 – Oct 2024',
    title: 'Junior Software Developer',
    institution: 'Kaizen IT Services Pvt. Ltd',
    location: 'Kolkata, India',
    scoreOrRole: 'Full-Time',
    summary: 'Developed order-processing and task-management systems to improve accuracy, communication, and completion times.',
    highlights: [
      'Created orders with product selection, dealer mapping, and downloadable invoices',
      'Built task assignment, status tracking, reminders, and automated email notifications',
    ],
  },
  {
    id: 'future-institute-btech',
    type: 'college',
    period: '2019 – 2022',
    title: 'Bachelor of Technology in Electronics & Communication',
    institution: 'Future Institute of Engineering & Management',
    location: 'Kolkata, West Bengal',
    scoreOrRole: '83.5%',
    summary: 'Bachelor of Technology degree in Electronics and Communication Engineering.',
    highlights: [],
  },
  {
    id: 'shree-ramkrishna-diploma',
    type: 'diploma',
    period: '2016 – 2019',
    title: 'Diploma in Electronics & Telecommunication',
    institution: 'Shree Ramkrishna Institute of Science & Technology',
    location: 'Kolkata, West Bengal',
    scoreOrRole: '75.4%',
    summary: 'Diploma in Electronics and Telecommunication Engineering.',
    highlights: [],
  },
];
