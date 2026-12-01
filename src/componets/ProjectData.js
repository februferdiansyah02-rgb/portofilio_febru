const projects = [
  {
    id: 1,
    title: 'Sahabat Sehat',
    category: {
      en: 'Healthcare Web App',
      id: 'Aplikasi Web Kesehatan',
    },
    year: '2026',
    role: {
      en: 'Full-Stack Developer',
      id: 'Pengembang Full-Stack',
    },
    duration: {
      en: '2 months',
      id: '2 bulan',
    },
    client: {
      en: 'Healthcare Concept',
      id: 'Konsep Kesehatan',
    },
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: {
      en: 'FIG 01 — HEALTHCARE CONSULTATION INTERFACE',
      id: 'GAMBAR 01 — ANTARMUKA KONSULTASI KESEHATAN',
    },
    fig2Caption: {
      en: 'FIG 02 — PATIENT DASHBOARD & APPOINTMENT FLOW',
      id: 'GAMBAR 02 — DASBOR PASIEN & ALUR JANJI TEMU',
    },
    description: {
      en: 'A healthcare and medical consultation web app with a modern, responsive interface.',
      id: 'Aplikasi web layanan kesehatan dan konsultasi medis dengan antarmuka modern yang responsif.',
    },
    overview: {
      en: 'Patients often struggle to find available doctor schedules and make reservations without long queues. Sahabat Sehat brings doctor search, schedule booking, and consultation summaries together in one clean workspace.',
      id: 'Pasien sering kesulitan mencari jadwal dokter yang tersedia dan melakukan reservasi tanpa antre panjang. Sahabat Sehat menyatukan pencarian dokter, booking jadwal, dan ringkasan konsultasi dalam satu workspace yang bersih.',
    },
    challenge: {
      en: 'Doctor schedule data changes dynamically and patients need a fast registration flow without confusing multi-step forms on mobile devices.',
      id: 'Data jadwal dokter berubah dinamis dan pasien membutuhkan alur pendaftaran yang cepat tanpa formulir berlapis yang membingungkan di perangkat mobile.',
    },
    solution: {
      en: 'Designed a modular interface based on React and Tailwind CSS with real-time schedule validation from a Node.js REST API so booking completes in three steps.',
      id: 'Merancang antarmuka modular berbasis React dan Tailwind CSS dengan validasi jadwal real-time dari REST API Node.js sehingga proses booking selesai dalam tiga langkah.',
    },
    process: [
      {
        step: '01',
        title: { en: 'Discovery', id: 'Penemuan' },
        detail: {
          en: 'Mapped the patient registration flow, department search, and friction points during mobile reservations.',
          id: 'Memetakan alur pendaftaran pasien, pencarian poli, dan titik hambatan saat reservasi mobile.',
        },
      },
      {
        step: '02',
        title: { en: 'Architecture', id: 'Arsitektur' },
        detail: {
          en: 'Structured a Node.js REST API for managing doctor schedule slots and consultation records.',
          id: 'Menyusun struktur REST API Node.js untuk manajemen slot jadwal dokter dan data rekam konsultasi.',
        },
      },
      {
        step: '03',
        title: { en: 'Interface', id: 'Antarmuka' },
        detail: {
          en: 'Built responsive UI components with Tailwind CSS focused on readability and quick access.',
          id: 'Membangun komponen UI responsif dengan Tailwind CSS yang fokus pada keterbacaan dan akses cepat.',
        },
      },
      {
        step: '04',
        title: { en: 'Launch', id: 'Peluncuran' },
        detail: {
          en: 'Cross-screen performance testing and optimization of the main page load time.',
          id: 'Pengujian performa lintas layar dan optimasi waktu muat halaman utama.',
        },
      },
    ],
    features: [
      {
        en: 'Search doctors by specialization and day availability instantly',
        id: 'Pencarian dokter berdasarkan spesialisasi dan ketersediaan hari secara instan',
      },
      {
        en: 'Online consultation schedule booking with real-time confirmation status',
        id: 'Sistem booking jadwal konsultasi online dengan status konfirmasi real-time',
      },
      {
        en: 'Responsive interface optimized for both desktop and smartphone screens',
        id: 'Antarmuka responsif yang optimal untuk desktop maupun layar smartphone',
      },
      {
        en: 'Structured consultation history and medical records for every patient',
        id: 'Riwayat konsultasi dan catatan medis terstruktur untuk setiap pasien',
      },
    ],
    impacts: [
      {
        value: '0.9s',
        label: { en: 'Main page load time', id: 'Waktu muat halaman utama' },
      },
      {
        value: '-55%',
        label: { en: 'Fewer registration steps', id: 'Langkah pendaftaran lebih ringkas' },
      },
      {
        value: '100%',
        label: { en: 'Mobile responsiveness score', id: 'Skor responsivitas mobile' },
      },
    ],
    quote: {
      en: 'The clean interface makes finding a doctor and arranging consultation schedules feel much faster and less confusing.',
      id: 'Antarmuka yang bersih membuat proses mencari dokter dan mengatur jadwal konsultasi terasa jauh lebih cepat dan tidak membingungkan.',
    },
    quoteAuthor: {
      en: 'PRODUCT REVIEW — SAHABAT SEHAT',
      id: 'TINJAUAN PRODUK — SAHABAT SEHAT',
    },
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'REST API'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 2,
    title: 'KOPI.ONE Inventory',
    category: {
      en: 'Full-Stack Web App',
      id: 'Aplikasi Web Full-Stack',
    },
    year: '2026',
    role: {
      en: 'Lead Full-Stack Developer',
      id: 'Lead Pengembang Full-Stack',
    },
    duration: {
      en: '3 months',
      id: '3 bulan',
    },
    client: {
      en: 'KOPI.ONE Roastery & Cafe',
      id: 'KOPI.ONE Roastery & Cafe',
    },
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: {
      en: 'FIG 01 — WAREHOUSE & CAFE STOCK OVERVIEW',
      id: 'GAMBAR 01 — RINGKASAN STOK GUDANG & KAFE',
    },
    fig2Caption: {
      en: 'FIG 02 — REAL-TIME STOCK MOVEMENT REPORTING',
      id: 'GAMBAR 02 — LAPORAN PERGERAKAN STOK REAL-TIME',
    },
    description: {
      en: 'A cafe and coffee warehouse inventory management system with real-time in/out stock tracking and supplier management.',
      id: 'Sistem manajemen inventaris kafe dan gudang kopi dengan pelacakan stok masuk/keluar real-time dan manajemen supplier.',
    },
    overview: {
      en: 'Cafe and coffee warehouse operations require precise recording of incoming and outgoing stock to avoid raw material discrepancies. KOPI.ONE replaces manual records with a centralized inventory system.',
      id: 'Operasional kafe dan gudang kopi membutuhkan pencatatan stok masuk dan keluar yang presisi agar tidak terjadi selisih bahan baku. KOPI.ONE menggantikan pencatatan manual menjadi sistem inventaris terpusat.',
    },
    challenge: {
      en: 'Incoming goods from suppliers and daily bar usage were often out of sync, causing delays in restocking key coffee beans.',
      id: 'Pencatatan barang masuk dari supplier dan pemakaian harian di bar sering tidak sinkron, menyebabkan keterlambatan restock biji kopi utama.',
    },
    solution: {
      en: 'Built a Laravel and MySQL-based system with automatic stock calculation on every incoming and outgoing transaction plus an integrated reporting module.',
      id: 'Membangun sistem berbasis Laravel dan MySQL dengan kalkulasi stok otomatis pada setiap transaksi barang masuk maupun keluar serta modul laporan terpadu.',
    },
    process: [
      {
        step: '01',
        title: { en: 'Discovery', id: 'Penemuan' },
        detail: {
          en: 'Analyzed the in/out flow of coffee warehouse raw materials and daily cafe reporting needs.',
          id: 'Menganalisis alur keluar-masuk bahan baku gudang kopi dan kebutuhan pelaporan harian kafe.',
        },
      },
      {
        step: '02',
        title: { en: 'Architecture', id: 'Arsitektur' },
        detail: {
          en: 'Designed the MySQL relational schema for products, suppliers, incoming goods, and outgoing goods.',
          id: 'Merancang skema relasi database MySQL untuk produk, supplier, barang masuk, dan barang keluar.',
        },
      },
      {
        step: '03',
        title: { en: 'Interface', id: 'Antarmuka' },
        detail: {
          en: 'Developed an admin dashboard with Tailwind CSS to visually monitor low stock.',
          id: 'Mengembangkan dashboard admin dengan Tailwind CSS untuk pemantauan stok menipis secara visual.',
        },
      },
      {
        step: '04',
        title: { en: 'Launch', id: 'Peluncuran' },
        detail: {
          en: 'Deployed the app to a production server and tested inventory transaction validation.',
          id: 'Deploy aplikasi ke server produksi dan pengujian validasi transaksi inventaris.',
        },
      },
    ],
    features: [
      {
        en: 'Incoming and outgoing goods transaction records with automatic stock updates',
        id: 'Pencatatan transaksi barang masuk dan barang keluar dengan pembaruan stok otomatis',
      },
      {
        en: 'Supplier data management and coffee raw material supply history',
        id: 'Manajemen data supplier dan riwayat pasokan bahan baku kopi',
      },
      {
        en: 'Early warning indicators for items below the minimum stock threshold',
        id: 'Indikator peringatan dini untuk item dengan batas stok minimum',
      },
      {
        en: 'Stock mutation recap and reporting module for periodic audits',
        id: 'Modul rekapitulasi dan laporan mutasi stok untuk audit berkala',
      },
    ],
    impacts: [
      {
        value: '0%',
        label: { en: 'Daily stock record discrepancies', id: 'Selisih pencatatan stok harian' },
      },
      {
        value: '-65%',
        label: { en: 'Monthly report recap time', id: 'Waktu rekap laporan bulanan' },
      },
      {
        value: '24/7',
        label: {
          en: 'Real-time warehouse monitoring access',
          id: 'Akses pemantauan gudang real-time',
        },
      },
    ],
    quote: {
      en: 'Every movement of coffee beans from supplier to daily use is now neatly recorded in a single dashboard.',
      id: 'Seluruh pergerakan stok biji kopi dari supplier hingga pemakaian harian kini tercatat rapi dalam satu dashboard.',
    },
    quoteAuthor: {
      en: 'OPERATIONAL INSIGHT — KOPI.ONE',
      id: 'WAWASAN OPERASIONAL — KOPI.ONE',
    },
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 3,
    title: 'MyLaundry Platform',
    category: {
      en: 'Mobile & Web Marketplace',
      id: 'Marketplace Mobile & Web',
    },
    year: '2026',
    role: {
      en: 'Full-Stack & Database Developer',
      id: 'Pengembang Full-Stack & Basis Data',
    },
    duration: {
      en: '2 months',
      id: '2 bulan',
    },
    client: {
      en: 'Academic & Marketplace Project',
      id: 'Proyek Akademik & Marketplace',
    },
    image:
      'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: {
      en: 'FIG 01 — CUSTOMER MOBILE & PARTNER DASHBOARD',
      id: 'GAMBAR 01 — MOBILE PELANGGAN & DASBOR MITRA',
    },
    fig2Caption: {
      en: 'FIG 02 — ATOMIC TRANSACTION & ORDER LIFECYCLE',
      id: 'GAMBAR 02 — TRANSAKSI ATOMIK & SIKLUS PESANAN',
    },
    description: {
      en: 'An on-demand laundry service platform with a customer app and an atomic-transaction-based partner dashboard.',
      id: 'Platform layanan laundry on-demand dengan aplikasi pelanggan dan dashboard mitra berbasis transaksi atomik.',
    },
    overview: {
      en: 'MyLaundry connects customers with the nearest laundry partners through a React Native mobile app and a partner web dashboard fully integrated with PostgreSQL.',
      id: 'MyLaundry menghubungkan pelanggan dengan mitra laundry terdekat melalui aplikasi mobile React Native dan dashboard web mitra yang terintegrasi penuh ke PostgreSQL.',
    },
    challenge: {
      en: 'Maintaining order status consistency, automatic cost calculation, and balance transactions without race conditions when orders arrive simultaneously.',
      id: 'Menjaga konsistensi status pesanan, perhitungan biaya otomatis, dan transaksi saldo agar tidak terjadi race condition saat pesanan masuk bersamaan.',
    },
    solution: {
      en: 'Implemented a 16-table database schema in Supabase/PostgreSQL complete with PL/pgSQL atomic transaction functions and automated testing with Jest.',
      id: 'Mengimplementasikan skema database 16 tabel di Supabase/PostgreSQL dilengkapi fungsi transaksi atomik PL/pgSQL serta pengujian otomatis dengan Jest.',
    },
    process: [
      {
        step: '01',
        title: { en: 'Discovery', id: 'Penemuan' },
        detail: {
          en: 'Determined the needs of both user sides: fast ordering for customers and queue management for partners.',
          id: 'Menentukan kebutuhan dua sisi pengguna: pemesanan cepat untuk pelanggan dan manajemen antrean untuk mitra.',
        },
      },
      {
        step: '02',
        title: { en: 'Architecture', id: 'Arsitektur' },
        detail: {
          en: 'Built 16 PostgreSQL tables with PL/pgSQL atomic transactions to guarantee data integrity.',
          id: 'Membangun 16 tabel PostgreSQL dengan transaksi atomik PL/pgSQL untuk menjamin integritas data.',
        },
      },
      {
        step: '03',
        title: { en: 'Interface', id: 'Antarmuka' },
        detail: {
          en: 'Developed the customer app with React Native/Expo and the partner dashboard with React/Vite.',
          id: 'Mengembangkan aplikasi pelanggan dengan React Native/Expo dan dashboard mitra berbasis React/Vite.',
        },
      },
      {
        step: '04',
        title: { en: 'Launch', id: 'Peluncuran' },
        detail: {
          en: 'Verified the entire business flow using 34 automated unit & integration tests with Jest.',
          id: 'Memverifikasi seluruh alur bisnis menggunakan 34 automated unit & integration tests dengan Jest.',
        },
      },
    ],
    features: [
      {
        en: 'React Native customer mobile app for ordering and laundry status tracking',
        id: 'Aplikasi mobile pelanggan berbasis React Native untuk pemesanan dan pelacakan status cucian',
      },
      {
        en: 'React & Vite partner web dashboard for managing queues and services',
        id: 'Dashboard web mitra berbasis React & Vite untuk mengelola antrean dan layanan',
      },
      {
        en: 'Atomic database transactions with PL/pgSQL prevent order status inconsistencies',
        id: 'Transaksi database atomik dengan PL/pgSQL mencegah inkonsistensi status pesanan',
      },
      {
        en: 'Validated with 34 automated test suites using Jest',
        id: 'Tervalidasi dengan 34 automated test suite menggunakan Jest',
      },
    ],
    impacts: [
      {
        value: '16',
        label: { en: 'Structured relational tables', id: 'Tabel relasional terstruktur' },
      },
      {
        value: '34',
        label: { en: 'Automated Jest tests passing', id: 'Automated Jest tests lulus' },
      },
      {
        value: '100%',
        label: { en: 'Atomic transaction integrity', id: 'Integritas transaksi atomik' },
      },
    ],
    quote: {
      en: 'The atomic transaction architecture ensures every status change from pickup to completion runs consistently without data conflicts.',
      id: 'Arsitektur transaksi atomik memastikan setiap perubahan status dari penjemputan hingga selesai berjalan konsisten tanpa konflik data.',
    },
    quoteAuthor: {
      en: 'SYSTEM ARCHITECTURE — MYLAUNDRY',
      id: 'ARSITEKTUR SISTEM — MYLAUNDRY',
    },
    tech: ['React Native', 'React', 'PostgreSQL', 'Supabase', 'Jest'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 4,
    title: 'Hydration Tracker PWA',
    category: {
      en: 'Progressive Web App',
      id: 'Progressive Web App',
    },
    year: '2026',
    role: {
      en: 'Full-Stack Web Developer',
      id: 'Pengembang Web Full-Stack',
    },
    duration: {
      en: '1 month',
      id: '1 bulan',
    },
    client: {
      en: 'Personal Wellness PWA',
      id: 'PWA Kesehatan Personal',
    },
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: {
      en: 'FIG 01 — DAILY HYDRATION PROGRESS TRACKER',
      id: 'GAMBAR 01 — PELACAK PROGRES HIDRASI HARIAN',
    },
    fig2Caption: {
      en: 'FIG 02 — PWA INSTALLABLE EXPERIENCE',
      id: 'GAMBAR 02 — PENGALAMAN PWA YANG DAPAT DI-INSTALL',
    },
    description: {
      en: 'A daily fluid intake tracker app with personal target calculation and automatic daily progress reset.',
      id: 'Aplikasi pelacak asupan cairan harian dengan kalkulasi target personal dan reset progres otomatis setiap hari.',
    },
    overview: {
      en: 'Many people forget to meet their daily fluid needs because they lack a practical reminder. Hydration Tracker comes as a lightweight Progressive Web App that can be installed directly from the browser.',
      id: 'Banyak orang lupa memenuhi kebutuhan cairan harian karena tidak memiliki pengingat yang praktis. Hydration Tracker hadir sebagai Progressive Web App ringan yang dapat di-install langsung dari browser.',
    },
    challenge: {
      en: 'Creating an app experience that feels native on phones without a heavy installation process while ensuring progress automatically resets each new day.',
      id: 'Membuat pengalaman aplikasi yang terasa seperti aplikasi native di ponsel tanpa perlu proses instalasi berat serta memastikan progres ter-reset otomatis setiap pergantian hari.',
    },
    solution: {
      en: 'Developed a PWA based on React.js, Tailwind CSS, and a Node.js/Express.js backend with personal hydration target calculation and an automatic daily reset cycle.',
      id: 'Mengembangkan PWA berbasis React.js, Tailwind CSS, dan backend Node.js/Express.js dengan kalkulasi target hidrasi personal dan siklus reset harian otomatis.',
    },
    process: [
      {
        step: '01',
        title: { en: 'Discovery', id: 'Penemuan' },
        detail: {
          en: 'Formulated the personal daily fluid requirement formula and one-tap recording interaction.',
          id: 'Merumuskan formula kebutuhan cairan harian personal dan interaksi pencatatan satu ketukan.',
        },
      },
      {
        step: '02',
        title: { en: 'Architecture', id: 'Arsitektur' },
        detail: {
          en: 'Prepared a Node.js & Express.js backend and Service Worker configuration for PWA capabilities.',
          id: 'Menyiapkan backend Node.js & Express.js serta konfigurasi Service Worker untuk kapabilitas PWA.',
        },
      },
      {
        step: '03',
        title: { en: 'Interface', id: 'Antarmuka' },
        detail: {
          en: 'Designed a clean visual progress indicator with Tailwind CSS for easy at-a-glance monitoring.',
          id: 'Mendesain indikator progres visual yang bersih dengan Tailwind CSS agar mudah dipantau sekilas.',
        },
      },
      {
        step: '04',
        title: { en: 'Launch', id: 'Peluncuran' },
        detail: {
          en: 'Deployed to Netlify with support for direct installation on mobile and desktop devices.',
          id: 'Deployment ke Netlify dengan dukungan instalasi langsung di perangkat mobile dan desktop.',
        },
      },
    ],
    features: [
      {
        en: 'Daily water intake target calculation based on the user personal profile',
        id: 'Kalkulasi target asupan air harian berdasarkan profil personal pengguna',
      },
      {
        en: 'Fast water consumption logging with real-time progress percentage visualization',
        id: 'Pencatatan konsumsi air cepat dengan visualisasi persentase progres real-time',
      },
      {
        en: 'Automatic progress reset mechanism on each new day',
        id: 'Mekanisme reset progres otomatis setiap pergantian hari',
      },
      {
        en: 'Progressive Web App (PWA) support so it can be installed on a phone home screen',
        id: 'Dukungan Progressive Web App (PWA) sehingga dapat di-install di layar utama ponsel',
      },
    ],
    impacts: [
      {
        value: '<1s',
        label: { en: 'Instant access via PWA', id: 'Akses instan via PWA' },
      },
      {
        value: '1-Tap',
        label: { en: 'Water intake logging', id: 'Pencatatan asupan air' },
      },
      {
        value: 'Auto',
        label: { en: 'Daily progress reset cycle', id: 'Siklus reset progres harian' },
      },
    ],
    quote: {
      en: 'Lightweight, opens instantly like a native app, and makes tracking daily drinking targets easy without complicated steps.',
      id: 'Ringan, langsung terbuka seperti aplikasi native, dan memudahkan pemantauan target minum harian tanpa langkah rumit.',
    },
    quoteAuthor: {
      en: 'USER EXPERIENCE — HYDRATION TRACKER',
      id: 'PENGALAMAN PENGGUNA — HYDRATION TRACKER',
    },
    tech: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
];

const resolveValue = (value, lang) => {
  if (Array.isArray(value)) {
    return value.map((item) => resolveValue(item, lang));
  }

  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 2 && keys.includes('en') && keys.includes('id')) {
      return value[lang] ?? value.en;
    }

    return keys.reduce((acc, key) => {
      acc[key] = resolveValue(value[key], lang);
      return acc;
    }, {});
  }

  return value;
};

export const getProjects = (lang = 'en') =>
  projects.map((project) => resolveValue(project, lang));

export default projects;
