/**
 * ============================================================================
 *  DARSHAN MORE — PORTFOLIO DOSSIER CONFIG
 *  ---------------------------------------------------------------------------
 *  Single source of truth for identity, email, socials, skills, case-study
 *  projects, AI/infra exploration, ventures, and learning roadmap.
 * ============================================================================
 */
window.PORTFOLIO_CONFIG = {
  identity: {
    name: 'DARSHAN MORE',
    shortName: 'DARSHAN',
    callsign: 'zyreb',
    email: 'darshan.more@vijaybhoomi.edu.in',
    primaryHandle: '@gitxdarshan',
    roleLine: 'Computer Science Undergraduate · Python Developer · AI & Cybersecurity Enthusiast',
    educationShort: '2nd-Year B.Tech CS · Vijaybhoomi University',
    location: 'INDIA (IST / UTC+5:30)',
    dossierId: 'DM-VU-BTECH-CS',
    revision: 'REV 1.1 — LIVE',
    availability:
      'I am always interested in connecting with developers, technology enthusiasts, founders, and people working on interesting technical projects.',
    focusLine:
      'Software engineering, backend development, AI-powered applications, cybersecurity, and building projects that solve real-world problems.',
    shortBio:
      'Computer Science undergraduate at Vijaybhoomi University, passionate about building practical technology solutions and exploring emerging areas of computing.',
    aboutParagraphs: [
      'I am a second-year B.Tech Computer Science student with a strong interest in technology and hands-on development.',
      'Over the years, I have independently explored different areas of technology, including programming, cybersecurity, web development, databases, artificial intelligence, and hardware experimentation.',
      'I enjoy understanding technology beyond its surface-level usage — from how applications communicate with servers to how databases are structured, how AI models are deployed, and how software interacts with hardware.',
      'I am particularly interested in combining software development with emerging technologies to create useful, scalable, and practical solutions.',
    ],
    philosophy: 'Explore, experiment, build, test, and improve.',
    manifestoParts: [
      { type: 'text', value: '2nd-year B.Tech CS undergraduate at ' },
      { type: 'redacted', value: 'Vijaybhoomi University,', hint: 'Tap to decrypt' },
      { type: 'text', value: ' building practical software with Python while exploring ' },
      { type: 'redacted', value: 'cybersecurity, AI, backend & robotics.', hint: 'Tap to decrypt' },
      { type: 'text', value: ' My approach is simple: explore, experiment, build, test, and improve.' },
    ],
    secretNote:
      'Core loop: Explore → Experiment → Build → Test → Improve. Understand how systems talk, break your own labs ethically, and ship things that matter.',
  },

  socials: [
    {
      id: 'email',
      label: 'Email',
      handle: 'darshan.more@vijaybhoomi.edu.in',
      shortLabel: 'Email',
      tag: 'OFFICIAL MAIL',
      note: 'Best for academic opportunities, internships, project inquiries, and formal collaborations.',
      url: 'mailto:darshan.more@vijaybhoomi.edu.in',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: '@zyreb',
      shortLabel: '@zyreb',
      tag: 'DIRECT COMMS',
      note: 'Fastest way to reach me for tech discussions, project ideas, or collaborations.',
      url: 'https://t.me/zyreb',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@gitxdarshan',
      shortLabel: '@gitxdarshan',
      tag: 'SOURCE CODE',
      note: 'Python projects, experiments, automation scripts, and engineering repositories.',
      url: 'https://github.com/gitxdarshan',
    },
    {
      id: 'instagram-main',
      label: 'Instagram',
      handle: '@itzdarshann',
      shortLabel: '@itzdarshann',
      tag: 'PRIMARY FEED',
      note: 'Daily updates, behind-the-scenes builds, and life beyond coding.',
      url: 'https://www.instagram.com/itzdarshann',
    },
    {
      id: 'instagram-alt',
      label: 'Instagram Alt',
      handle: '@3.2.0.6',
      shortLabel: '@3.2.0.6',
      tag: 'ARCHIVE NODE',
      note: 'Minimal drops, alternate feed, and curated snapshots.',
      url: 'https://www.instagram.com/3.2.0.6',
    },
  ],

  skillGroups: [
    {
      code: '01',
      domain: 'Programming & Development',
      status: 'PRIMARY',
      summary: 'Hands-on development centered on Python, clean backend logic, APIs, and practical automation.',
      topics: [
        'Python',
        'SQL',
        'Web Application Development',
        'API Development & Integration',
        'Backend Development Concepts',
        'Automation & Scripting',
      ],
    },
    {
      code: '02',
      domain: 'Databases',
      status: 'RELATIONAL & CLOUD',
      summary: 'Structuring data cleanly with normalization principles, SQL querying, and real-time backends.',
      topics: [
        'PostgreSQL',
        'Firebase',
        'Relational Database Design',
        'Database Normalization',
        'SQL Queries & Data Management',
      ],
    },
    {
      code: '03',
      domain: 'Dev Tools & Infrastructure',
      status: 'DEPLOYMENT',
      summary: 'Managing code, containers, processes, and self-hosted Linux/VPS environments.',
      topics: [
        'Git & GitHub',
        'Docker',
        'Vercel',
        'Replit',
        'PM2',
        'Linux & VPS Environments',
      ],
    },
    {
      code: '04',
      domain: 'Artificial Intelligence',
      status: 'EXPLORING',
      summary: 'Integrating cloud and local AI models, agent workflows, and custom model endpoints.',
      topics: [
        'Google AI Studio',
        'Gemini',
        'Ollama',
        'LocalAI',
        'Azure AI Foundry',
        'AI Model Integration',
        'AI Agent Experimentation',
      ],
    },
    {
      code: '05',
      domain: 'Cybersecurity',
      status: 'RESEARCH',
      summary: 'Exploring how systems work beneath the surface, offensive concepts, and infrastructure security.',
      topics: [
        'Ethical Hacking',
        'Cybersecurity Research',
        'Security Concepts & Experimentation',
        'Technology & Infrastructure Exploration',
      ],
    },
    {
      code: '06',
      domain: 'Robotics & Hardware',
      status: 'HANDS-ON',
      summary: 'Bridging software with physical systems, simulation environments, and IoT experimentation.',
      topics: [
        'Raspberry Pi',
        'CoppeliaSim',
        'Robotics Simulation',
        'Ackermann Steering Concepts',
        'Path Tracking',
        'IoT & Hardware Experimentation',
      ],
    },
  ],

  /**
   * 7 Featured Projects with full Case-Study Bottom Sheet metadata
   */
  projects: [
    {
      id: 'PRJ-01',
      slug: 'frameline',
      category: 'WEB',
      categoryLabel: 'FULL-STACK PWA',
      title: 'Frameline — Movie & OTT Discovery',
      status: 'LIVE',
      summary:
        'Editorial, Android-optimized Movie & Web Series Discovery and Personal Watchlist PWA for Indian and global cinema — live India OTT charts, inline trailers, SWR Express proxy, and Firebase Cloud Vault on Cloud Run.',
      problem:
        'Indian viewers switch across Netflix, Prime Video, JioHotstar, and regional platforms to find streaming availability, Hindi audio tracks, and episode tracking. Common APIs like themoviedb.org are also blocked on several Indian ISPs and expose API keys if called directly from the browser.',
      howItWorks:
        'Pairs a code-split React 18 + Vite 6 PWA frontend with a single Express 4 proxy on Google Cloud Run (Node.js 22, asia-southeast1). Server-side SWR caching (6h fresh / 24h stale) and inflight request deduplication protect RapidAPI, OMDb, and YouTube quotas while Firebase Auth + Firestore sync owner-isolated watchlists, episode progress, custom shareable lists (/?list=<id>), and watching stats.',
      learnings: [
        'Protecting third-party API quotas with Stale-While-Revalidate caching and inflight promise deduplication.',
        'Building India-resilient API pipelines around globally reachable providers (avoiding ISP-blocked domains).',
        'Enforcing owner-isolated Firestore rules alongside aggressive React.lazy + manualChunks code-splitting for 4G/5G Android.',
      ],
      tags: ['React 18', 'Express', 'Firebase', 'Cloud Run', 'PWA'],
      url: 'https://frameline-cinema.cloud.run',
      cta: 'Live Demo',
      ctaLabel: 'Open Live App ↗',
      repoUrl: 'https://github.com/gitxdarshan/frameline',
    },
    {
      id: 'PRJ-02',
      slug: 'pulsetrade',
      category: 'WEB',
      categoryLabel: 'FINTECH TERMINAL PWA',
      title: 'PulseTrade — Live Stocks & Signals Terminal',
      status: 'LIVE',
      summary:
        'Real-time multi-market trading terminal and installable PWA covering NSE/BSE, US (NASDAQ/NYSE), and 24/7 crypto — TradingView charts, SSE streaming, 4-strategy backtesting, Hinglish/English voice commands, and Firebase alerts.',
      problem:
        'Tracking Indian (NSE/BSE), US, and crypto markets with clean multi-timeframe confluence, strategy backtesting, and instant alerts usually requires multiple broker apps, paid API keys, or ad-heavy screeners.',
      howItWorks:
        'Combines a Vanilla ES2022 + Vite 6 PWA frontend with an Express 5 server on Google Cloud Run. A zero-API-key pipeline aggregates live quotes, candles, screeners, and RSS news with failover, deduplication, and snapshot caching, streams live refreshes via SSE (/api/stream), runs 4 client-side backtest strategies, and syncs owner-scoped alerts/watchlists via Firebase Auth + Firestore.',
      learnings: [
        'Tuning Server-Sent Events (SSE) with graceful stream recycling and failover caching for serverless Cloud Run runtimes.',
        'Implementing client-side technical analysis (EMA/SMA, MACD, RSI, confluence) and 4-strategy equity curve backtesting.',
        'Designing bilingual Hinglish/English Spotlight command parsing alongside strict owner-scoped Firestore rules.',
      ],
      tags: ['Express 5', 'SSE', 'TradingView', 'Firebase', 'Cloud Run'],
      url: 'https://pulsetrade.cloud.run',
      cta: 'Live Demo',
      ctaLabel: 'Open Live App ↗',
      repoUrl: 'https://github.com/gitxdarshan/pulsetrade',
    },
    {
      id: 'PRJ-03',
      slug: 'online-retail-database-normalization',
      category: 'DATABASE',
      categoryLabel: 'DATABASE DESIGN',
      title: 'Online Retail Database Normalization',
      status: 'ACADEMIC',
      summary:
        'Designed and organized an online retail database by separating customer, product, and order entities into normalized tables with structured SQL queries.',
      problem:
        'Flat retail spreadsheets duplicate customer addresses, product details, and order records — creating update anomalies, wasted storage, and fragile reporting queries.',
      howItWorks:
        'Split the schema into cleanly related Customer, Product, Order, and Line-Item tables connected with primary and foreign keys. Applied normalization stages to eliminate redundancy and wrote structured SQL joins/queries for order lookups.',
      learnings: [
        'Translating real-world retail workflows into normalized relational schemas.',
        'Preventing insertion, update, and deletion anomalies with proper key constraints.',
        'Writing readable multi-table SQL queries for accurate data retrieval.',
      ],
      tags: ['SQL', 'Relational Database Design', 'Normalization'],
      url: 'https://github.com/gitxdarshan',
      cta: 'GitHub',
    },
    {
      id: 'PRJ-04',
      slug: 'firebase-chat-application',
      category: 'WEB',
      categoryLabel: 'WEB APP',
      title: 'Firebase-Based Chat Application',
      status: 'BUILT',
      summary:
        'A web-based chat application powered by Firebase, exploring backend integration, application data management, and real-time messaging workflows.',
      problem:
        'Traditional request/response chat pages require manual refreshes and heavy server polling just to keep conversations live.',
      howItWorks:
        'Connected a lightweight web frontend directly to Firebase backend services for persistent message storage, structured conversation records, and instant real-time updates across connected sessions.',
      learnings: [
        'Managing real-time state sync between client UI and cloud database listeners.',
        'Structuring chat documents cleanly for fast reads and chronological ordering.',
        'Handling edge cases like empty submissions and mobile keyboard scrolling.',
      ],
      tags: ['Web Development', 'Firebase', 'Real-Time Sync'],
      url: 'https://github.com/gitxdarshan',
      cta: 'GitHub',
    },
    {
      id: 'PRJ-05',
      slug: 'niti-vahan-robotics-path-tracking',
      category: 'ROBOTICS',
      categoryLabel: 'ROBOTICS / E-YANTRA',
      title: 'Niti Vahan – Robotics & Path Tracking',
      status: 'SIMULATION',
      summary:
        'Robotics challenges involving Ackermann steering and autonomous path tracking for Niti Vahan/e-Yantra using Python, CoppeliaSim, and CSV trajectory analysis.',
      problem:
        'Steering an Ackermann-kinematics vehicle accurately along tight curved trajectories without excessive overshoot, oscillation, or lateral drift.',
      howItWorks:
        'Built Python control scripts interfaced with CoppeliaSim simulation scenes. Tracked vehicle heading and cross-track error relative to target waypoints, logged trajectories to CSV files, and tuned steering behavior from simulation outputs.',
      learnings: [
        'How Ackermann steering geometry constrains turning radius and front-wheel angles.',
        'Debugging control loops systematically using exported CSV trajectory logs.',
        'Bridging theoretical kinematics with iterative simulation-based testing.',
      ],
      tags: ['Python', 'CoppeliaSim', 'Ackermann Steering', 'Path Tracking'],
      url: 'https://github.com/gitxdarshan',
      cta: 'GitHub',
    },
    {
      id: 'PRJ-06',
      slug: 'telegram-sms-forwarder',
      category: 'AUTOMATION',
      categoryLabel: 'AUTOMATION',
      title: 'Telegram SMS Forwarder',
      status: 'UTILITY',
      summary:
        'An automation workflow integrating SMS forwarding with Telegram to relay relevant mobile notifications straight into a Telegram interface.',
      problem:
        'Important mobile notifications and alerts often stay stuck on a secondary phone while working at a laptop or desktop terminal.',
      howItWorks:
        'Structured a Python automation pipeline connecting incoming SMS relay triggers to the Telegram Bot API, filtering relevant messages and forwarding formatted alerts reliably into a target Telegram chat.',
      learnings: [
        'Working with bot authentication tokens, API requests, and rate limits safely.',
        'Designing clean message formatting and basic filtering to cut alert noise.',
        'Thinking through privacy and security hygiene for forwarded notifications.',
      ],
      tags: ['Python', 'Telegram API', 'Automation'],
      url: 'https://t.me/zyreb',
      cta: 'Telegram',
    },
    {
      id: 'PRJ-07',
      slug: 'qr-security-guard-checkin',
      category: 'WEB',
      categoryLabel: 'SYSTEM CONCEPT',
      title: 'QR-Based Security Guard Check-In System',
      status: 'CONCEPT',
      summary:
        'A digital verification and attendance concept streamlining security guard check-ins using QR codes and clean web-based logging workflows.',
      problem:
        'Paper registers for campus/building guard rounds are slow to verify, easy to backdate, and hard to audit across shifts.',
      howItWorks:
        'Designed a mobile-friendly QR scanning flow where checkpoint QR codes log timestamped digital check-ins through a simple web interface, creating an organized and auditable shift trail.',
      learnings: [
        'Designing ultra-fast mobile scan UX suitable for guards on entry-level Android phones.',
        'Mapping checkpoint verification flows to prevent skipped or duplicate logs.',
        'Structuring shift attendance data cleanly for supervisor review.',
      ],
      tags: ['QR Code Systems', 'Web Development', 'Attendance UX'],
      url: 'https://github.com/gitxdarshan',
      cta: 'GitHub',
    },
  ],

  aiInfraExploration: [
    'Running and experimenting with local AI models.',
    'Working with Ollama and LocalAI.',
    'Experimenting with AI agent frameworks and Hermes Agent.',
    'Configuring AI model endpoints using Azure AI Foundry.',
    'Deploying applications and automation scripts on VPS environments.',
    'Exploring Docker-based workflows and process management using PM2.',
    'Learning about Raspberry Pi-based self-hosted services and NAS infrastructure.',
  ],

  ventures: [
    {
      code: 'VENTURE 01',
      name: 'Genisite',
      stage: 'EARLY STAGE',
      description:
        'An early-stage startup idea focused on providing web development and AI-powered digital solutions.',
      focus: ['Web Development', 'AI Digital Solutions'],
    },
    {
      code: 'VENTURE 02',
      name: 'UniLoop',
      stage: 'EARLY STAGE',
      description:
        'An early-stage product idea exploring technology solutions for university students and campus communities.',
      focus: ['Campus Tech', 'Student Communities'],
    },
  ],

  currentlyLearning: [
    'Strengthening computer science fundamentals.',
    'Improving Python programming and problem-solving skills.',
    'Building practical full-stack and backend projects.',
    'Exploring system design and scalable application architecture.',
    'Understanding cybersecurity and infrastructure.',
    'Experimenting with AI-powered applications and agents.',
    'Learning more about robotics and automation.',
  ],

  beyondCoding:
    'I am curious about how technology works in the real world. My interests include cybersecurity, AI research, robotics, emerging technologies, open-source software, hardware projects, and experimenting with new development tools. I enjoy exploring ideas, learning independently, and building things that sharpen both technical and problem-solving skills.',
};
