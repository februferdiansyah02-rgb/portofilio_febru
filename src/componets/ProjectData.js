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
    gallery: [
      {
        src: '/image/kopi/login.png',
        label: 'LOGIN',
        caption:
          'Admin authentication screen with the KOPI.ONE dark-and-gold theme and credential validation.',
      },
      {
        src: '/image/kopi/dashboard.png',
        label: 'DASHBOARD',
        caption:
          'Stock KPIs, low-stock alerts, and monthly movement charts that drive restock decisions.',
      },
    ],
    fig1Caption: 'FIG 01 — WAREHOUSE DASHBOARD & STOCK OVERVIEW',
    fig2Caption: 'FIG 02 — MONTHLY STOCK ANALYTICS, WHERE RESTOCK DECISIONS BEGIN',
    description:
      'A full-stack coffee warehouse inventory platform built with Laravel that turns incoming and outgoing transactions into accurate, real-time stock control.',
    overview:
      'KOPI.ONE needed a single source of truth for tracking coffee products, suppliers, and every stock movement in the warehouse. I built an inventory platform on Laravel 13, MySQL, Tailwind CSS and Alpine.js that centralizes master data, automates stock updates, and surfaces trends through an analytics dashboard and report suite.',
    challenge:
      'Stock was recorded manually across scattered sheets, causing mismatched balances, untraceable incoming/outgoing history, and no early warning when coffee ran low — while concurrent outbound entries risked pushing stock below zero.',
    solution:
      'I engineered a normalized MySQL schema and a Laravel backend that wraps every stock mutation in a database transaction. Confirming a transaction atomically updates the coffee master and warehouse item balances and records the movement, while outbound validation blocks any entry that exceeds available stock.',
    responsiveIntro:
      'Designed for warehouse tablets and desktop monitors alike. Every table, stock alert, and analytics chart keeps full clarity from a 390px phone to a 1440px display.',
    responsiveStats: [
      { value: '6', label: 'REPORT MODULES WITH CSV EXPORT' },
      { value: '100%', label: 'ATOMIC STOCK TRANSACTIONS' },
      { value: '2', label: 'AUTH LAYERS: WEB + SANCTUM API' },
    ],
    appUrl: 'app.kopione.id',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Mapped warehouse receiving workflows, supplier logs, and daily stock deduction habits into a clear product requirements document.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Modeled normalized MySQL tables for categories, suppliers, coffee, incoming/outgoing goods, and item movements over Laravel MVC.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Built a responsive Tailwind + Alpine.js dashboard with KPI cards, low-stock alerts, and Chart.js stock-movement graphs.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Containerized the app with Docker (PHP-Apache, PDO MySQL) and prepared production deployment with cached configuration.',
      },
    ],
    features: [
      'Atomic stock updates on every confirmed incoming and outgoing transaction (DB::transaction)', 
      'Multi-item incoming goods with supplier directory, invoice, and optional unit cost',
      'Outgoing goods with live stock validation, purpose tracking, and automatic rollback on edit/delete',
      'Master data CRUD for coffee products, categories, and suppliers with search and filters',
      'Dashboard KPIs, low-stock threshold alerts, and monthly net-stock analytics with Chart.js',
      'Six report modules — stock, incoming, outgoing, stock cards, monthly analysis, supplier recap — with one-click CSV export',
      'Role-ready authentication via Laravel Breeze plus a token-based Sanctum REST API',
    ],
    impacts: [
      { value: 'Atomic', label: 'Stock consistency enforced by database transactions' },
      { value: '6', label: 'Operational report types available with CSV export' },
      { value: '0', label: 'Negative-stock entries allowed by server-side validation' },
    ],
    quote:
      'For the first time, the team trusts the stock numbers on screen without double-checking manual spreadsheets.',
    quoteAuthor: 'OPERATIONAL INSIGHT — KOPI.ONE',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Chart.js', 'Docker', 'Git'],
    link: 'https://github.com/februferdiansyah02-rgb/Warehouse-Coffe',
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
    category: 'Full-Stack Wellness PWA',
    year: '2026',
    role: 'Full-Stack Web Developer',
    duration: '1 month',
    client: 'Personal Wellness PWA',
    image: '/image/hyrdro_trekker.png',
    secondaryImage: '/image/hydration-analysis-desktop.jpg',
    mobileImage: '/image/hydration-home-mobile.jpg',
    fig1Caption: 'FIG 01 — DAILY HYDRATION DASHBOARD & PROGRESS RING',
    fig2Caption: 'FIG 02 — DAILY, WEEKLY & MONTHLY HYDRATION ANALYTICS',
    description:
      'An installable hydration PWA that logs daily water intake, visualizes progress over time, sends scheduled Web Push reminders, and rewards consistency with points and vouchers.',
    overview:
      'Busy schedules make it easy to overlook daily water intake. Hydration Tracker turns that habit into a guided routine: one-tap logging, a visual daily goal, weekly and monthly insights, gentle push reminders, and a reward system that keeps users coming back.',
    challenge:
      'Delivering time-sensitive reminders across browser sessions, keeping hydration data consistent per user, and preventing duplicate reward redemptions while still supporting a native-like, installable experience.',
    solution:
      'I built a React 19 + Tailwind CSS 4 PWA backed by an Express REST API on Netlify Functions and Supabase PostgreSQL. Authentication uses Supabase Auth, Row Level Security scopes every record to its owner, and SQL RPC functions make reward point deductions and redemptions atomic and idempotent. A scheduled function runs every minute to dispatch Web Push reminders through a Service Worker.',
    responsiveIntro:
      'Designed mobile-first as an installable PWA and scaled up to a full desktop dashboard. Progress rings, quick-log presets, and analytics charts keep the same clarity from a 390px phone to a 1440px display.',
    responsiveStats: [
      { value: '3', label: 'REPORT PERIODS — DAILY / WEEKLY / MONTHLY' },
      { value: '2', label: 'REMINDER MODES — CUSTOM & AUTO' },
      { value: '7-Day', label: 'CHECK-IN STREAK WITH BONUS POINTS' },
    ],
    appUrl: 'hyrdretiontreker.netlify.app',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Mapped daily hydration habits, target-setting needs, and the reminder patterns users actually respond to.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Designed an Express REST API over Supabase PostgreSQL with RLS policies and SQL RPC functions for atomic reward transactions.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Built a responsive React + Tailwind dashboard with an SVG progress ring, quick-add presets, and daily/weekly/monthly analytics.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Configured a Service Worker with VAPID Web Push plus a per-minute scheduled function, then deployed the whole stack to Netlify.',
      },
    ],
    features: [
      'One-tap water logging (250ml–1L presets and custom amounts) with live progress toward a daily goal',
      'Daily, weekly, and monthly hydration analytics with streaks and contextual insights',
      'Custom and automatic reminders delivered as scheduled browser Web Push notifications',
      'Daily check-in rewards, 7-day streak bonuses, and a point-redemption voucher shop',
      'Secure multi-user accounts with Supabase Auth, PostgreSQL Row Level Security, and idempotent reward transactions',
    ],
    impacts: [
      { value: '10', label: 'Points earned per daily check-in' },
      { value: '40', label: 'Bonus points every 7-day streak' },
      { value: '2', label: 'Reminder modes: custom schedule & auto interval' },
    ],
    quote:
      'Turned hydration from a forgotten chore into a daily habit — log a glass in one tap, see the progress ring fill, and get a gentle nudge right when it matters.',
    quoteAuthor: 'USER EXPERIENCE — HYDRATION TRACKER',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Supabase', 'Git'],
    link: 'https://hyrdretiontreker.netlify.app/',
  },
  {
    id: 5,
    title: 'NOBUND Outerwear',
    category: 'Fashion Storefront & Order API',
    year: '2026',
    role: 'Front-End & Backend Developer',
    duration: 'December 2026',
    client: 'NOBUND Streetwear Label',
    image: '/image/nobound/hero-mode.png',
    secondaryImage: '/image/nobound/produk_1.png',
    mobileImage: '/image/nobound/model_mobile.png',
    gallery: [
      {
        src: '/image/nobound/model-3.jpeg',
        label: '3D GALLERY',
        caption:
          'Drag-to-rotate circular product gallery with click-to-focus cards and pointer support for touch screens.',
      },
      {
        src: '/image/nobound/model-right.png',
        label: 'ORDER MODAL',
        caption:
          'Product detail panel with color selection, live Rupiah totals, quantity controls, and a validated customer form.',
      },
    ],
    fig1Caption: 'FIG 01 — EDITORIAL HERO & WINTER CAMPAIGN',
    fig2Caption: 'FIG 02 — PRODUCT SHOWCASE, BUILT AS A FULL-SCREEN STATEMENT',
    description:
      'An editorial streetwear storefront that pairs a bold winter campaign with an interactive 3D product gallery and a real order pipeline backed by Supabase.',
    overview:
      'NOBUND needed a launch page that felt like a fashion magazine instead of a catalogue. I built a single-page React experience with oversized typography, monochrome imagery, scroll reveals, and a draggable circular product gallery. Every product card opens an order modal that writes real orders into PostgreSQL through an Express API.',
    challenge:
      'A winter collection has to be felt, not merely listed. Static grids flattened the oversized silhouettes, and the order flow relied on manual messages with no structured record of customer, variant, quantity, or total.',
    solution:
      'I composed the page from four editorial sections with custom IntersectionObserver reveals and a CSS 3D cylinder gallery driven by pointer drag and click-to-focus. On the backend, a modular Express controller validates each order payload before inserting it into Supabase, and clear API errors are surfaced directly inside the modal.',
    responsiveIntro:
      'Built mobile-first with touch-friendly drag gestures, then scaled into a full-bleed desktop campaign. Typography, product cards, and the order form keep the same editorial rhythm from a 390px phone to a 1440px display.',
    responsiveStats: [
      { value: '4', label: 'WINTER PRODUCTS IN THE ROTATING GALLERY' },
      { value: '8', label: '3D CARD POSITIONS AROUND THE CYLINDER' },
      { value: 'IDR', label: 'LIVE PRICE FORMATTING WITH ID-LOCALE' },
    ],
    appUrl: 'nobund-outerwear-collection.vercel.app',
    process: [
      {
        step: 'PHASE 01',
        title: 'Discovery',
        detail:
          'Studied editorial fashion references and mapped the product data, variant colors, and customer details needed to turn a browse session into an order.',
      },
      {
        step: 'PHASE 02',
        title: 'Architecture',
        detail:
          'Split the build into a Vite React frontend and a modular Express API with separate routes and controllers for products, orders, cart, wishlist, contact, and auth.',
      },
      {
        step: 'PHASE 03',
        title: 'Interface',
        detail:
          'Styled the campaign in Tailwind CSS 4 with Anton and Montserrat, added IntersectionObserver reveal animations, and engineered the drag-controlled CSS 3D product cylinder.',
      },
      {
        step: 'PHASE 04',
        title: 'Launch',
        detail:
          'Wired orders into Supabase PostgreSQL, added validation and readable error states, then deployed frontend and API as separate Vercel services behind a single /api rewrite.',
      },
    ],
    features: [
      'Full-screen editorial landing page with hero, product showcase, 3D gallery, and brand manifesto sections',
      'Drag-to-rotate circular product gallery with click-to-focus cards and responsive pointer gestures',
      'Product detail modal with color variants, quantity controls, and live IDR price totals',
      'Customer order form with required-field validation and submitting, success, and error states',
      'Express REST API with modular routes and controllers for products, orders, cart, wishlist, contact, and auth',
      'Persistent order storage in Supabase PostgreSQL with server-side payload validation',
      'One Vercel deployment routing the SPA and Express API through a shared /api rewrite',
    ],
    impacts: [
      { value: '4', label: 'Winter products presented in a single interactive gallery' },
      { value: '100%', label: 'Orders persisted to PostgreSQL with validated payloads' },
      { value: '1', label: 'Combined deployment for frontend and API via Vercel services' },
    ],
    quote:
      'A fashion launch that reads like an editorial spread, yet every product card can turn into a real, recorded order in a few taps.',
    quoteAuthor: 'PRODUCT EXPERIENCE — NOBUND OUTERWEAR',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase',
      'Vercel',
      'Git',
    ],
    link: 'https://nobund-outerwear-collection.vercel.app',
  },
];

export const getProjects = () => projectsData;

export default projectsData;