export const NAV_LINKS = [
  { label: 'Home', href: '#home', path: '/', id: 'home' },
  { label: 'About', href: '#about', path: '/about', id: 'about' },
  { label: 'Courses', href: '#courses', path: '/courses', id: 'courses', hasDropdown: true },
  { label: 'Placements', href: '#placements', path: '/placements', id: 'placements' },
  { label: 'Testimonials', href: '#testimonials', path: '/#testimonials', id: 'testimonials' },
  { label: 'Contact', href: '#contact', path: '/contact', id: 'contact' },
];

export const COURSE_DROPDOWN_ITEMS = [
  {
    label: 'SAP FICO',
    courseId: 'sap',
    icon: 'Database',
    description: 'Enterprise Finance & Controlling',
  },
  {
    label: 'SAP MM',
    courseId: 'sap',
    icon: 'Layers',
    description: 'Materials & Procurement ERP',
  },
  {
    label: 'SAP SD',
    courseId: 'sap',
    icon: 'TrendingUp',
    description: 'Sales & Distribution Workflows',
  },
  {
    label: 'SAP ABAP',
    courseId: 'sap',
    icon: 'Terminal',
    description: 'SAP Custom Programming & Reports',
  },
  {
    label: 'Python',
    courseId: 'python',
    icon: 'Code2',
    description: 'Core Python, Django & Flask',
  },
  {
    label: 'JavaScript',
    courseId: 'javascript',
    icon: 'Braces',
    description: 'Modern ES6+, DOM & REST APIs',
  },
  {
    label: 'Power BI',
    courseId: 'powerbi',
    icon: 'BarChart3',
    description: 'DAX, Power Query & Dashboards',
  },
  {
    label: 'Tally Prime',
    courseId: 'tally',
    icon: 'Calculator',
    description: 'GST, Accounting & Payroll',
  },
  {
    label: 'Full Stack',
    courseId: 'fullstack',
    icon: 'Globe',
    description: 'Frontend, Node.js & Databases',
  },
];

export const TYPEWRITER_WORDS = [
  'Aadhira Primetech',
  'Your IT Career',
  'Real-World Skills',
];

export const HERO_STATS = [
  { target: 2500, suffix: '+', label: 'Students Trained' },
  { target: 500, suffix: '+', label: 'Placements' },
  { target: 4.9, suffix: '★', label: 'Google Rating', isDecimal: true },
];

export const FEATURES = [
  {
    icon: 'GraduationCap',
    title: 'Expert Trainers',
    description: 'Industry professionals with real-time experience.',
  },
  {
    icon: 'Laptop',
    title: 'Live Projects',
    description: 'Hands-on practical learning with industry projects.',
  },
  {
    icon: 'Briefcase',
    title: 'Placement Support',
    description: 'Resume preparation and interview assistance.',
  },
  {
    icon: 'Award',
    title: 'Certification',
    description: 'Recognized course completion certificates.',
  },
];

export const COURSES = [
  {
    id: 'sap',
    title: 'SAP Training',
    category: 'Enterprise ERP',
    badge: 'Most Popular',
    image: '/assets/images/sapsee.jpeg',
    summary: 'SAP FICO, MM, SD, ABAP, BASIS, HCM and PP',
    duration: '12 Weeks',
    durationWeeks: 12,
    level: 'Beginner to Pro',
    rating: 4.9,
    students: '920+',
    price: '₹18,000',
    priceValue: 18000,
    accentBorder: 'border-t-cyan-400',
    whatYouLearn: [
      'Configure end-to-end SAP FICO, MM, and SD enterprise workflows',
      'Write custom ABAP reports, forms, and user exits',
      'Manage organizational structures, master data, and integration points',
      'Prepare for SAP global certification and real-time consultant interviews',
    ],
    tools: ['SAP S/4HANA', 'SAP GUI', 'SAP FICO', 'SAP MM/SD', 'ABAP Workbench'],
    requirements: [
      'Basic computer literacy and willingness to learn enterprise software',
      'Commerce, Engineering, or any graduation background welcome',
    ],
    instructor: {
      name: 'Senior SAP Principal Consultant',
      experience: '12+ Years ERP Implementation Experience',
      bio: 'Has led multiple SAP S/4HANA rollouts across manufacturing and retail enterprises.',
    },
    modules: [
      'SAP FICO (Financial Accounting & Controlling)',
      'SAP MM (Materials Management & Procurement)',
      'SAP SD (Sales & Distribution)',
      'SAP ABAP Programming & Reports',
      'SAP BASIS, HCM & Production Planning (PP)',
      'Real-Time ERP Implementation Scenarios',
    ],
    curriculum: [
      {
        title: 'Module 1: SAP Architecture & Navigation',
        topics: ['SAP S/4HANA overview', 'Company codes & org units', 'Master data setup'],
      },
      {
        title: 'Module 2: Functional Core (FICO, MM, SD)',
        topics: ['GL, AP, AR & asset accounting', 'Procure-to-Pay (P2P)', 'Order-to-Cash (O2C)'],
      },
      {
        title: 'Module 3: Technical & Live ERP Project',
        topics: ['ABAP dictionary & reports', 'BASIS, HCM & PP basics', 'End-to-end capstone'],
      },
    ],
    faq: [
      {
        q: 'Do I need prior coding experience for SAP FICO or MM?',
        a: 'No. Functional modules like FICO, MM, and SD focus on business processes rather than coding.',
      },
      {
        q: 'Is placement assistance included?',
        a: 'Yes, mock interviews, resume structuring, and job referrals are included.',
      },
    ],
  },
  {
    id: 'python',
    title: 'Python Full Course',
    category: 'Programming & Backend',
    badge: 'Job Ready',
    image: '/assets/images/python.jpeg',
    summary: 'Python Programming, Django, Flask, Projects, Interview Preparation',
    duration: '10 Weeks',
    durationWeeks: 10,
    level: 'Beginner Friendly',
    rating: 4.9,
    students: '780+',
    price: '₹14,000',
    priceValue: 14000,
    accentBorder: 'border-t-cyan-400',
    whatYouLearn: [
      'Master Python syntax, data structures, and object-oriented programming',
      'Build scalable web backends and REST APIs with Django & Flask',
      'Integrate relational databases using SQL and Django ORM',
      'Crack technical coding rounds with structured interview prep',
    ],
    tools: ['Python 3', 'Django', 'Flask', 'PostgreSQL / SQL', 'Git & VS Code'],
    requirements: ['No prior programming background required', 'Laptop with 4GB+ RAM'],
    instructor: {
      name: 'Lead Python Architect',
      experience: '9+ Years Backend & Automation Engineering',
      bio: 'Specializes in high-throughput Python web services, APIs, and career mentoring.',
    },
    modules: [
      'Core Python, OOPs & Data Structures',
      'Database Connectivity with SQL & ORM',
      'Web Frameworks: Django & Flask',
      'REST APIs & Authentication',
      'Live Capstone Projects & Interview Prep',
    ],
    curriculum: [
      {
        title: 'Module 1: Core Python & Problem Solving',
        topics: ['Variables, loops & functions', 'Lists, dicts & comprehensions', 'OOP principles'],
      },
      {
        title: 'Module 2: Web Frameworks (Django & Flask)',
        topics: ['Routing & templates', 'Models, migrations & ORM', 'JWT & REST APIs'],
      },
      {
        title: 'Module 3: Capstone & Interview Prep',
        topics: ['Full-featured web app', 'Coding interview patterns', 'Deployment walkthrough'],
      },
    ],
    faq: [
      {
        q: 'Is this suitable for freshers from non-IT streams?',
        a: 'Yes, we start from scratch and progress to production-ready Django and Flask projects.',
      },
      {
        q: 'Will we build real projects?',
        a: 'Yes, you will complete multiple mini-projects and one full capstone project.',
      },
    ],
  },
  {
    id: 'powerbi',
    title: 'Power BI',
    category: 'Data Analytics',
    badge: 'Trending',
    image: '/assets/images/course/powerbi.jpg',
    summary: 'Data Visualization, Dashboards, DAX, Power Query, Business Analytics',
    duration: '8 Weeks',
    durationWeeks: 8,
    level: 'All Levels',
    rating: 4.8,
    students: '540+',
    price: '₹12,000',
    priceValue: 12000,
    accentBorder: 'border-t-amber-400',
    whatYouLearn: [
      'Clean, shape, and automate multi-source datasets using Power Query',
      'Design high-performance Star Schema data models',
      'Write advanced DAX measures and time-intelligence KPIs',
      'Publish executive-ready interactive dashboards to Power BI Service',
    ],
    tools: ['Power BI Desktop', 'Power Query (M)', 'DAX', 'Excel', 'SQL'],
    requirements: ['Basic familiarity with Microsoft Excel spreadsheets'],
    instructor: {
      name: 'Principal BI & Data Analyst',
      experience: '8+ Years Enterprise Analytics',
      bio: 'Advises finance and operations teams on executive BI reporting and data storytelling.',
    },
    modules: [
      'Power Query & ETL Data Transformation',
      'Data Modeling & Star Schema Design',
      'DAX Formulas & Time Intelligence',
      'Interactive Executive Dashboards',
      'Power BI Service & Business Analytics Case Studies',
    ],
    curriculum: [
      {
        title: 'Module 1: Power Query & Data Prep',
        topics: ['Connecting SQL, Excel & web sources', 'Merging & appending', 'M basics'],
      },
      {
        title: 'Module 2: Modeling & DAX Mastery',
        topics: ['Star schema relationships', 'CALCULATE & filter context', 'YoY/MoM KPIs'],
      },
      {
        title: 'Module 3: Storytelling & Publishing',
        topics: ['Visual hierarchy & drill-through', 'Row-level security', 'Portfolio dashboards'],
      },
    ],
    faq: [
      {
        q: 'Do I need to know programming for Power BI?',
        a: 'No coding is required. We teach DAX formulas and Power Query step by step.',
      },
    ],
  },
  {
    id: 'tally',
    title: 'Tally Prime',
    category: 'Finance & Accounting',
    badge: 'Career Essential',
    image: '/assets/images/course/tally.jpg',
    summary: 'GST, Accounting, Payroll, Inventory, Banking',
    duration: '6 Weeks',
    durationWeeks: 6,
    level: 'Beginner Friendly',
    rating: 4.8,
    students: '610+',
    price: '₹8,500',
    priceValue: 8500,
    accentBorder: 'border-t-violet-400',
    whatYouLearn: [
      'Manage day-to-day company accounts, ledgers, and vouchers in Tally Prime',
      'Generate GST-compliant invoices, GSTR reports, and e-way bills',
      'Handle multi-godown inventory, payroll, and TDS deductions',
      'Perform bank reconciliation and prepare balance sheets accurately',
    ],
    tools: ['Tally Prime', 'GST Portal Workflows', 'E-Invoicing', 'MS Excel'],
    requirements: ['Basic knowledge of commerce or enthusiasm for accounting roles'],
    instructor: {
      name: 'Chartered Accounting Trainer',
      experience: '10+ Years Accounting & GST Practice',
      bio: 'Trains accounting graduates and business owners in practical GST and Tally workflows.',
    },
    modules: [
      'Fundamentals of Accounting & Voucher Entry',
      'GST Billing, Returns & E-Invoicing',
      'Inventory & Stock Management',
      'Payroll Processing & TDS Compliance',
      'Banking Reconciliation & Financial Reports',
    ],
    curriculum: [
      {
        title: 'Module 1: Accounting Foundations',
        topics: ['Company creation', 'Ledgers & groups', 'Day-to-day vouchers'],
      },
      {
        title: 'Module 2: GST, Inventory & Payroll',
        topics: ['CGST/SGST/IGST setup', 'GSTR-1 & GSTR-3B', 'Salary & TDS calculations'],
      },
      {
        title: 'Module 3: Banking & Final Accounts',
        topics: ['BRS & cheque management', 'Profit & Loss', 'Balance sheet finalization'],
      },
    ],
    faq: [
      {
        q: 'Is GST return filing covered practically?',
        a: 'Yes, practical billing, GST calculations, and return reconciliation are included.',
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    category: 'Frontend Engineering',
    badge: 'Core Web',
    image: '/assets/images/course/javascript.jpg',
    summary: 'ES6, DOM, API, JSON, Projects',
    duration: '8 Weeks',
    durationWeeks: 8,
    level: 'Beginner to Intermediate',
    rating: 4.9,
    students: '490+',
    price: '₹11,000',
    priceValue: 11000,
    accentBorder: 'border-t-emerald-400',
    whatYouLearn: [
      'Write clean modern ES6+ JavaScript with modules and arrow functions',
      'Manipulate the DOM and handle interactive browser events smoothly',
      'Consume REST APIs with async/await, Promises, and JSON',
      'Build real-world interactive frontend apps from scratch',
    ],
    tools: ['JavaScript ES6+', 'Browser DevTools', 'REST APIs', 'JSON', 'Git'],
    requirements: ['Basic HTML & CSS familiarity is helpful'],
    instructor: {
      name: 'Senior Frontend Engineer',
      experience: '7+ Years Modern Web Development',
      bio: 'Focuses on solid JavaScript fundamentals that transfer directly to React and Node.js.',
    },
    modules: [
      'Modern JavaScript (ES6+ Syntax & Modules)',
      'DOM Manipulation & Event Handling',
      'Asynchronous JS, Promises & Fetch API',
      'JSON Data Handling & Local Storage',
      'Real-Time Interactive Web Applications',
    ],
    curriculum: [
      {
        title: 'Module 1: JS Core & ES6+',
        topics: ['Scope, closures & hoisting', 'Destructuring & spread', 'Array methods'],
      },
      {
        title: 'Module 2: DOM & Browser APIs',
        topics: ['Event delegation', 'Form validation', 'LocalStorage state'],
      },
      {
        title: 'Module 3: Async JS & Projects',
        topics: ['Promises & async/await', 'Fetch & JSON APIs', '3 interactive web apps'],
      },
    ],
    faq: [
      {
        q: 'Does this course prepare me for React.js?',
        a: 'Yes, it covers every ES6+, async, and state concept needed before starting React.',
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    category: 'Complete Web Stack',
    badge: 'Bootcamp',
    image: '/assets/images/course/fullstack.jpg',
    summary: 'HTML, CSS, Bootstrap, JavaScript, Node.js',
    duration: '16 Weeks',
    durationWeeks: 16,
    level: 'Comprehensive',
    rating: 4.9,
    students: '650+',
    price: '₹22,000',
    priceValue: 22000,
    accentBorder: 'border-t-rose-400',
    whatYouLearn: [
      'Build responsive, accessible UIs using HTML5, CSS3, Bootstrap, and Tailwind',
      'Develop interactive client applications with modern JavaScript & React',
      'Create secure REST APIs with Node.js, Express, and databases',
      'Deploy full-stack projects to production with Git & cloud hosting',
    ],
    tools: ['HTML5 & CSS3', 'Tailwind & Bootstrap', 'JavaScript & React', 'Node.js', 'SQL/MongoDB'],
    requirements: ['Open to freshers, students, and career switchers'],
    instructor: {
      name: 'Principal Full Stack Mentor',
      experience: '10+ Years Product Engineering',
      bio: 'Mentors aspiring developers from first HTML tag to deployed full-stack portfolios.',
    },
    modules: [
      'HTML5, CSS3, Tailwind & Responsive Design',
      'Modern JavaScript & React Frontend Architecture',
      'Node.js, Express & RESTful Backend Services',
      'SQL / NoSQL Database Design',
      'End-to-End Deployment & Portfolio Projects',
    ],
    curriculum: [
      {
        title: 'Module 1: Responsive Frontend Foundation',
        topics: ['Semantic HTML5', 'Flexbox, Grid & Tailwind', 'UI/UX layout systems'],
      },
      {
        title: 'Module 2: JavaScript & React',
        topics: ['ES6+ & async APIs', 'React components & hooks', 'Routing & state'],
      },
      {
        title: 'Module 3: Backend, DB & Deployment',
        topics: ['Node.js & Express APIs', 'Auth & databases', 'Live cloud deployment'],
      },
    ],
    faq: [
      {
        q: 'Will I have live portfolio projects after finishing?',
        a: 'Yes, you will deploy multiple frontend and full-stack apps to showcase to recruiters.',
      },
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  'Expert Trainers',
  'Live Projects',
  'Placement Support',
  'Interview Preparation',
  'Flexible Timings',
  'Industry Certification',
];

export const PLACEMENT_STATS = [
  { target: 2500, suffix: '+', label: 'Students Trained', icon: 'Users' },
  { target: 500, suffix: '+', label: 'Placements', icon: 'Briefcase' },
  { target: 20, suffix: '+', label: 'Professional Courses', icon: 'BookOpen' },
  { target: 95, suffix: '%', label: 'Success Rate', icon: 'TrendingUp' },
];

export const HIRING_PARTNERS = [
  'TCS',
  'Infosys',
  'Wipro',
  'Cognizant',
  'Accenture',
  'Capgemini',
  'HCLTech',
  'Zoho',
  'Tech Mahindra',
  'Deloitte',
];

export const TESTIMONIALS = [
  {
    name: 'Magha',
    role: 'Python Developer',
    image: '/assets/images/students/student1.svg',
    quote:
      'Excellent training with real-time projects. The placement support helped me secure my first IT job.',
    rating: 5,
  },
  {
    name: 'Priya',
    role: 'Power BI Analyst',
    image: '/assets/images/students/student2.svg',
    quote:
      'Trainers explained every topic clearly. The Power BI projects improved my confidence.',
    rating: 5,
  },
  {
    name: 'Rahul',
    role: 'SAP Consultant',
    image: '/assets/images/students/student3.svg',
    quote:
      'Best institute for SAP training. Highly recommended for freshers and professionals.',
    rating: 5,
  },
];

export const CONTACT_INFO = {
  location: 'Acharapakkam, Tamil Nadu',
  phone: '+91 8489295597',
  phoneHref: 'tel:+918489295597',
  whatsappHref: 'https://wa.me/918489295597',
  email: 'info@aadhiraprimetech.com',
  emailHref: 'mailto:info@aadhiraprimetech.com',
  instagram: 'https://www.instagram.com/aadhiraprimetech__acharapakkam',
};
