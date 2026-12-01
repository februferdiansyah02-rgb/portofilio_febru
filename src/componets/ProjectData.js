export const projectsData = [
  {
    id: 1,
    title: 'Sahabat Sehat',
    category: 'Healthcare Web App',
    year: '2026',
    role: 'Full-Stack Developer',
    duration: '2 months',
    client: 'Healthcare Concept',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: 'FIG 01 — HEALTHCARE CONSULTATION INTERFACE',
    fig2Caption: 'FIG 02 — PATIENT DASHBOARD & APPOINTMENT FLOW',
    description:
      'Aplikasi web layanan kesehatan dan konsultasi medis dengan antarmuka modern yang responsif.',
    overview:
      'Pasien sering kesulitan mencari jadwal dokter yang tersedia dan melakukan reservasi tanpa antre panjang. Sahabat Sehat menyatukan pencarian dokter, booking jadwal, dan ringkasan konsultasi dalam satu workspace yang bersih.',
    challenge:
      'Data jadwal dokter berubah dinamis dan pasien membutuhkan alur pendaftaran yang cepat tanpa formulir berlapis yang membingungkan di perangkat mobile.',
    solution:
      'Merancang antarmuka modular berbasis React dan Tailwind CSS dengan validasi jadwal real-time dari REST API Node.js sehingga proses booking selesai dalam tiga langkah.',
    process: [
      {
        step: '01',
        title: 'Discovery',
        detail:
          'Memetakan alur pendaftaran pasien, pencarian poli, dan titik hambatan saat reservasi mobile.',
      },
      {
        step: '02',
        title: 'Architecture',
        detail:
          'Menyusun struktur REST API Node.js untuk manajemen slot jadwal dokter dan data rekam konsultasi.',
      },
      {
        step: '03',
        title: 'Interface',
        detail:
          'Membangun komponen UI responsif dengan Tailwind CSS yang fokus pada keterbacaan dan akses cepat.',
      },
      {
        step: '04',
        title: 'Launch',
        detail:
          'Pengujian performa lintas layar dan optimasi waktu muat halaman utama.',
      },
    ],
    features: [
      'Pencarian dokter berdasarkan spesialisasi dan ketersediaan hari secara instan',
      'Sistem booking jadwal konsultasi online dengan status konfirmasi real-time',
      'Antarmuka responsif yang optimal untuk desktop maupun layar smartphone',
      'Riwayat konsultasi dan catatan medis terstruktur untuk setiap pasien',
    ],
    impacts: [
      { value: '0.9s', label: 'Waktu muat halaman utama' },
      { value: '-55%', label: 'Langkah pendaftaran lebih ringkas' },
      { value: '100%', label: 'Skor responsivitas mobile' },
    ],
    quote:
      'Antarmuka yang bersih membuat proses mencari dokter dan mengatur jadwal konsultasi terasa jauh lebih cepat dan tidak membingungkan.',
    quoteAuthor: 'PRODUCT REVIEW — SAHABAT SEHAT',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'REST API'],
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
    fig1Caption: 'FIG 01 — WAREHOUSE & CAFE STOCK OVERVIEW',
    fig2Caption: 'FIG 02 — REAL-TIME STOCK MOVEMENT REPORTING',
    description:
      'Sistem manajemen inventaris kafe dan gudang kopi dengan pelacakan stok masuk/keluar real-time dan manajemen supplier.',
    overview:
      'Operasional kafe dan gudang kopi membutuhkan pencatatan stok masuk dan keluar yang presisi agar tidak terjadi selisih bahan baku. KOPI.ONE menggantikan pencatatan manual menjadi sistem inventaris terpusat.',
    challenge:
      'Pencatatan barang masuk dari supplier dan pemakaian harian di bar sering tidak sinkron, menyebabkan keterlambatan restock biji kopi utama.',
    solution:
      'Membangun sistem berbasis Laravel dan MySQL dengan kalkulasi stok otomatis pada setiap transaksi barang masuk maupun keluar serta modul laporan terpadu.',
    process: [
      {
        step: '01',
        title: 'Discovery',
        detail:
          'Menganalisis alur keluar-masuk bahan baku gudang kopi dan kebutuhan pelaporan harian kafe.',
      },
      {
        step: '02',
        title: 'Architecture',
        detail:
          'Merancang skema relasi database MySQL untuk produk, supplier, barang masuk, dan barang keluar.',
      },
      {
        step: '03',
        title: 'Interface',
        detail:
          'Mengembangkan dashboard admin dengan Tailwind CSS untuk pemantauan stok menipis secara visual.',
      },
      {
        step: '04',
        title: 'Launch',
        detail:
          'Deploy aplikasi ke server produksi dan pengujian validasi transaksi inventaris.',
      },
    ],
    features: [
      'Pencatatan transaksi barang masuk dan barang keluar dengan pembaruan stok otomatis',
      'Manajemen data supplier dan riwayat pasokan bahan baku kopi',
      'Indikator peringatan dini untuk item dengan batas stok minimum',
      'Modul rekapitulasi dan laporan mutasi stok untuk audit berkala',
    ],
    impacts: [
      { value: '0%', label: 'Selisih pencatatan stok harian' },
      { value: '-65%', label: 'Waktu rekap laporan bulanan' },
      { value: '24/7', label: 'Akses pemantauan gudang real-time' },
    ],
    quote:
      'Seluruh pergerakan stok biji kopi dari supplier hingga pemakaian harian kini tercatat rapi dalam satu dashboard.',
    quoteAuthor: 'OPERATIONAL INSIGHT — KOPI.ONE',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
  {
    id: 3,
    title: 'MyLaundry Platform',
    category: 'Mobile & Web Marketplace',
    year: '2026',
    role: 'Full-Stack & Database Developer',
    duration: '2 months',
    client: 'Academic & Marketplace Project',
    image:
      'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: 'FIG 01 — CUSTOMER MOBILE & PARTNER DASHBOARD',
    fig2Caption: 'FIG 02 — ATOMIC TRANSACTION & ORDER LIFECYCLE',
    description:
      'Platform layanan laundry on-demand dengan aplikasi pelanggan dan dashboard mitra berbasis transaksi atomik.',
    overview:
      'MyLaundry menghubungkan pelanggan dengan mitra laundry terdekat melalui aplikasi mobile React Native dan dashboard web mitra yang terintegrasi penuh ke PostgreSQL.',
    challenge:
      'Menjaga konsistensi status pesanan, perhitungan biaya otomatis, dan transaksi saldo agar tidak terjadi race condition saat pesanan masuk bersamaan.',
    solution:
      'Mengimplementasikan skema database 16 tabel di Supabase/PostgreSQL dilengkapi fungsi transaksi atomik PL/pgSQL serta pengujian otomatis dengan Jest.',
    process: [
      {
        step: '01',
        title: 'Discovery',
        detail:
          'Menentukan kebutuhan dua sisi pengguna: pemesanan cepat untuk pelanggan dan manajemen antrean untuk mitra.',
      },
      {
        step: '02',
        title: 'Architecture',
        detail:
          'Membangun 16 tabel PostgreSQL dengan transaksi atomik PL/pgSQL untuk menjamin integritas data.',
      },
      {
        step: '03',
        title: 'Interface',
        detail:
          'Mengembangkan aplikasi pelanggan dengan React Native/Expo dan dashboard mitra berbasis React/Vite.',
      },
      {
        step: '04',
        title: 'Launch',
        detail:
          'Memverifikasi seluruh alur bisnis menggunakan 34 automated unit & integration tests dengan Jest.',
      },
    ],
    features: [
      'Aplikasi mobile pelanggan berbasis React Native untuk pemesanan dan pelacakan status cucian',
      'Dashboard web mitra berbasis React & Vite untuk mengelola antrean dan layanan',
      'Transaksi database atomik dengan PL/pgSQL mencegah inkonsistensi status pesanan',
      'Tervalidasi dengan 34 automated test suite menggunakan Jest',
    ],
    impacts: [
      { value: '16', label: 'Tabel relasional terstruktur' },
      { value: '34', label: 'Automated Jest tests lulus' },
      { value: '100%', label: 'Integritas transaksi atomik' },
    ],
    quote:
      'Arsitektur transaksi atomik memastikan setiap perubahan status dari penjemputan hingga selesai berjalan konsisten tanpa konflik data.',
    quoteAuthor: 'SYSTEM ARCHITECTURE — MYLAUNDRY',
    tech: ['React Native', 'React', 'PostgreSQL', 'Supabase', 'Jest'],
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
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    fig1Caption: 'FIG 01 — DAILY HYDRATION PROGRESS TRACKER',
    fig2Caption: 'FIG 02 — PWA INSTALLABLE EXPERIENCE',
    description:
      'Aplikasi pelacak asupan cairan harian dengan kalkulasi target personal dan reset progres otomatis setiap hari.',
    overview:
      'Banyak orang lupa memenuhi kebutuhan cairan harian karena tidak memiliki pengingat yang praktis. Hydration Tracker hadir sebagai Progressive Web App ringan yang dapat di-install langsung dari browser.',
    challenge:
      'Membuat pengalaman aplikasi yang terasa seperti aplikasi native di ponsel tanpa perlu proses instalasi berat serta memastikan progres ter-reset otomatis setiap pergantian hari.',
    solution:
      'Mengembangkan PWA berbasis React.js, Tailwind CSS, dan backend Node.js/Express.js dengan kalkulasi target hidrasi personal dan siklus reset harian otomatis.',
    process: [
      {
        step: '01',
        title: 'Discovery',
        detail:
          'Merumuskan formula kebutuhan cairan harian personal dan interaksi pencatatan satu ketukan.',
      },
      {
        step: '02',
        title: 'Architecture',
        detail:
          'Menyiapkan backend Node.js & Express.js serta konfigurasi Service Worker untuk kapabilitas PWA.',
      },
      {
        step: '03',
        title: 'Interface',
        detail:
          'Mendesain indikator progres visual yang bersih dengan Tailwind CSS agar mudah dipantau sekilas.',
      },
      {
        step: '04',
        title: 'Launch',
        detail:
          'Deployment ke Netlify dengan dukungan instalasi langsung di perangkat mobile dan desktop.',
      },
    ],
    features: [
      'Kalkulasi target asupan air harian berdasarkan profil personal pengguna',
      'Pencatatan konsumsi air cepat dengan visualisasi persentase progres real-time',
      'Mekanisme reset progres otomatis setiap pergantian hari',
      'Dukungan Progressive Web App (PWA) sehingga dapat di-install di layar utama ponsel',
    ],
    impacts: [
      { value: '<1s', label: 'Akses instan via PWA' },
      { value: '1-Tap', label: 'Pencatatan asupan air' },
      { value: 'Auto', label: 'Siklus reset progres harian' },
    ],
    quote:
      'Ringan, langsung terbuka seperti aplikasi native, dan memudahkan pemantauan target minum harian tanpa langkah rumit.',
    quoteAuthor: 'USER EXPERIENCE — HYDRATION TRACKER',
    tech: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    link: 'https://github.com/februferdiansyah02-rgb',
  },
];