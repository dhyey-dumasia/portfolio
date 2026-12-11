export type ThemeKey = 'cyan' | 'violet' | 'emerald' | 'amber';

export interface ThemePreset {
  id: ThemeKey;
  label: string;
  accent: string;
  accentRgb: string;
  secondary: string;
  secondaryRgb: string;
  glow: string;
}

export const THEME_PRESETS: Record<ThemeKey, ThemePreset> = {
  cyan: {
    id: 'cyan',
    label: 'Electric Cyan',
    accent: '#00E5FF',
    accentRgb: '0, 229, 255',
    secondary: '#6366F1',
    secondaryRgb: '99, 102, 241',
    glow: 'rgba(0, 229, 255, 0.24)',
  },
  violet: {
    id: 'violet',
    label: 'Royal Violet',
    accent: '#A855F7',
    accentRgb: '168, 85, 247',
    secondary: '#6366F1',
    secondaryRgb: '99, 102, 241',
    glow: 'rgba(168, 85, 247, 0.24)',
  },
  emerald: {
    id: 'emerald',
    label: 'Emerald Green',
    accent: '#10B981',
    accentRgb: '16, 185, 129',
    secondary: '#06B6D4',
    secondaryRgb: '6, 182, 212',
    glow: 'rgba(16, 185, 129, 0.24)',
  },
  amber: {
    id: 'amber',
    label: 'Amber Gold',
    accent: '#F59E0B',
    accentRgb: '245, 158, 11',
    secondary: '#EC4899',
    secondaryRgb: '236, 72, 153',
    glow: 'rgba(245, 158, 11, 0.24)',
  },
};

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  shortTitle: string;
  year: string;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  disclaimer?: string;
  illustrationType: 'hype' | 'hospital' | 'ris';
  details: {
    problemStatement: string;
    solution: string;
    architecture: string[];
    implementationHighlights: string[];
    results: string[];
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'Code2' | 'Globe' | 'Database' | 'Wrench' | 'Cpu' | 'Sparkles';
  description: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  degree: string;
  duration?: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
  coursework?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    displayName: 'Dhyey Dumasia',
    fullName: 'Dhyey Dharmeshbhai Dumasia',
    monogram: 'DD',
    navbarSubtitle: 'SOFTWARE ENGINEER',
    role: 'Computer Science Undergraduate | Aspiring Software Engineer',
    university: 'Vellore Institute of Technology, Vellore',
    universityShort: 'VIT Vellore',
    degree: 'B.Tech in Computer Science and Engineering',
    degreeShort: 'B.Tech CSE',
    duration: 'July 2024 – May 2028',
    cgpa: 9.52,
    cgpaDisplay: '9.52 / 10.0',
    location: 'Surat, Gujarat, India',
    email: 'dhyeyddumasia@gmail.com',
    github: 'https://github.com/dhyey-dumasia',
    linkedin: 'https://www.linkedin.com/in/dhyey-dumasia-6b789931b/',
    status: 'Open for Internships',
    statusFull: 'Open for Software Engineering Internships',
    internshipAvailability: 'May 2027 onwards',
    resumeViewUrl:
      'https://drive.google.com/file/d/1-AqqTiHFRwvfj-5c4h0VYcTIs-Fm6nTL/view?usp=sharing',
    resumeDownloadUrl:
      'https://drive.google.com/uc?export=download&id=1-AqqTiHFRwvfj-5c4h0VYcTIs-Fm6nTL',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    roles: [
      'Computer Science Undergraduate',
      'Aspiring Software Engineer',
      'Full-Stack Developer',
      'GPU & Parallel Computing Enthusiast',
    ],
    intro:
      "I'm a Computer Science undergraduate at VIT Vellore, passionate about building efficient software systems, scalable applications and solving complex engineering problems. My interests span full-stack development, GPU computing, artificial intelligence and core computer science.",
    developerSnippet: {
      name: 'Dhyey Dumasia',
      university: 'VIT Vellore',
      degree: 'B.Tech CSE',
      cgpa: 9.52,
      graduation: 2028,
      interests: [
        'Software Engineering',
        'Full-Stack Development',
        'GPU Computing',
        'AI & Machine Learning',
      ],
      status: 'Open for Internships',
    },
    editorBadges: ['C++ / CUDA', 'Python', 'React.js', 'Node.js', 'PyTorch', 'MySQL'],
  },

  highlights: [
    {
      id: 'cgpa',
      numericValue: 9.52,
      decimals: 2,
      suffix: '/10',
      label: 'Academic CGPA',
      sublabel: 'B.Tech CSE at VIT Vellore',
    },
    {
      id: 'projects',
      numericValue: 3,
      decimals: 0,
      suffix: '',
      label: 'Engineering Projects',
      sublabel: 'Turning Concepts into Solutions',
    },
    {
      id: 'fullstack',
      textValue: 'Full Stack',
      label: 'Software Development',
      sublabel: 'React.js · Node.js · SQL',
    },
    {
      id: 'gpu-ai',
      textValue: 'GPU & AI',
      label: 'Specialized Interests',
      sublabel: 'CUDA · Parallel Computing · ML',
    },
  ],

  about: {
    heading: 'Beyond the Code',
    description:
      'I enjoy understanding how systems work beneath the surface and building solutions that combine strong computer science fundamentals with practical engineering. I value discipline, continuous learning, problem-solving and writing efficient, maintainable software.',
    terminalTabs: {
      'profile.json': `{
  "name": "Dhyey Dumasia",
  "fullName": "Dhyey Dharmeshbhai Dumasia",
  "university": "Vellore Institute of Technology, Vellore",
  "degree": "B.Tech in Computer Science and Engineering",
  "duration": "July 2024 – May 2028",
  "cgpa": 9.52,
  "location": "Surat, Gujarat, India",
  "status": "Open for Software Engineering Internships",
  "availability": "May 2027 onwards"
}`,
      'philosophy.md': `# Engineering Philosophy

- Understand systems beneath the surface, not just abstractions.
- Write clean, maintainable, and performance-conscious code.
- Approach complex problems with discipline, patience, and structure.
- Continuously learn across core CS, full-stack, GPU computing, and AI.
- Take ownership of every responsibility and collaborate effectively.`,
      'skills.txt': `[Languages]     C, C++, Java, Python
[Web]           React.js, Node.js, REST APIs
[Databases]     MySQL, SQL, Schema Design
[DevOps]        Git, GitHub, Jenkins, CI/CD, Maven, Linux
[Core CS]       DSA, OS, Computer Networks, DBMS, Systems Programming
[Specialized]   CUDA, GPU Computing, Parallel Computing, PyTorch, NumPy, Federated Learning`,
    },
    expertiseCards: [
      {
        title: 'Software Engineering',
        description: 'Building efficient, maintainable and reliable software.',
        iconName: 'Code2' as const,
      },
      {
        title: 'GPU & Parallel Computing',
        description: 'CUDA programming, parallel processing and performance optimization.',
        iconName: 'Cpu' as const,
      },
      {
        title: 'Full-Stack Development',
        description: 'React.js, Node.js, REST APIs and database-driven applications.',
        iconName: 'Layers' as const,
      },
      {
        title: 'AI & Machine Learning',
        description: 'Federated learning, PyTorch and wireless communication simulations.',
        iconName: 'Network' as const,
      },
    ],
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      iconName: 'Code2',
      description: 'Core languages for systems programming, algorithms, and application logic.',
      skills: ['C', 'C++', 'Java', 'Python'],
    },
    {
      id: 'web',
      title: 'Web Development',
      iconName: 'Globe',
      description: 'Modern frontend interfaces and backend RESTful services.',
      skills: ['React.js', 'Node.js', 'REST APIs'],
    },
    {
      id: 'databases',
      title: 'Databases',
      iconName: 'Database',
      description: 'Relational data modeling, querying, and persistence design.',
      skills: ['MySQL', 'SQL', 'Schema Design'],
    },
    {
      id: 'devops',
      title: 'DevOps & Tools',
      iconName: 'Wrench',
      description: 'Version control, build automation, CI/CD pipelines, and Linux workflows.',
      skills: ['Git', 'GitHub', 'Jenkins', 'CI/CD', 'Maven', 'Linux'],
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      iconName: 'Cpu',
      description: 'Foundational theory and systems-level engineering principles.',
      skills: [
        'Data Structures and Algorithms',
        'Operating Systems',
        'Computer Networks',
        'Database Management Systems',
        'Systems Programming',
      ],
    },
    {
      id: 'specialized',
      title: 'Specialized Technologies',
      iconName: 'Sparkles',
      description: 'High-performance GPU computing and distributed machine learning.',
      skills: [
        'CUDA',
        'GPU Computing',
        'Parallel Computing',
        'PyTorch',
        'NumPy',
        'Federated Learning',
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'hype',
      category: 'High-Performance Computing',
      title: 'HYPE — GPU-Accelerated Log File Analyzer',
      shortTitle: 'HYPE Log Analyzer',
      year: '2026',
      description:
        'A high-performance log analysis tool that leverages GPU parallel processing to analyze massive server log files, detect errors and warnings, and extract system performance information.',
      technologies: ['C++', 'CUDA', 'Python'],
      highlights: [
        'GPU-accelerated parallel log processing.',
        'Automatic detection of Apache, Hadoop/HDFS, Linux Syslog and generic application log formats.',
        'Memory organization optimized for GPU processing.',
        'Evaluated using 10 million log entries.',
        'Reported processing time of approximately 15 milliseconds.',
        'Reported throughput of approximately 383 million log lines per second.',
      ],
      githubUrl: 'https://github.com/dhyey-dumasia/HYPE',
      disclaimer:
        'Metrics reflect resume-reported benchmarks on 10 million log entries; processing time and throughput may represent different measurement scopes.',
      illustrationType: 'hype',
      details: {
        problemStatement:
          'Large-scale server environments generate millions of log lines recording events, errors, warnings, and latency spikes. Sequential CPU line-by-line parsing becomes a bottleneck when rapid diagnostics are required across massive log files.',
        solution:
          'Built HYPE using C++ and CUDA to offload log parsing and aggregation onto the GPU, enabling thousands of log entries to be inspected concurrently with automatic format recognition.',
        architecture: [
          'Format Detector: Automatically identifies Apache web server, Hadoop/HDFS, Linux Syslog, and generic application log formats without manual configuration.',
          'GPU-Friendly Memory Layout: Organizes raw log entries in memory so GPU threads can read coalesced batches concurrently rather than processing one line at a time.',
          'Parallel CUDA Kernels: Count error/warning occurrences and extract system latency indicators across thread blocks.',
          'Python Orchestration & Evaluation: Drives benchmark runs and aggregates output summaries.',
        ],
        implementationHighlights: [
          'Zero-setup automatic format detection across four common real-world log styles.',
          'Memory organization tuned for coalesced parallel GPU reads.',
          'Evaluated on a 10 million log entry test workload.',
        ],
        results: [
          'Reported processing time: ~15 milliseconds (resume-reported benchmark).',
          'Reported throughput: ~383 million log lines per second (resume-reported benchmark).',
        ],
      },
    },
    {
      id: 'hospital-management',
      category: 'Full-Stack Development',
      title: 'Hospital Management & Emergency Bed Allocation System',
      shortTitle: 'Hospital Management System',
      year: '2026',
      description:
        'A hospital management simulation that automates patient registration, emergency triage, doctor assignment and hospital bed allocation.',
      technologies: ['React.js', 'Node.js'],
      highlights: [
        'Automated patient registration and prioritization.',
        'Symptom-based doctor specialty recommendations.',
        'Estimated hospital stay duration.',
        'Real-time walk-in patient simulation.',
        'Dynamic bed and doctor availability.',
        'Automated discharge and billing.',
        'Persistent hospital state and patient history.',
      ],
      githubUrl: 'https://github.com/dhyey-dumasia/Hospital-Management-System',
      liveDemoUrl: 'https://hospital-management-system-kohl-eight.vercel.app/',
      disclaimer:
        'Note: This is an interactive engineering simulation project, not a clinically validated healthcare system.',
      illustrationType: 'hospital',
      details: {
        problemStatement:
          'Hospital front desks must rapidly triage incoming patients, match symptoms to appropriate specialist doctors, and track real-time bed capacity without losing state across sessions.',
        solution:
          'Developed a full-stack React.js and Node.js simulation that automates triage prioritization, specialty routing, bed allocation, live walk-in arrivals, discharge billing, and persistent state storage.',
        architecture: [
          'React.js Dashboard: Real-time visualization of bed occupancy, doctor availability, active queues, and patient history.',
          'Triage & Routing Logic: Evaluates patient symptoms to suggest the matching doctor specialty and estimate stay duration in hours.',
          'Walk-In Simulation Engine: Timer-driven patient generator simulating busy hospital arrival patterns.',
          'Node.js Backend Persistence: Saves complete hospital state to file storage so records persist across restarts.',
        ],
        implementationHighlights: [
          'Automated emergency prioritization and dynamic bed/doctor assignment.',
          'Real-time walk-in mode updating dashboard metrics automatically.',
          'Automated patient discharge workflow with billing calculation and history log.',
        ],
        results: [
          'End-to-end full-stack simulation deployed with live interactive demo.',
          'Designed strictly as a software engineering simulation rather than a clinical medical system.',
        ],
      },
    },
    {
      id: 'ris-federated-learning',
      category: 'Artificial Intelligence & Wireless Networks',
      title: 'RIS-Assisted Wireless Federated Learning',
      shortTitle: 'RIS Wireless Federated Learning',
      year: '2026',
      description:
        'A simulation of distributed machine learning over wireless networks using Reconfigurable Intelligent Surfaces to improve communication between participating devices and a central base station.',
      technologies: ['Python', 'PyTorch', 'NumPy'],
      highlights: [
        'Distributed model training without sharing raw training data.',
        'RIS-assisted wireless communication.',
        'Intelligent device selection.',
        'Communication time and power constraints.',
        'Over-the-air aggregation.',
        'Performance comparison with and without RIS assistance.',
      ],
      githubUrl: 'https://github.com/dhyey-dumasia/RIS-Assisted-Wireless-Federated-Learning',
      disclaimer:
        'Note: Simulation study comparing wireless federated learning with and without RIS assistance.',
      illustrationType: 'ris',
      details: {
        problemStatement:
          'In wireless federated learning, edge devices train a shared AI model locally without transmitting raw data, but weak or obstructed direct wireless links to the base station degrade model updates and slow convergence.',
        solution:
          'Built a Python, PyTorch, and NumPy simulation incorporating a Reconfigurable Intelligent Surface (RIS) to reflect and boost wireless signals around obstacles, paired with device selection and over-the-air aggregation.',
        architecture: [
          'Local Device Training (PyTorch): Edge devices train local model updates while keeping raw personal data on-device.',
          'RIS Channel Simulation (NumPy): Models a controllable reflecting panel between devices and the base station to strengthen weak or blocked links.',
          'Intelligent Device Selection: Chooses which devices benefit from RIS assistance versus direct transmission under time and power constraints.',
          'Over-the-Air Aggregation: Simulates simultaneous multi-device transmission where signals combine naturally in the air.',
        ],
        implementationHighlights: [
          'Privacy-preserving distributed training where only learned updates are shared.',
          'Joint modeling of communication time and power budgets.',
          'Controlled comparative evaluation with RIS enabled versus disabled.',
        ],
        results: [
          'Demonstrates comparative behavior of accuracy, speed, and reliability with and without RIS assistance in simulation.',
        ],
      },
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'vit',
      level: 'Undergraduate Degree',
      institution: 'Vellore Institute of Technology, Vellore',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      duration: 'July 2024 – May 2028',
      scoreLabel: 'CGPA',
      scoreValue: '9.52 / 10',
      details:
        'Pursuing B.Tech in Computer Science and Engineering with strong academic standing and focus on systems programming, algorithms, parallel computing, and full-stack software engineering.',
      coursework: [
        'DSA',
        'OS',
        'CN',
        'DBMS',
        'Systems Programming',
        'Parallel Computing',
      ],
    },
    {
      id: 'cbse-12',
      level: 'Higher Secondary Education',
      institution: 'CBSE Class XII',
      degree: 'Higher Secondary Education — CBSE Class XII',
      scoreLabel: 'Score',
      scoreValue: '86.4%',
      details: 'Completed Higher Secondary Education under the Central Board of Secondary Education (CBSE).',
    },
    {
      id: 'cbse-10',
      level: 'Secondary Education',
      institution: 'CBSE Class X',
      degree: 'Secondary Education — CBSE Class X',
      scoreLabel: 'Score',
      scoreValue: '97.4%',
      details: 'Completed Secondary Education under the Central Board of Secondary Education (CBSE) with distinction.',
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'ibm-devops',
      title: 'IBM DevOps Professional Training',
      issuer: 'IBM Cognitive Class',
      badge: 'Proctored Certification Exam',
      certificateUrl:
        'https://courses.ibmcep.cognitiveclass.ai/certificates/89e10c9157484d90b2c3328ef6fc651a',
      points: [
        'Completed with proctored certification examination.',
        'Agile methodologies and collaborative engineering workflows.',
        'Cloud-native development practices.',
        'CI/CD pipelines for automated build, test, and deployment.',
        'Version control, containerization, and automation.',
      ],
    },
  ],

  achievements: [
    {
      id: 'vit-cgpa',
      title: '9.52 CGPA at VIT Vellore',
      subtitle: 'Academic Excellence',
      description: 'Maintaining a CGPA of 9.52 / 10.0 in B.Tech Computer Science and Engineering at VIT Vellore.',
      badge: 'Academic',
    },
    {
      id: 'attendance',
      title: '100% Attendance Certificate',
      subtitle: 'Semester 1 Recognition',
      description: 'Achieved a 100% Attendance Certificate in Semester 1, reflecting consistency and discipline.',
      badge: 'Discipline',
    },
    {
      id: 'cbse-10-ach',
      title: '97.4% in CBSE Class X',
      subtitle: 'Board Examination',
      description: 'Scored 97.4% in CBSE Class X Secondary Education examinations.',
      badge: 'Distinction',
    },
  ] as AchievementItem[],

  philosophy: [
    {
      title: 'Continuous Learning',
      description: 'Staying curious, learning new technologies quickly, and deepening core CS understanding.',
    },
    {
      title: 'Engineering Discipline',
      description: 'Approaching software design with patience, attention to detail, and clean structure.',
    },
    {
      title: 'Problem-Solving',
      description: 'Breaking complex technical challenges into clear, testable, and efficient steps.',
    },
    {
      title: 'Ownership and Accountability',
      description: 'Taking full responsibility for deliverables and giving my best to every commitment.',
    },
    {
      title: 'Teamwork and Collaboration',
      description: 'Communicating clearly, listening actively, and contributing reliably in group settings.',
    },
    {
      title: 'Adaptability',
      description: 'Adjusting smoothly across stacks—from low-level CUDA kernels to full-stack web apps.',
    },
  ],
};
