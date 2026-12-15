export const RESUME_PDF_FILENAME = 'Mohd-Tufail-Ansari-Resume.pdf';

export const RESUME_PDF_URL = `${import.meta.env?.BASE_URL || '/'}${RESUME_PDF_FILENAME}`;

export const PROFILE = {
  name: 'Mohd Tufail Ansari',
  shortName: 'Tufail.dev',
  initials: 'MTA',
  title: 'Frontend Developer',
  headlineRole: 'Frontend Developer · React.js & UI Engineer',
  phone: '8898481171',
  phoneHref: 'tel:+918898481171',
  email: 'tufailansari79@gmail.com',
  location: 'Mumbai, Matunga 400019',
  experienceYears: '5+',
  summary:
    'Frontend Developer with 5+ years of experience delivering responsive websites, CMS platforms and interactive web applications. Specialized in React.js, JavaScript & TypeScript frontend engineering—building Super Admin dashboards, cybersecurity portals and IoT telemetry interfaces. Also builds dynamic WordPress websites using ACF, with strengths in reusable UI components, API integration, state management and responsive design.',
  languages: ['English', 'Hindi', 'Marathi', 'Urdu'],
  stats: [
    { value: '5+ Yrs', label: 'Frontend Engineering' },
    { value: '7+', label: 'Enterprise React Apps' },
    { value: '33+', label: 'Live WordPress Sites' },
    { value: '70+', label: 'RTK Query Modules' },
  ],
};

export const MARQUEE_STACK = [
  'React.js 18/19',
  'JavaScript ES6+',
  'TypeScript',
  'Next.js',
  'Redux Toolkit',
  'RTK Query',
  'Framer Motion',
  'GSAP & ScrollTrigger',
  'Radix UI',
  'Chakra UI',
  'Material UI',
  'WordPress & ACF',
  'Vite',
  'Socket.IO',
  'Recharts & Chart.js',
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js'],
  },
  {
    id: 'ui',
    label: 'UI Frameworks',
    items: ['Bootstrap 5', 'Chakra UI', 'Material UI', 'Radix UI'],
  },
  {
    id: 'state',
    label: 'State & Forms',
    items: ['Redux Toolkit', 'RTK Query', 'React Hook Form', 'Yup'],
  },
  {
    id: 'backend',
    label: 'APIs & Data',
    items: ['REST APIs', 'Node.js', 'Express.js', 'MySQL'],
  },
  {
    id: 'cms',
    label: 'CMS & E-commerce',
    items: ['WordPress', 'WooCommerce', 'Shopify', 'Magento'],
  },
  {
    id: 'tools',
    label: 'Tools & Libraries',
    items: ['Vite', 'i18next', 'Socket.IO', 'Recharts', 'Multer', 'Nodemailer'],
  },
  {
    id: 'builders',
    label: 'Page Builders',
    items: ['Elementor', 'Oxygen', 'WPBakery'],
  },
];

export const EXPERIENCES = [
  {
    role: 'React.js Developer',
    company: 'Website Developer India Pvt Ltd',
    period: 'JAN 2025 – PRESENT',
    current: true,
    bullets: [
      'Developed React/TypeScript applications including Super Admin dashboards, cybersecurity platforms and IoT asset-monitoring portals.',
      'Implemented reusable UI, Redux Toolkit/RTK Query APIs, role-based access, responsive workflows, analytics and real-time features.',
    ],
  },
  {
    role: 'Senior WordPress Developer',
    company: 'Website Developer India Pvt Ltd',
    period: 'JUN 2023 – PRESENT',
    current: true,
    bullets: [
      'Developed and maintained 13+ WordPress websites using WordPress, HTML, CSS and JavaScript.',
      'Built the Ram Charan (DRC) website as a dynamic WordPress project using Advanced Custom Fields (ACF) for CMS-managed content.',
      'Created reusable dynamic sections for profile, books, leadership library, insights, articles, videos, testimonials and media features.',
      'Customized themes, templates and plugins, and delivered responsive layouts for desktop, tablet and mobile.',
    ],
  },
  {
    role: 'WordPress Developer',
    company: 'Marqetrix Web Solution',
    period: 'MAY 2022 – MAY 2023',
    bullets: [
      'Independently developed 20+ WordPress websites from scratch through deployment, managing the complete development lifecycle, including customization, responsive implementation and client-specific requirements.',
      'Handled theme setup and customization, page development, plugin integration, and client-specific features and content.',
      'Built and optimized responsive layouts for desktop, tablet and mobile devices.',
      'Maintained existing websites, updated content and functionality, resolved technical and layout issues, and supported ongoing improvements.',
    ],
  },
  {
    role: 'WordPress Developer – Internship',
    company: 'Qratechnology',
    period: 'NOV 2021 – APR 2022',
    bullets: [
      'Created and updated WordPress website pages and forms.',
      'Used WordPress themes and plugins to build and customize websites; resolved mobile and desktop layout issues.',
      'Coordinated with the team on page design, content updates and website requirements.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'amozit-dashboard',
    title: 'Amozit Dashboard',
    subtitle: 'Super Admin Platform',
    category: 'admin',
    categoryLabel: 'Super Admin',
    summary:
      'Super Admin dashboard for managing 7+ service verticals, operations, payments, subscriptions, real-time communications, and English/Arabic RTL localization.',
    highlightMetric: '70+ RTK Query Modules · 7+ Verticals',
    stack: ['React', 'TypeScript', 'Vite', 'RTK Query', 'Socket.IO', 'Zego WebRTC', 'Recharts'],
    bullets: [
      'Built a React, TypeScript and Vite Super Admin dashboard for 7+ service verticals, including bookings, e-commerce, products and discounts.',
      'Integrated 70+ RTK Query service modules and implemented RBAC, protected routes, reusable data tables, search, filters and validated forms.',
      'Delivered English/Arabic localization with RTL support, payment settlements, invoice downloads, onboarding and approval workflows.',
      'Added real-time chat and notifications with Socket.IO, voice calling with Zego WebRTC, plus subscriptions, CMS tools and Recharts analytics.',
    ],
    accent: 'cyan',
  },
  {
    id: 'aquila-i',
    title: 'Aquila I',
    subtitle: 'Cybersecurity SaaS & Custom CMS',
    category: 'security',
    categoryLabel: 'Cybersecurity & CMS',
    summary:
      'Cybersecurity SaaS frontend and Headless CMS interface featuring 13+ product/solution pages, dynamic SEO/sitemap generation, email OTP MFA flows, and media pipelines.',
    highlightMetric: '13+ Product Pages · Email OTP MFA',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Node.js', 'Express', 'MySQL'],
    bullets: [
      'Full-stack cybersecurity platform and custom Headless CMS built with React, TypeScript, Redux Toolkit, Node.js, Express and MySQL.',
      'Developed 13+ product/solution pages with rich-content publishing and dynamic SEO/sitemap generation using React, TypeScript and RTK Query.',
      'Built a secure Node.js/Express and MySQL backend with email OTP MFA, JWT revocation, AWS SES email delivery with reCAPTCHA, and media upload pipelines.',
    ],
    accent: 'violet',
  },
  {
    id: 'techsol-infosec',
    title: 'Techsol Infosec',
    subtitle: 'Enterprise Cybersecurity Web Platform & Custom CMS',
    category: 'security',
    categoryLabel: 'Cybersecurity & CMS',
    summary:
      '3-tier cybersecurity platform combining a React 19 public website, JWT-secured React Admin CMS, and REST API over a 10-table MySQL database.',
    highlightMetric: 'React 19 · 10-Table MySQL · 500MB Media',
    stack: ['React 19', 'TypeScript', 'React Router', 'Vite', 'Node.js', 'Express', 'MySQL', 'JWT', 'Multer', 'Nodemailer'],
    bullets: [
      'Developed a 3-tier cybersecurity platform with a React 19 public website, React Admin CMS and Node.js/Express REST API backed by MySQL.',
      'Designed a 10-table database and built a JWT-secured CMS with rich-text editing and CRUD management for services, solutions, team, careers and site settings.',
      'Implemented dynamic SEO metadata, Open Graph, JSON-LD, sitemap.xml and robots.txt generation.',
      'Built image/video uploads with Multer (up to 500MB), inquiry capture with Nodemailer SMTP, CORS security and a one-command startup script.',
    ],
    accent: 'emerald',
  },
  {
    id: 'vib360',
    title: 'VIB360',
    subtitle: 'IoT Asset & Engine Health Monitoring Platform',
    category: 'iot',
    categoryLabel: 'IoT & Data Viz',
    summary:
      'Installable PWA with separate Admin and Customer portals for live engine telemetry, real-time gauges, Google Maps asset distribution, and automated JWT rotation.',
    highlightMetric: '18 RTK Query Slices · Real-time Gauges & PWA',
    stack: ['React 18', 'TypeScript', 'RTK Query', 'Chakra UI', 'Highcharts', 'Chart.js', 'D3 Speedometer', 'Google Maps', 'PWA'],
    bullets: [
      'Built role-based IoT telemetry and asset-monitoring dashboards with separate Admin and Customer portals using React, TypeScript, React Router v7 and Chakra UI.',
      'Architected 18 RTK Query API slices with a custom baseQuery interceptor for automatic JWT access/refresh token rotation on 401 responses and periodic polling of live device metrics.',
      'Developed interactive visualizations and real-time gauges with Highcharts, Chart.js and D3 Speedometer to track engine health, RPM, torque, peak pressure, cylinder metrics and alarm trends.',
      'Integrated Google Maps with geocoding and custom markers to visualize customer and asset distributions on the Admin Dashboard.',
      'Built CRUD, search, pagination, bulk import and asset/device assignment workflows for customers, assets, device profiles, rule chains and alert time windows; packaged the platform as an installable PWA using vite-plugin-pwa.',
    ],
    accent: 'amber',
  },
  {
    id: 'goodtimes-admin',
    title: 'GoodTimes Admin Portal',
    subtitle: 'Operations, Finance & Event Management',
    category: 'admin',
    categoryLabel: 'Super Admin',
    summary:
      'Full-scale Radix UI Themes portal featuring light/dark themes, Framer Motion navigation, SheetJS Excel import/export, financial approvals, and Gitea CI/CD.',
    highlightMetric: '17+ Modular Services · Framer Motion & SheetJS',
    stack: ['React 18', 'TypeScript', 'Vite', 'Redux Toolkit', 'RTK Query', 'Radix UI', 'Framer Motion', 'Yup', 'SheetJS'],
    bullets: [
      'Developed a full-scale admin portal using React 18, TypeScript, Vite and Radix UI Themes, with light/dark themes and animated collapsible navigation using Framer Motion.',
      'Built a centralized Redux Toolkit and RTK Query API layer across 17+ modular services, with Bearer-token authentication, cache invalidation and protected role-based routes.',
      'Created Event, Venue and Customer workflows, including recurring event schedules, multi-image uploads, Yup validation and Excel import/export using SheetJS.',
      'Implemented wallets, transactions, bank verification, withdrawal approvals, subscriptions, referrals, targeted push notifications and CMS/support modules.',
      'Developed reusable data tables with multi-column sorting, search and pagination, and automated Gitea CI/CD SSH deployments.',
    ],
    accent: 'violet',
  },
  {
    id: 'ssa-admin',
    title: 'SSA · Admin Panel',
    subtitle: 'Scalable RBAC & CMS Management System',
    category: 'admin',
    categoryLabel: 'Super Admin',
    summary:
      '20+ management screens with mobile-number login, OTP reset, custom baseQueryWithReauth 401 handler, Chart.js analytics, React Quill CMS, and PWA support.',
    highlightMetric: '20+ Screens · 24 RTK Query Slices',
    stack: ['React 18', 'TypeScript', 'Vite', 'Chakra UI v3', 'Redux Toolkit', 'RTK Query', 'Chart.js', 'React Quill', 'PWA'],
    bullets: [
      'Architected a scalable Admin Panel with 20+ management screens across User Management, Jobs, Posts, Groups, CMS, Sub-Admins and 8 Master Data modules.',
      'Implemented RBAC and authentication with mobile-number login, OTP-based password reset, permission-based navigation and automatic logout on 401 responses using a custom RTK Query baseQueryWithReauth wrapper.',
      'Built centralized state and API management with Redux Toolkit and 24 RTK Query service slices, plus a reusable paginated/sortable DataTable, debounced search and toast/confirmation dialogs.',
      'Developed analytics dashboards with Chart.js and CMS workflows using React Quill and React Hook Form for FAQs, About Us, Privacy Policy and Terms & Conditions; added PWA support with vite-plugin-pwa.',
    ],
    accent: 'rose',
  },
  {
    id: 'ask-mutual-fund',
    title: 'ASK Mutual Fund',
    subtitle: 'Interactive Investment Website',
    category: 'interactive',
    categoryLabel: 'Interactive Web',
    summary:
      'Hash-based Vanilla JS SPA featuring GSAP ScrollTrigger stacked-card animations, Swiper.js 1983–2022 history timeline, and Bootstrap 5 responsive modules.',
    highlightMetric: 'GSAP ScrollTrigger · 1983–2022 Timeline',
    stack: ['Vanilla JavaScript', 'GSAP', 'ScrollTrigger', 'Swiper.js', 'Bootstrap 5'],
    bullets: [
      'Engineered a hash-based Vanilla JavaScript SPA using fetch() to load modular views and reusable header/footer components without full page reloads.',
      'Created scroll-pinned stacked-card animations with GSAP and ScrollTrigger, including wheel and keyboard navigation for desktop screens.',
      'Developed a responsive Bootstrap 5 interface with tabbed team directories, Offcanvas bio drawers, FAQ accordions, custom media queries and a background video banner.',
      'Built a Company History Timeline (1983-2022) using Swiper.js fade carousels, synchronized milestones, dynamic progress indicators and mobile auto-scrolling.',
    ],
    accent: 'sky',
  },
];

export const WORDPRESS_SITES = [
  {
    domain: 'ram-charan.com',
    url: 'https://ram-charan.com',
    sector: 'Global Leadership & Advisory',
    highlight: 'Featured ACF Architecture (Books, Insights, Media Library)',
  },
  {
    domain: 'bloomwellnessclinics.com.au',
    url: 'https://bloomwellnessclinics.com.au',
    sector: 'Healthcare & Wellness',
  },
  {
    domain: 'bds-maschinen-gmbh.de',
    url: 'https://bds-maschinen-gmbh.de',
    sector: 'Industrial Engineering (Germany)',
  },
  {
    domain: 'adclarocapital.com',
    url: 'https://adclarocapital.com',
    sector: 'Capital & Financial Advisory',
  },
  {
    domain: 'bhojsonsgroup.com',
    url: 'https://bhojsonsgroup.com',
    sector: 'Enterprise Conglomerate',
  },
  {
    domain: 'smartfusiontrading.com',
    url: 'https://smartfusiontrading.com',
    sector: 'Trading & Commerce',
  },
  {
    domain: 'arcassessing.com.au',
    url: 'https://arcassessing.com.au',
    sector: 'Insurance & Assessing (Australia)',
  },
  {
    domain: 'itws.ae',
    url: 'https://itws.ae',
    sector: 'Technology & Services (UAE)',
  },
  {
    domain: 'grandadventures.com',
    url: 'https://grandadventures.com',
    sector: 'Travel & Expeditions',
  },
  {
    domain: 'madadventures.com',
    url: 'https://madadventures.com',
    sector: 'Adventure & Tourism',
  },
];

export const EDUCATION = [
  {
    title: 'Certification — Web Developer',
    institution: 'Aptech Computer Education',
    year: '2018',
    type: 'certification',
  },
  {
    title: 'Bachelor of Commerce (B.Com)',
    institution: 'Akbar Peerbhoy College of Commerce and Economics',
    year: '2018',
    type: 'degree',
  },
  {
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Akbar Peerbhoy College of Commerce and Economics',
    year: '2015',
    type: 'degree',
  },
];

export const TEAM_COLLABORATORS = [
  {
    id: 'abhishek-goud',
    name: 'Abhishek Goud',
    initials: 'AG',
    role: 'Senior Laravel Developer & Backend Engineer',
    collaborationFocus: 'Backend Architecture & APIs',
    summary:
      'Partners on backend architecture, Laravel/PHP services, REST API design, and scalable MySQL/PostgreSQL databases for end-to-end web products.',
    stack: ['Laravel', 'PHP', 'REST APIs', 'MySQL', 'PostgreSQL', 'Node.js'],
    portfolioUrl: 'https://abhishekrgoud.github.io/',
    accent: 'cyan',
  },
  {
    id: 'chandankumar-yadav',
    name: 'Chandankumar S. Yadav',
    initials: 'CY',
    role: 'PHP & Laravel Developer',
    collaborationFocus: 'Workflows & Integrations',
    summary:
      'Brings 4+ years of backend engineering across Laravel 8–12, JWT authentication, third-party payment integrations, and reliable admin portal workflows.',
    stack: ['PHP', 'Laravel 8–12', 'REST APIs', 'JWT', 'MySQL', 'PostgreSQL'],
    portfolioUrl: 'https://ychandan93.github.io/',
    accent: 'violet',
  },
  {
    id: 'sagar-khandekar',
    name: 'Sagar Rajaram Khandekar',
    initials: 'SK',
    role: 'Software Tester & QA Engineer',
    collaborationFocus: 'QA Automation & Release Readiness',
    summary:
      'Leads quality assurance across functional regression, Postman API verification, and Playwright/Selenium browser automation with CI/CD checks.',
    stack: ['Playwright', 'Selenium', 'Postman', 'API Testing', 'TestNG', 'CI/CD'],
    portfolioUrl: 'https://sagarkhandekar012-cmyk.github.io/sagarkhandekar/',
    accent: 'emerald',
  },
];
