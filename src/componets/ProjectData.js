const common = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Git'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 2,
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
      },
      {
        src: '/image/kopi/dashboard.png',
        label: 'DASHBOARD',
      },
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Chart.js', 'Docker', 'Git'],
    link: 'https://github.com/februferdiansyah02-rgb/Warehouse-Coffe',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    tech: [
      'React Native',
      'Expo',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Supabase',
      'PL/pgSQL',
      'Jest',
    ],
    link: 'https://github.com/sahrul-xyz/Final-Exam-database-Software-Dev-MyLaundry-app-',
  },
  {
    id: 4,
    image: '/image/hyrdro_trekker.png',
    secondaryImage: '/image/hydration-analysis-desktop.jpg',
    mobileImage: '/image/hydration-home-mobile.jpg',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Supabase', 'Git'],
    link: 'https://hyrdretiontreker.netlify.app/',
  },
  {
    id: 5,
    image: '/image/nobound/hero-mode.png',
    secondaryImage: '/image/nobound/produk_1.png',
    mobileImage: '/image/nobound/model_mobile.png',
    gallery: [
      {
        src: '/image/nobound/model-3.jpeg',
        label: '3D GALLERY',
      },
      {
        src: '/image/nobound/model-right.png',
        label: 'ORDER MODAL',
      },
    ],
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

const localized = {
  en: [
    {
      title: 'Sahabat Sehat',
      category: 'Healthcare Web App',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      duration: '2 months',
      client: 'Healthcare Platform',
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
        { step: 'PHASE 01', title: 'Discovery', detail: 'Mapped patient registration journeys, clinic pain points, and the booking decisions made most often.' },
        { step: 'PHASE 02', title: 'Architecture', detail: 'Designed a RESTful pipeline with Node.js and structured endpoints to unify doctor slot data in real time.' },
        { step: 'PHASE 03', title: 'Interface', detail: 'Created a clean component system where status badges and actions are unmistakable across screen sizes.' },
        { step: 'PHASE 04', title: 'Launch', detail: 'Rolled out with performance budgets enforced across mobile and desktop viewports.' },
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
    },
    {
      title: 'KOPI.ONE Inventory',
      category: 'Full-Stack Web App',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      duration: '3 months',
      client: 'KOPI.ONE Roastery & Cafe',
      galleryCaptions: [
        'Admin authentication screen with the KOPI.ONE dark-and-gold theme and credential validation.',
        'Stock KPIs, low-stock alerts, and monthly movement charts that drive restock decisions.',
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
        { step: 'PHASE 01', title: 'Discovery', detail: 'Mapped warehouse receiving workflows, supplier logs, and daily stock deduction habits into a clear product requirements document.' },
        { step: 'PHASE 02', title: 'Architecture', detail: 'Modeled normalized MySQL tables for categories, suppliers, coffee, incoming/outgoing goods, and item movements over Laravel MVC.' },
        { step: 'PHASE 03', title: 'Interface', detail: 'Built a responsive Tailwind + Alpine.js dashboard with KPI cards, low-stock alerts, and Chart.js stock-movement graphs.' },
        { step: 'PHASE 04', title: 'Launch', detail: 'Containerized the app with Docker (PHP-Apache, PDO MySQL) and prepared production deployment with cached configuration.' },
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
    },
    {
      title: 'MyLaundry Platform',
      category: 'Mobile & Web Marketplace',
      year: '2026',
      role: 'Full-Stack & Database Developer',
      duration: '2 months',
      client: 'On-Demand Marketplace',
      fig1Caption: 'FIG 01 — MULTI-ROLE MARKETPLACE INTERFACE',
      fig2Caption: 'FIG 02 — ATOMIC ORDER LIFECYCLE & PARTNER DESK',
      description:
        'An on-demand laundry marketplace with a weighing-first payment flow, uniting a customer mobile app and partner web dashboard on atomic PostgreSQL transactions.',
      overview:
        'MyLaundry connects customers with nearby laundry outlets through an Expo React Native mobile app and a React + Vite partner dashboard, backed by a 16-table Supabase PostgreSQL database with Row Level Security, Realtime status updates, and simulated payments/payouts.',
      challenge:
        'Estimated laundry weight rarely matches the actual weight at the outlet, so prices must be finalized after re-weighing. At the same time, order creation touches several tables at once, and customer/partner views must stay consistent without leaking each other’s data.',
      solution:
        'I designed a weighing-first lifecycle (pending_partner → pending_payment → processing → completed), wrapped order creation in an atomic PL/pgSQL RPC (create_order_atomic), enforced tenant isolation with RLS policies, and added composite indexes plus analytical views for partner reporting.',
      responsiveIntro:
        'Engineered across native mobile and desktop web. Every order timeline keeps identical speed and clarity from a 390px phone to a 1440px partner screen.',
      responsiveStats: [
        { value: '16', label: 'NORMALIZED RELATIONAL TABLES' },
        { value: '34', label: 'AUTOMATED JEST TESTS' },
        { value: '5', label: 'COMPOSITE INDEXES' },
      ],
      appUrl: 'app.mylaundry.id',
      process: [
        { step: 'PHASE 01', title: 'Discovery', detail: 'Interviewed prospective users, then defined the weighing-first flow (estimate → re-weigh → fix price → pay → wash), dual roles, deadlines, and commission rules in a PRD.' },
        { step: 'PHASE 02', title: 'Architecture', detail: 'Designed a 16-table PostgreSQL schema with 3NF normalisation, deliberate price snapshots, RLS policies, an atomic PL/pgSQL order RPC, capacity reservations, and composite indexes.' },
        { step: 'PHASE 03', title: 'Interface', detail: 'Built the Expo React Native customer app (catalog, maps, orders, auth) and the React + Vite partner dashboard (weighing modal, queues, analytics) with Supabase Realtime.' },
        { step: 'PHASE 04', title: 'Launch', detail: 'Added Edge Functions for order expiry and simulated payouts, then validated state transitions, commission math, and formatters with 34 automated Jest tests.' },
      ],
      features: [
        'Customer mobile app (Expo, React Native) with outlet catalog, map view, order booking, and real-time tracking',
        'Weighing-first checkout: partner re-weighs laundry and sets a fixed price before payment confirmation',
        'Atomic create_order_atomic PL/pgSQL RPC for orders, items, audit history, and capacity reservations',
        'RLS policies isolating customer and partner data, plus auto-created profiles via a database trigger',
        'Composite indexes and analytical views (v_partner_analytics, v_service_sales_report) for partner reporting',
        'Edge Functions for 15/30-minute order expiry and 5% commission payout simulation after the 1-hour complaint window',
        '34 automated Jest tests covering business rules, state machine, formatters, maps, and location logic',
      ],
      impacts: [
        { value: '16', label: 'Relational tables with 3NF design and deliberate snapshots' },
        { value: '34', label: 'Automated Jest tests passing' },
        { value: '5%', label: 'Default marketplace commission with rate snapshot' },
      ],
      quote:
        'Re-weighing first and locking the price through an atomic database transaction keeps customer bills and partner queues trustworthy.',
      quoteAuthor: 'SYSTEM ARCHITECTURE — MYLAUNDRY',
    },
    {
      title: 'Hydration Tracker PWA',
      category: 'Full-Stack Wellness PWA',
      year: '2026',
      role: 'Full-Stack Web Developer',
      duration: '1 month',
      client: 'Personal Wellness PWA',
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
        { step: 'PHASE 01', title: 'Discovery', detail: 'Mapped daily hydration habits, target-setting needs, and the reminder patterns users actually respond to.' },
        { step: 'PHASE 02', title: 'Architecture', detail: 'Designed an Express REST API over Supabase PostgreSQL with RLS policies and SQL RPC functions for atomic reward transactions.' },
        { step: 'PHASE 03', title: 'Interface', detail: 'Built a responsive React + Tailwind dashboard with an SVG progress ring, quick-add presets, and daily/weekly/monthly analytics.' },
        { step: 'PHASE 04', title: 'Launch', detail: 'Configured a Service Worker with VAPID Web Push plus a per-minute scheduled function, then deployed the whole stack to Netlify.' },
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
    },
    {
      title: 'NOBUND Outerwear',
      category: 'Fashion Storefront & Order API',
      year: '2026',
      role: 'Front-End & Backend Developer',
      duration: 'December 2026',
      client: 'NOBUND Streetwear Label',
      galleryCaptions: [
        'Drag-to-rotate circular product gallery with click-to-focus cards and pointer support for touch screens.',
        'Product detail panel with color selection, live Rupiah totals, quantity controls, and a validated customer form.',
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
        { step: 'PHASE 01', title: 'Discovery', detail: 'Studied editorial fashion references and mapped the product data, variant colors, and customer details needed to turn a browse session into an order.' },
        { step: 'PHASE 02', title: 'Architecture', detail: 'Split the build into a Vite React frontend and a modular Express API with separate routes and controllers for products, orders, cart, wishlist, contact, and auth.' },
        { step: 'PHASE 03', title: 'Interface', detail: 'Styled the campaign in Tailwind CSS 4 with Anton and Montserrat, added IntersectionObserver reveal animations, and engineered the drag-controlled CSS 3D product cylinder.' },
        { step: 'PHASE 04', title: 'Launch', detail: 'Wired orders into Supabase PostgreSQL, added validation and readable error states, then deployed frontend and API as separate Vercel services behind a single /api rewrite.' },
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
    },
  ],
  id: [
    {
      title: 'Sahabat Sehat',
      category: 'Aplikasi Web Kesehatan',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      duration: '2 bulan',
      client: 'Platform Kesehatan',
      fig1Caption: 'GAMBAR 01 — ANTARMUKA PRODUK',
      fig2Caption: 'GAMBAR 02 — RUANG KERJA KLINIS, TEMPAT SETIAP KONSULTASI DIMULAI',
      description:
        'Platform konsultasi kesehatan real-time yang mengubah penjadwalan pasien yang rumit menjadi keputusan yang jelas dan cepat.',
      overview:
        'Pasien dan klinik membutuhkan satu sumber data terpadu untuk jadwal dokter, janji temu, dan ringkasan medis. Kami membangun platform web responsif yang menyatukan setiap langkah konsultasi dalam satu ruang kerja yang tenang dan fokus.',
      challenge:
        'Ketersediaan dokter berubah secara dinamis di banyak poli, sementara pasien kesulitan mengisi formulir multi-langkah di perangkat mobile sehingga banyak pemesanan dibatalkan.',
      solution:
        'Saya merancang lapisan REST API modular di Node.js yang menormalisasi ketersediaan slot dokter secara real-time, dipadukan dengan antarmuka React dan Tailwind CSS yang dirancang untuk pemesanan mobile yang cepat.',
      responsiveIntro:
        'Dirancang mobile-first lalu diskalakan dengan cermat. Setiap layar menjaga kejernihan, kecepatan, dan karakter yang sama, dari ponsel 390px hingga layar 1440px.',
      responsiveStats: [
        { value: '100%', label: 'LAYOUT RESPONSIF' },
        { value: '98', label: 'SKOR LIGHTHOUSE MOBILE' },
        { value: '4', label: 'BREAKPOINT, SATU SISTEM DESAIN' },
      ],
      appUrl: 'app.sahabatsehat.id',
      process: [
        { step: 'FASE 01', title: 'Discovery', detail: 'Memetakan alur pendaftaran pasien, titik masalah klinik, dan keputusan pemesanan yang paling sering dilakukan.' },
        { step: 'FASE 02', title: 'Arsitektur', detail: 'Merancang pipeline RESTful dengan Node.js dan endpoint terstruktur untuk menyatukan data slot dokter secara real-time.' },
        { step: 'FASE 03', title: 'Antarmuka', detail: 'Membuat sistem komponen yang bersih agar badge status dan aksi mudah dipahami di berbagai ukuran layar.' },
        { step: 'FASE 04', title: 'Peluncuran', detail: 'Meluncurkan dengan batasan performa yang dijaga di tampilan mobile maupun desktop.' },
      ],
      features: [
        'Pencarian dokter instan berdasarkan spesialisasi dan ketersediaan harian',
        'Pemesanan konsultasi online real-time dengan status konfirmasi otomatis',
        'Dashboard pasien responsif yang dapat diakses dari desktop maupun mobile',
        'Riwayat konsultasi medis dan catatan resep yang terstruktur',
        'Alur janji temu tiga langkah yang mengurangi friksi pengisian formulir',
      ],
      impacts: [
        { value: '0,8 dtk', label: 'Rata-rata muat halaman, turun dari 3,4 dtk' },
        { value: '-55%', label: 'Waktu yang dibutuhkan untuk menyelesaikan pemesanan' },
        { value: '4,9/5', label: 'Skor uji kegunaan saat peluncuran' },
      ],
      quote:
        'Untuk pertama kalinya, pasien bisa mengecek jadwal dokter dan membuat janji temu dalam hitungan detik tanpa menelepon front desk.',
      quoteAuthor: 'ULASAN PRODUK — SAHABAT SEHAT',
    },
    {
      title: 'KOPI.ONE Inventory',
      category: 'Aplikasi Web Full-Stack',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      duration: '3 bulan',
      client: 'KOPI.ONE Roastery & Cafe',
      galleryCaptions: [
        'Layar autentikasi admin dengan tema gelap-emas KOPI.ONE dan validasi kredensial.',
        'KPI stok, peringatan stok menipis, dan grafik pergerakan bulanan untuk mendukung keputusan restok.',
      ],
      fig1Caption: 'GAMBAR 01 — DASHBOARD GUDANG & RINGKASAN STOK',
      fig2Caption: 'GAMBAR 02 — ANALITIK STOK BULANAN, TEMPAT KEPUTUSAN RESTOK DIMULAI',
      description:
        'Platform inventori gudang kopi full-stack berbasis Laravel yang mengubah transaksi masuk dan keluar menjadi kontrol stok real-time yang akurat.',
      overview:
        'KOPI.ONE membutuhkan satu sumber kebenaran untuk melacak produk kopi, pemasok, dan setiap pergerakan stok di gudang. Saya membangun platform inventori dengan Laravel 13, MySQL, Tailwind CSS, dan Alpine.js yang memusatkan data master, mengotomatisasi pembaruan stok, serta menampilkan tren melalui dashboard analitik dan rangkaian laporan.',
      challenge:
        'Stok dicatat manual di lembar yang tersebar, menyebabkan saldo tidak cocok, riwayat masuk/keluar sulit dilacak, dan tidak ada peringatan dini saat kopi menipis — sementara input barang keluar yang bersamaan berisiko membuat stok minus.',
      solution:
        'Saya merancang skema MySQL ternormalisasi dan backend Laravel yang membungkus setiap mutasi stok dalam transaksi database. Saat transaksi dikonfirmasi, sistem memperbarui master kopi dan saldo gudang secara atomik serta mencatat pergerakan, sementara validasi keluar mencegah input yang melebihi stok tersedia.',
      responsiveIntro:
        'Dirancang untuk tablet gudang maupun monitor desktop. Setiap tabel, peringatan stok, dan grafik analitik tetap jelas dari ponsel 390px hingga layar 1440px.',
      responsiveStats: [
        { value: '6', label: 'MODUL LAPORAN DENGAN EKSPOR CSV' },
        { value: '100%', label: 'TRANSAKSI STOK ATOMIK' },
        { value: '2', label: 'LAPIS AUTH: WEB + SANCTUM API' },
      ],
      appUrl: 'app.kopione.id',
      process: [
        { step: 'FASE 01', title: 'Discovery', detail: 'Memetakan alur penerimaan gudang, pencatatan pemasok, dan kebiasaan pengurangan stok harian ke dalam dokumen kebutuhan produk yang jelas.' },
        { step: 'FASE 02', title: 'Arsitektur', detail: 'Memodelkan tabel MySQL ternormalisasi untuk kategori, pemasok, kopi, barang masuk/keluar, dan pergerakan item di atas Laravel MVC.' },
        { step: 'FASE 03', title: 'Antarmuka', detail: 'Membangun dashboard responsif Tailwind + Alpine.js dengan kartu KPI, peringatan stok menipis, dan grafik pergerakan stok Chart.js.' },
        { step: 'FASE 04', title: 'Peluncuran', detail: 'Mengemas aplikasi dengan Docker (PHP-Apache, PDO MySQL) dan menyiapkan deployment produksi dengan konfigurasi ter-cache.' },
      ],
      features: [
        'Pembaruan stok atomik pada setiap transaksi masuk dan keluar yang dikonfirmasi (DB::transaction)',
        'Barang masuk multi-item dengan direktori pemasok, faktur, dan harga satuan opsional',
        'Barang keluar dengan validasi stok langsung, pelacakan tujuan, dan rollback otomatis saat edit/hapus',
        'CRUD data master untuk produk kopi, kategori, dan pemasok dengan pencarian dan filter',
        'KPI dashboard, peringatan ambang stok menipis, dan analitik stok bersih bulanan dengan Chart.js',
        'Enam modul laporan — stok, masuk, keluar, kartu stok, analisis bulanan, rekap pemasok — dengan ekspor CSV sekali klik',
        'Autentikasi siap peran via Laravel Breeze plus REST API berbasis token Sanctum',
      ],
      impacts: [
        { value: 'Atomik', label: 'Konsistensi stok dijaga oleh transaksi database' },
        { value: '6', label: 'Jenis laporan operasional tersedia dengan ekspor CSV' },
        { value: '0', label: 'Entri stok negatif yang lolos validasi sisi server' },
      ],
      quote:
        'Untuk pertama kalinya, tim mempercayai angka stok di layar tanpa harus mengecek ulang spreadsheet manual.',
      quoteAuthor: 'WAWASAN OPERASIONAL — KOPI.ONE',
    },
    {
      title: 'MyLaundry Platform',
      category: 'Marketplace Mobile & Web',
      year: '2026',
      role: 'Full-Stack & Database Developer',
      duration: '2 bulan',
      client: 'Marketplace On-Demand',
      fig1Caption: 'GAMBAR 01 — ANTARMUKA MARKETPLACE MULTI-PERAN',
      fig2Caption: 'GAMBAR 02 — SIKLUS ORDER ATOMIK & MEJA MITRA',
      description:
        'Marketplace laundry on-demand dengan alur pembayaran timbang-dulu, menyatukan aplikasi mobile pelanggan dan dashboard web mitra di atas transaksi PostgreSQL yang atomik.',
      overview:
        'MyLaundry menghubungkan pelanggan dengan gerai laundry terdekat melalui aplikasi mobile Expo React Native dan dashboard mitra React + Vite, didukung database Supabase PostgreSQL 16 tabel dengan Row Level Security, pembaruan status Realtime, serta simulasi pembayaran/payout.',
      challenge:
        'Berat laundry perkiraan jarang sama dengan berat aktual di gerai, sehingga harga harus ditetapkan setelah penimbangan ulang. Di saat yang sama, pembuatan order menyentuh banyak tabel sekaligus, dan tampilan pelanggan/mitra harus konsisten tanpa saling membocorkan data.',
      solution:
        'Saya merancang siklus timbang-dulu (pending_partner → pending_payment → processing → completed), membungkus pembuatan order dalam RPC PL/pgSQL atomik (create_order_atomic), menegakkan isolasi tenant dengan kebijakan RLS, serta menambah indeks komposit dan view analitik untuk pelaporan mitra.',
      responsiveIntro:
        'Dibangun lintas mobile native dan web desktop. Setiap timeline order menjaga kecepatan dan kejelasan yang sama dari ponsel 390px hingga layar mitra 1440px.',
      responsiveStats: [
        { value: '16', label: 'TABEL RELASIONAL TERNORMALISASI' },
        { value: '34', label: 'TES JEST OTOMATIS' },
        { value: '5', label: 'INDEKS KOMPOSIT' },
      ],
      appUrl: 'app.mylaundry.id',
      process: [
        { step: 'FASE 01', title: 'Discovery', detail: 'Mewawancarai calon pengguna, lalu mendefinisikan alur timbang-dulu (estimasi → timbang ulang → harga tetap → bayar → cuci), peran ganda, tenggat, dan aturan komisi dalam PRD.' },
        { step: 'FASE 02', title: 'Arsitektur', detail: 'Merancang skema PostgreSQL 16 tabel dengan normalisasi 3NF, snapshot harga, kebijakan RLS, RPC order PL/pgSQL atomik, reservasi kapasitas, dan indeks komposit.' },
        { step: 'FASE 03', title: 'Antarmuka', detail: 'Membangun aplikasi pelanggan Expo React Native (katalog, peta, pesanan, auth) dan dashboard mitra React + Vite (modal timbang, antrean, analitik) dengan Supabase Realtime.' },
        { step: 'FASE 04', title: 'Peluncuran', detail: 'Menambahkan Edge Functions untuk kedaluwarsa order dan simulasi payout, lalu memvalidasi transisi status, hitung komisi, dan formatter dengan 34 tes Jest otomatis.' },
      ],
      features: [
        'Aplikasi mobile pelanggan (Expo, React Native) dengan katalog outlet, peta, pemesanan, dan pelacakan real-time',
        'Checkout timbang-dulu: mitra menimbang ulang laundry dan menetapkan harga tetap sebelum konfirmasi pembayaran',
        'RPC PL/pgSQL atomik create_order_atomic untuk order, item, riwayat audit, dan reservasi kapasitas',
        'Kebijakan RLS yang mengisolasi data pelanggan dan mitra, plus profil otomatis via trigger database',
        'Indeks komposit dan view analitik (v_partner_analytics, v_service_sales_report) untuk pelaporan mitra',
        'Edge Functions untuk kedaluwarsa order 15/30 menit dan simulasi payout komisi 5% setelah jendela komplain 1 jam',
        '34 tes Jest otomatis yang mencakup aturan bisnis, mesin status, formatter, peta, dan logika lokasi',
      ],
      impacts: [
        { value: '16', label: 'Tabel relasional dengan desain 3NF dan snapshot harga' },
        { value: '34', label: 'Tes Jest otomatis lulus' },
        { value: '5%', label: 'Komisi marketplace default dengan snapshot rate' },
      ],
      quote:
        'Menimbang ulang dulu dan mengunci harga lewat transaksi database atomik menjaga tagihan pelanggan dan antrean mitra tetap tepercaya.',
      quoteAuthor: 'ARSITEKTUR SISTEM — MYLAUNDRY',
    },
    {
      title: 'Hydration Tracker PWA',
      category: 'PWA Kesehatan Full-Stack',
      year: '2026',
      role: 'Full-Stack Web Developer',
      duration: '1 bulan',
      client: 'PWA Kesehatan Pribadi',
      fig1Caption: 'GAMBAR 01 — DASHBOARD HIDRASI HARIAN & CINCIN PROGRES',
      fig2Caption: 'GAMBAR 02 — ANALITIK HIDRASI HARIAN, MINGGUAN & BULANAN',
      description:
        'PWA hidrasi yang bisa diinstal untuk mencatat asupan air harian, memvisualkan progres dari waktu ke waktu, mengirim pengingat Web Push terjadwal, dan memberi reward atas konsistensi.',
      overview:
        'Jadwal yang padat membuat asupan air harian mudah terlupakan. Hydration Tracker mengubah kebiasaan itu menjadi rutinitas terpandu: pencatatan sekali ketuk, target harian visual, insight mingguan dan bulanan, pengingat lembut, serta sistem reward yang membuat pengguna kembali.',
      challenge:
        'Mengirim pengingat tepat waktu lintas sesi browser, menjaga data hidrasi tetap konsisten per pengguna, dan mencegah penukaran reward ganda sambil tetap menghadirkan pengalaman seperti aplikasi native yang bisa diinstal.',
      solution:
        'Saya membangun PWA React 19 + Tailwind CSS 4 dengan backend Express REST API di Netlify Functions dan Supabase PostgreSQL. Autentikasi memakai Supabase Auth, Row Level Security membatasi setiap data ke pemiliknya, dan fungsi SQL RPC membuat pemotongan poin serta penukaran reward bersifat atomik dan idempoten. Fungsi terjadwal berjalan tiap menit untuk mengirim pengingat Web Push melalui Service Worker.',
      responsiveIntro:
        'Dirancang mobile-first sebagai PWA yang bisa diinstal lalu diskalakan ke dashboard desktop penuh. Cincin progres, preset catat cepat, dan grafik analitik tetap jelas dari ponsel 390px hingga layar 1440px.',
      responsiveStats: [
        { value: '3', label: 'PERIODE LAPORAN — HARIAN / MINGGUAN / BULANAN' },
        { value: '2', label: 'MODE PENGINGAT — KUSTOM & OTOMATIS' },
        { value: '7 Hari', label: 'STREAK CHECK-IN DENGAN BONUS POIN' },
      ],
      appUrl: 'hyrdretiontreker.netlify.app',
      process: [
        { step: 'FASE 01', title: 'Discovery', detail: 'Memetakan kebiasaan minum harian, kebutuhan penetapan target, dan pola pengingat yang benar-benar direspons pengguna.' },
        { step: 'FASE 02', title: 'Arsitektur', detail: 'Merancang REST API Express di atas Supabase PostgreSQL dengan kebijakan RLS dan fungsi SQL RPC untuk transaksi reward atomik.' },
        { step: 'FASE 03', title: 'Antarmuka', detail: 'Membangun dashboard React + Tailwind responsif dengan cincin progres SVG, preset tambah cepat, dan analitik harian/mingguan/bulanan.' },
        { step: 'FASE 04', title: 'Peluncuran', detail: 'Mengonfigurasi Service Worker dengan VAPID Web Push plus fungsi terjadwal per menit, lalu men-deploy seluruh stack ke Netlify.' },
      ],
      features: [
        'Pencatatan air sekali ketuk (preset 250ml–1L dan jumlah kustom) dengan progres langsung ke target harian',
        'Analitik hidrasi harian, mingguan, dan bulanan dengan streak dan insight kontekstual',
        'Pengingat kustom dan otomatis yang dikirim sebagai notifikasi Web Push browser terjadwal',
        'Reward check-in harian, bonus streak 7 hari, dan toko voucher penukaran poin',
        'Akun multi-pengguna aman dengan Supabase Auth, PostgreSQL Row Level Security, dan transaksi reward idempoten',
      ],
      impacts: [
        { value: '10', label: 'Poin didapat per check-in harian' },
        { value: '40', label: 'Poin bonus setiap streak 7 hari' },
        { value: '2', label: 'Mode pengingat: jadwal kustom & interval otomatis' },
      ],
      quote:
        'Mengubah hidrasi dari kewajiban yang terlupa menjadi kebiasaan harian — catat segelas dalam satu ketukan, lihat cincin progres terisi, dan dapatkan pengingat lembut di saat yang tepat.',
      quoteAuthor: 'PENGALAMAN PENGGUNA — HYDRATION TRACKER',
    },
    {
      title: 'NOBUND Outerwear',
      category: 'Storefront Fashion & Order API',
      year: '2026',
      role: 'Front-End & Backend Developer',
      duration: 'Desember 2026',
      client: 'Label Streetwear NOBUND',
      galleryCaptions: [
        'Galeri produk melingkar 3D yang bisa diputar dengan drag, kartu fokus saat diklik, dan dukungan pointer untuk layar sentuh.',
        'Panel detail produk dengan pilihan warna, total Rupiah langsung, kontrol jumlah, dan form pelanggan tervalidasi.',
      ],
      fig1Caption: 'GAMBAR 01 — HERO EDITORIAL & KAMPANYE MUSIM DINGIN',
      fig2Caption: 'GAMBAR 02 — SHOWCASE PRODUK, DIBANGUN SEBAGAI PERNYATAAN FULL-SCREEN',
      description:
        'Storefront streetwear editorial yang memadukan kampanye musim dingin yang berani dengan galeri produk 3D interaktif dan alur pesanan nyata yang didukung Supabase.',
      overview:
        'NOBUND membutuhkan halaman peluncuran yang terasa seperti majalah fashion, bukan katalog biasa. Saya membangun pengalaman React satu halaman dengan tipografi besar, citra monokrom, animasi reveal saat scroll, dan galeri produk melingkar yang bisa di-drag. Setiap kartu produk membuka modal pemesanan yang menyimpan order nyata ke PostgreSQL melalui API Express.',
      challenge:
        'Koleksi musim dingin harus terasa, bukan sekadar ditampilkan. Grid statis membuat siluet oversized terasa datar, dan alur pemesanan masih mengandalkan pesan manual tanpa catatan terstruktur untuk pelanggan, varian, jumlah, atau total.',
      solution:
        'Saya menyusun halaman dari empat seksi editorial dengan animasi reveal berbasis IntersectionObserver dan galeri silinder 3D CSS yang dikendalikan drag pointer serta klik-fokus. Di backend, controller Express modular memvalidasi setiap payload order sebelum disimpan ke Supabase, dan pesan error API ditampilkan jelas langsung di dalam modal.',
      responsiveIntro:
        'Dibangun mobile-first dengan gestur drag ramah sentuh, lalu diskalakan menjadi kampanye desktop full-bleed. Tipografi, kartu produk, dan form pemesanan menjaga ritme editorial yang sama dari ponsel 390px hingga layar 1440px.',
      responsiveStats: [
        { value: '4', label: 'PRODUK MUSIM DINGIN DI GALERI ROTASI' },
        { value: '8', label: 'POSISI KARTU 3D MENGELILINGI SILINDER' },
        { value: 'IDR', label: 'FORMAT HARGA LANGSUNG DENGAN LOCALE ID' },
      ],
      appUrl: 'nobund-outerwear-collection.vercel.app',
      process: [
        { step: 'FASE 01', title: 'Discovery', detail: 'Mempelajari referensi editorial fashion dan memetakan data produk, warna varian, serta detail pelanggan yang dibutuhkan untuk mengubah sesi lihat-lihat menjadi pesanan.' },
        { step: 'FASE 02', title: 'Arsitektur', detail: 'Memisahkan build menjadi frontend Vite React dan API Express modular dengan route/controller terpisah untuk produk, order, cart, wishlist, contact, dan auth.' },
        { step: 'FASE 03', title: 'Antarmuka', detail: 'Menata kampanye dengan Tailwind CSS 4 memakai Anton dan Montserrat, menambah animasi reveal IntersectionObserver, dan membangun silinder produk 3D CSS yang dikendalikan drag.' },
        { step: 'FASE 04', title: 'Peluncuran', detail: 'Menghubungkan order ke Supabase PostgreSQL, menambah validasi dan status error yang jelas, lalu men-deploy frontend dan API sebagai layanan Vercel terpisah di balik satu rewrite /api.' },
      ],
      features: [
        'Landing page editorial full-screen dengan seksi hero, showcase produk, galeri 3D, dan manifesto brand',
        'Galeri produk melingkar yang bisa diputar dengan drag, kartu fokus saat diklik, dan gestur pointer responsif',
        'Modal detail produk dengan varian warna, kontrol jumlah, dan total harga IDR secara langsung',
        'Form pemesanan pelanggan dengan validasi field wajib serta status mengirim, sukses, dan error',
        'REST API Express dengan route dan controller modular untuk produk, order, cart, wishlist, contact, dan auth',
        'Penyimpanan order persisten di Supabase PostgreSQL dengan validasi payload sisi server',
        'Satu deployment Vercel yang merutekan SPA dan API Express melalui rewrite /api bersama',
      ],
      impacts: [
        { value: '4', label: 'Produk musim dingin ditampilkan dalam satu galeri interaktif' },
        { value: '100%', label: 'Order tersimpan ke PostgreSQL dengan payload tervalidasi' },
        { value: '1', label: 'Deployment gabungan frontend dan API via layanan Vercel' },
      ],
      quote:
        'Sebuah peluncuran fashion yang terasa seperti spread editorial, namun setiap kartu produk bisa berubah menjadi pesanan nyata yang tercatat dalam beberapa ketukan.',
      quoteAuthor: 'PENGALAMAN PRODUK — NOBUND OUTERWEAR',
    },
  ],
};

export const getProjects = (lang = 'en') => {
  const locale = localized[lang] || localized.en;
  return common.map((base, index) => {
    const text = locale[index] || {};
    const gallery = base.gallery?.map((item, i) => ({
      ...item,
      caption: text.galleryCaptions?.[i] || item.caption || '',
    }));
    return { ...base, ...text, ...(gallery ? { gallery } : {}) };
  });
};

export const projectsData = getProjects('en');

export default projectsData;
