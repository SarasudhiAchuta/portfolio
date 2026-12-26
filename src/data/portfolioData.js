export const PROFILE = {
  name: 'Sarasudhi Achuta',
  role: 'Aspiring Cloud Engineer',
  tagline:
    'Building serverless AWS architectures, modern React interfaces, and reliable web applications.',
  summary:
    'Aspiring Cloud Engineer focused on turning real-world workflows into scalable, reliable software—from AWS serverless systems powered by S3, Lambda, API Gateway, and DynamoDB to responsive React and TypeScript applications.',
  availability: 'Open to Cloud Engineering, Full-Stack & Frontend Roles',
  photoUrl: 'https://avatars.githubusercontent.com/u/229261736?v=4',
  githubUrl: 'https://github.com/SarasudhiAchuta',
  linkedinUrl: 'https://www.linkedin.com/in/sarasudhi-achuta-b8a3252a6/',
  publicReposCount: 12,
};

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend & UI Engineering',
    accent: 'bg-[#E4EEEA]',
    description:
      'Crafting responsive, accessible user interfaces with modern component architectures.',
    skills: [
      'React 19',
      'JavaScript (ES6+)',
      'TypeScript',
      'Tailwind CSS v4',
      'Vite',
      'HTML5 & CSS3',
    ],
  },
  {
    title: 'Backend, APIs & Data',
    accent: 'bg-[#A9CDB8]',
    description:
      'Designing structured APIs, authentication flows, and analytical workflows.',
    skills: [
      'REST API Design',
      'JWT Authentication',
      'Role-Based Access Control',
      'Python',
      'Jupyter Notebook',
    ],
  },
  {
    title: 'AWS Cloud & Serverless',
    accent: 'bg-[#3E8E7E]',
    description:
      'Deploying scalable, low-maintenance applications using managed AWS services.',
    skills: [
      'Amazon S3',
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'IAM Roles',
      'Amazon SNS',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack & Cloud',
  'Frontend & UI',
  'AI & Data',
];

export const PROJECTS = [
  {
    id: 'hospital-booking',
    number: '01',
    title: 'Hospital Appointment Booking',
    subtitle: 'Serverless Healthcare Scheduling on AWS',
    category: 'Full-Stack & Cloud',
    featured: true,
    accentGradient: 'from-[#123B36] via-[#0B2723] to-[#3E8E7E]/55',
    badgeColor: 'border-[#A9CDB8]/45 bg-[#123B36]/90 text-[#E4EEEA]',
    stack: ['React', 'Amazon S3', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'SNS'],
    shortSummary:
      'Serverless hospital appointment booking web app hosted on Amazon S3 with AWS Lambda, DynamoDB storage, and SNS notifications.',
    problem:
      'Traditional appointment portals require always-on servers to process patient bookings, store schedules, and trigger confirmation alerts.',
    solution:
      'Built a responsive React frontend deployed on Amazon S3 and integrated it with API Gateway, AWS Lambda functions, DynamoDB, IAM roles, and SNS topics.',
    outcome:
      'Automates appointment persistence and notification delivery in an event-driven serverless cloud architecture.',
    repoUrl: 'https://github.com/SarasudhiAchuta/hospital-appointment-booking',
  },
  {
    id: 'ai-health-monitor',
    number: '02',
    title: 'AI Health Monitor & Diagnosis',
    subtitle: 'TypeScript Health Monitoring Application',
    category: 'AI & Data',
    featured: true,
    accentGradient: 'from-[#0B2723] via-[#123B36] to-[#3E8E7E]/55',
    badgeColor: 'border-[#3E8E7E]/70 bg-[#123B36]/90 text-[#A9CDB8]',
    stack: ['TypeScript', 'Web UI', 'Health Tech'],
    shortSummary:
      'TypeScript-powered health monitoring and diagnostic interface structured for clarity and type-safe application logic.',
    problem:
      'Health tracking interfaces need clean data presentation and strict type safety to prevent input and state errors.',
    solution:
      'Structured the frontend workflow in TypeScript to keep health monitoring states predictable and easy to extend.',
    outcome:
      'Establishes a strongly typed foundation for health monitoring and diagnostic workflows.',
    repoUrl: 'https://github.com/SarasudhiAchuta/ai-health-monitor--diagnosis',
  },
  {
    id: 'weather-dashboard',
    number: '03',
    title: 'Real-Time Weather Dashboard',
    subtitle: 'Multi-Location Forecast & Telemetry App',
    category: 'Frontend & UI',
    featured: true,
    accentGradient: 'from-[#123B36] via-[#3E8E7E]/45 to-[#A9CDB8]/25',
    badgeColor: 'border-[#A9CDB8]/45 bg-[#123B36]/90 text-[#E4EEEA]',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Weather API'],
    shortSummary:
      'Real-time weather monitoring dashboard displaying forecasts, wind speed, and humidity metrics across multiple locations.',
    problem:
      'Users checking changing weather conditions across cities need fast access to live temperature, wind, and humidity metrics in one view.',
    solution:
      'Connected live weather API data with JavaScript DOM updates to calculate and render current conditions and forecasts dynamically.',
    outcome:
      'Provides immediate, location-based weather reporting with clean visual indicators.',
    repoUrl: 'https://github.com/SarasudhiAchuta/weather-dashboard-website',
  },
];

export const INTERNSHIPS = [
  {
    id: 'intern-aicte',
    role: 'Technical Intern',
    organization: 'AICTE Internship',
    duration: 'Sep 2025',
    description:
      'Completed hands-on technical tasks using Python and Jupyter Notebook, documenting structured analysis and problem-solving workflows.',
    skills: ['Python', 'Jupyter Notebook', 'Data Analysis'],
    link: 'https://github.com/SarasudhiAchuta/Aicte-internship',
  },
  {
    id: 'intern-codealpha',
    role: 'Project Intern',
    organization: 'CodeAlpha',
    duration: 'Sep 2025 – Oct 2025',
    description:
      'Delivered multi-stage practical coding tasks in Jupyter Notebook focused on analytical implementation and clean documentation.',
    skills: ['Python', 'Jupyter Notebook', 'Problem Solving'],
    link: 'https://github.com/SarasudhiAchuta/codealpha_task-2',
  },
  {
    id: 'intern-codec',
    role: 'Cloud Computing Intern',
    organization: 'Codec Technologies Pvt. Ltd.',
    duration: 'Sep 15, 2025 – Oct 15, 2025',
    description:
      'Completed a 1-month AICTE & ICAC approved Cloud Computing internship program (Google for Education Partner) with practical deliverables documented on GitHub.',
    skills: ['Cloud Computing', 'AWS Workflows', 'Git & GitHub'],
    link: 'https://github.com/SarasudhiAchuta/codec-techology',
  },
];

export const EDUCATION = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Centurion University of Technology and Management, Paralakhemundi',
    period: '2023 – 2027 Passout',
    score: 'Expected Graduation: 2027',
    highlights: [
      'Cloud Computing & AWS Serverless Architecture',
      'Full-Stack Web Development (React, TypeScript, REST APIs)',
      'NPTEL Cloud Computing (Elite, 78%) & Hackathon Participation',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Intermediate (10+2 / Higher Secondary)',
    institution: 'Higher Secondary Education',
    period: '2023 Passout',
    score: 'Completed: 2023',
    highlights: [
      'Mathematics, Physics, and Analytical Foundations',
    ],
  },
];

export const CERTIFICATES = [
  {
    id: 'cert-nptel-cloud',
    badge: 'ELITE • 78% Score',
    category: 'NPTEL Online Certification',
    title: 'Cloud Computing (12-Week Course)',
    issuer: 'NPTEL • Indian Institute of Technology Kharagpur',
    subtitle: 'Funded by the MoE, Govt. of India • SWAYAM',
    date: 'Jul – Oct 2026',
    summary:
      'Consolidated score of 78% (Online Assignments: 25/25, Proctored Exam: 52.5/75).',
    metrics: [
      { label: 'Consolidated Score', value: '78%' },
      { label: 'Online Assignments', value: '25 / 25' },
      { label: 'Proctored Exam', value: '52.5 / 75' },
    ],
    signatory: 'Prof. Haimanti Banerji • Coordinator, NPTEL IIT Kharagpur',
    credentialId: 'Roll No: NPTEL26CS150S671400036',
    credentialUrl: '',
  },
  {
    id: 'cert-codec-intern',
    badge: 'AICTE & ICAC Approved',
    category: 'Certificate of Internship',
    title: 'Cloud Computing Intern',
    issuer: 'Codec Technologies Pvt. Ltd.',
    subtitle: '1 Month AICTE & ICAC Approved • Google for Education Partner',
    date: '15/09/2025 – 15/10/2025',
    summary:
      'Successfully completed the 1-month AICTE & ICAC approved Cloud Computing internship program.',
    metrics: [
      { label: 'Role', value: 'Cloud Computing Intern' },
      { label: 'Duration', value: '1 Month' },
      { label: 'Approval', value: 'AICTE & ICAC' },
    ],
    signatory: 'Dr. Anurag Shrivastava • Program Manager',
    credentialId: 'AICTE ID: CORPORATE6759d549ce59e1733940553',
    credentialUrl: 'https://www.linkedin.com/in/sarasudhi-achuta-b8a3252a6/',
  },
  {
    id: 'cert-novitech-fullstack',
    badge: '30-Day MasterClass',
    category: 'Certificate of Completion',
    title: 'Full Stack Development MasterClass',
    issuer: 'NoviTech R&D Private Limited',
    subtitle: 'ISO 9001:2015 Certified Company',
    date: 'Jul 01 – Aug 04, 2025',
    summary:
      'Completed an intensive 30-day hands-on MasterClass covering end-to-end Full Stack Development.',
    metrics: [
      { label: 'Program', value: '30 Days MasterClass' },
      { label: 'Focus', value: 'Full Stack Development' },
      { label: 'Period', value: 'Jul 01 – Aug 04, 2025' },
    ],
    signatory: 'Mr. S. Bharani Chandar & Mr. A. Vinothkumar • NoviTech R&D Pvt. Ltd.',
    credentialId: 'ID: NT_B3FSDE196',
    credentialUrl: 'https://www.linkedin.com/in/sarasudhi-achuta-b8a3252a6/',
  },
  {
    id: 'cert-adobe-hackathon',
    badge: 'National Hackathon',
    category: 'Certificate of Participation',
    title: 'Adobe India Hackathon',
    issuer: 'Adobe & Unstop',
    subtitle: 'Round 1 — Online MCQ Assessment + Coding',
    date: 'Round 1 Qualifier',
    summary:
      'Participated in Round 1 (Online MCQ Assessment + Coding) representing Centurion University of Technology and Management, Paralakhemundi as Team TEAM DARK.',
    metrics: [
      { label: 'Round', value: 'Round 1 (MCQ + Coding)' },
      { label: 'Team', value: 'TEAM DARK' },
      { label: 'Organised By', value: 'Adobe & Unstop' },
    ],
    signatory: 'Adobe India Hackathon • Organised by Adobe on Unstop',
    credentialId: 'Team: TEAM DARK (CUTM, Paralakhemundi)',
    credentialUrl: 'https://www.linkedin.com/in/sarasudhi-achuta-b8a3252a6/',
  },
];
