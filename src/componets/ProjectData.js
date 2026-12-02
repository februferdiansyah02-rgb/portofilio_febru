export const projectsData = [
  {
    id: 1,
    title: 'Sahabat Sehat',
    category: 'Healthcare Web App',
    year: '2026',
    role: 'Lead Full-Stack Developer',
    duration: '2 months',
    client: 'Healthcare Platform',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    fig1Caption: 'FIG 01 — PRODUCT INTERFACE',
    fig2Caption: 'FIG 02 — CLINICAL WORKSPACE, WHERE EVERY CONSULTATION BEGINS',
    description:
      'A real-time healthcare consultation platform that turns complex patient scheduling into clear, confident decisions.',
    overview:
      'Patients and clinics needed a single source of truth for doctor schedules, appointments, and medical summaries. We built a responsive web platform that brings every consultation step into one calm, focused workspace.',
    challenge:
      'Doctor availability changed dynamically across multiple departments while patients struggled with multi-step forms on mobile devices, causing high booking drop-offs.',
    solution:
      'I designed a modular REST API layer in Node.js that normalizes doctor slot availability in real time, paired with a React and Tailwind CSS interface built for instant mobile booking.',
    responsiveIntro:
      'Designed mobile-first and scaled up with care. Every screen keeps the same clarity, speed, and character, from a 390px phone to a 1440px display.',
    responsiveStats: [
      { value: '100%', label: 'RESPONSIVE LAYOUTS' },
      { value: '98', label: 'LIGHTHOUSE MOBILE SCORE' },
      { value: '4', label: 'BREAKPOINTS, ONE DESIGN SYSTEM' },
    ],
    appUrl: 'app.sahabatsehat.id',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Mapped patient registration journeys, clinic pain points, and the booking decisions made most often.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Designed a RESTful pipeline with Node.js and structured endpoints to unify doctor slot data in real time.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Created a clean component system where status badges and actions are unmistakable across screen sizes.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Rolled out with performance budgets enforced across mobile and desktop viewports.',
      },
    ],
    features: [
      'Instant doctor search filtered by medical specialty and daily availability',
      'Real-time online consultation booking with automated confirmation status',
      'Responsive patient dashboard accessible across desktop and mobile browsers',
      'Structured medical consultation history and prescription notes',
      'Streamlined three-step appointment flow reducing form friction',
    ],
    impacts: [
      { value: '0.8s', label: 'Average page load, down from 3.4s' },
      { value: '-55%', label: 'Time spent completing appointment booking' },
      { value: '4.9/5', label: 'Usability test score at launch' },
    ],
    quote:
      'For the first time, patients can check doctor schedules and book an appointment in seconds without calling the front desk.',
    quoteAuthor: 'PRODUCT REVIEW — SAHABAT SEHAT',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Git'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 2,
    title: 'KOPI.ONE Inventory',
    category: 'Full-Stack Web App',
    year: '2026',
    role: 'Lead Full-Stack Developer',
    duration: '3 months',
    client: 'KOPI.ONE Roastery & Cafe',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    fig1Caption: 'FIG 01 — WAREHOUSE & STOCK INTERFACE',
    fig2Caption: 'FIG 02 — ROASTERY INVENTORY DESK, WHERE STOCK DECISIONS BEGIN',
    description:
      'A warehouse and cafe inventory platform that turns daily stock movements into clear, real-time operational control.',
    overview:
      'KOPI.ONE needed a single source of truth for roastery managers tracking green beans, supplier deliveries, and daily cafe usage. We built an automated inventory platform that brings every stock movement into one focused dashboard.',
    challenge:
      'Incoming goods from suppliers and daily cafe consumption were tracked across disconnected spreadsheets, leading to stock discrepancies and delayed restocking.',
    solution:
      'I engineered a relational MySQL schema and Laravel backend with transactional stock triggers, automatically updating balances on every incoming and outgoing entry.',
    responsiveIntro:
      'Designed for warehouse tablets and desktop monitors alike. Every table and stock alert keeps full clarity from a 390px phone to a 1440px display.',
    responsiveStats: [
      { value: '100%', label: 'RESPONSIVE LAYOUTS' },
      { value: '97', label: 'LIGHTHOUSE PERFORMANCE' },
      { value: '4', label: 'BREAKPOINTS, ONE DESIGN SYSTEM' },
    ],
    appUrl: 'app.kopione.id',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Audited warehouse receiving workflows, supplier logs, and daily cafe stock deduction habits.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Modeled normalized MySQL tables for categories, suppliers, incoming goods, and outgoing stock.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Built a high-contrast admin dashboard highlighting low-stock thresholds and audit trails.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Deployed to production hosting with automated validation rules preventing negative stock.',
      },
    ],
    features: [
      'Automated stock calculation on every incoming and outgoing warehouse transaction',
      'Centralized supplier directory and raw coffee bean batch tracking',
      'Low-stock threshold alerts for proactive procurement planning',
      'Role-based access control for warehouse staff and cafe managers',
      'One-click monthly inventory mutation reports for operational audits',
    ],
    impacts: [
      { value: '0%', label: 'Daily stock discrepancy rate' },
      { value: '-65%', label: 'Time spent preparing monthly stock reports' },
      { value: '4.9/5', label: 'Operational reliability score' },
    ],
    quote:
      'For the first time, our team trusts the stock numbers on screen without double-checking manual spreadsheets.',
    quoteAuthor: 'OPERATIONAL INSIGHT — KOPI.ONE',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Git'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 3,
    title: 'MyLaundry Platform',
    category: 'Mobile & Web Marketplace',
    year: '2026',
    role: 'Full-Stack & Database Developer',
    duration: '2 months',
    client: 'On-Demand Marketplace',
    image:
      'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    fig1Caption: 'FIG 01 — MULTI-ROLE MARKETPLACE INTERFACE',
    fig2Caption: 'FIG 02 — ATOMIC ORDER LIFECYCLE & PARTNER DESK',
    description:
      'An on-demand laundry marketplace uniting a customer mobile app and partner web dashboard on atomic PostgreSQL transactions.',
    overview:
      'MyLaundry connects customers with nearby laundry partners through an Expo React Native mobile app and a React web console backed by a 16-table Supabase PostgreSQL database.',
    challenge:
      'Concurrent order placements, weight pricing updates, and status transitions risked race conditions and inconsistent order states between customer and partner apps.',
    solution:
      'I implemented PL/pgSQL atomic RPC functions, database triggers, and composite indexes in PostgreSQL, verified by 34 automated Jest integration tests.',
    responsiveIntro:
      'Engineered across native mobile and desktop web. Every order timeline keeps identical speed and clarity from a 390px phone to a 1440px partner screen.',
    responsiveStats: [
      { value: '100%', label: 'ATOMIC DATA INTEGRITY' },
      { value: '34', label: 'AUTOMATED JEST TESTS' },
      { value: '16', label: 'RELATIONAL TABLES' },
    ],
    appUrl: 'app.mylaundry.id',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Defined dual-sided workflows for customer pickup orders and partner queue management.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Designed a 16-table PostgreSQL schema with PL/pgSQL atomic transactions and composite indexes.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Built the customer mobile experience in React Native and the partner console in React + TypeScript.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Validated end-to-end state transitions with 34 automated Jest test suites.',
      },
    ],
    features: [
      'Customer mobile app built with React Native and Expo Go for instant order booking',
      'Partner web dashboard in React and TypeScript for real-time queue processing',
      'Atomic PL/pgSQL transactions eliminating race conditions on order updates',
      'Automated database triggers and composite indexes for fast query execution',
      'Full test coverage across 34 automated Jest test cases',
    ],
    impacts: [
      { value: '0.4s', label: 'Average RPC transaction response time' },
      { value: '34/34', label: 'Automated Jest test suites passing' },
      { value: '100%', label: 'Order state consistency under load' },
    ],
    quote:
      'Atomic database transactions ensure every pickup, wash, and delivery update stays synchronized across customer and partner screens.',
    quoteAuthor: 'SYSTEM ARCHITECTURE — MYLAUNDRY',
    tech: ['React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Node.js'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 4,
    title: 'Hydration Tracker PWA',
    category: 'Progressive Web App',
    year: '2026',
    role: 'Full-Stack Web Developer',
    duration: '1 month',
    client: 'Personal Wellness PWA',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    fig1Caption: 'FIG 01 — DAILY HYDRATION PROGRESS INTERFACE',
    fig2Caption: 'FIG 02 — INSTALLABLE PWA EXPERIENCE',
    description:
      'An installable Progressive Web App for daily hydration tracking with personalized intake targets and automatic daily resets.',
    overview:
      'Busy schedules make it easy to overlook daily water intake. Hydration Tracker delivers a lightweight, installable PWA that calculates personalized targets and logs intake in a single tap.',
    challenge:
      'Delivering a native-like mobile experience directly from the browser while maintaining authenticated progress sync and automatic midnight resets.',
    solution:
      'I built a React and Tailwind CSS PWA backed by a Node.js/Express REST API with JWT authentication and automated daily progress reset logic.',
    responsiveIntro:
      'Designed mobile-first as an installable PWA. Every ring and quick-log button adapts seamlessly from a 390px phone to a 1440px desktop.',
    responsiveStats: [
      { value: '100%', label: 'PWA INSTALLABLE' },
      { value: '99', label: 'LIGHTHOUSE MOBILE SCORE' },
      { value: '1-Tap', label: 'INSTANT INTAKE LOGGING' },
    ],
    appUrl: 'hyrdretiontreker.netlify.app',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Defined personalized hydration formulas based on body weight and daily activity levels.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Built a JWT-secured Node.js & Express API with automated daily progress reset scheduling.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Crafted a clean visual progress ring and one-tap beverage presets using Tailwind CSS.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Configured Service Workers and deployed to Netlify for instant home-screen installation.',
      },
    ],
    features: [
      'Personalized daily water intake goal calculator based on user profile',
      'One-tap intake logging with real-time visual progress feedback',
      'Automated daily progress reset at midnight without manual clearing',
      'JWT-authenticated user sessions with persistent hydration history',
      'Full Progressive Web App support for offline caching and home-screen install',
    ],
    impacts: [
      { value: '0.5s', label: 'Instant cold-start via Service Worker' },
      { value: '1-Tap', label: 'Fastest daily intake logging flow' },
      { value: '100%', label: 'PWA compliance score on Lighthouse' },
    ],
    quote:
      'Fast, installable straight from the browser, and effortless to log water intake throughout a busy workday.',
    quoteAuthor: 'USER EXPERIENCE — HYDRATION TRACKER',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Git'],
    link: 'https://hyrdretiontreker.netlify.app/',
  },
];

export const getProjects = () => projectsData;

export default projectsData;