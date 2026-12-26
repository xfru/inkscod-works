export type CategoryKey = 'healthcare' | 'education' | 'infrastructure' | 'realtime';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectFeature {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectGalleryItem {
  src: string;
  caption: LocalizedText;
}

export interface Project {
  slug: string;
  featured?: boolean;
  isFree?: boolean;
  year: string;
  category: CategoryKey;
  sector: LocalizedText;
  platform: string;
  client: string;
  title: string;
  tagline: LocalizedText;
  summary: LocalizedText;
  impactHighlight: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  architectureNote: LocalizedText;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  mockupType: 'inkslab' | 'kg2school' | 'tiara-food' | 'tiara-web' | 'kg2-esports' | 'inksight' | 'wedding' | 'inkquiz';
  accent: string;
  logoImage: string;
  coverImage?: string;
  coverImageDark?: string;
  mobileImage?: string;
  mobileImageDark?: string;
  gallery?: ProjectGalleryItem[];
  features: ProjectFeature[];
  metrics: ProjectMetric[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'inkslab',
    featured: true,
    isFree: true,
    year: '2026',
    category: 'infrastructure',
    sector: { id: 'Infrastruktur IT & Pendidikan', en: 'IT Infrastructure & Education' },
    platform: 'Windows 10/11 x64 Native Desktop',
    client: 'Inkscod Tech · Laboratorium Komputer Sekolah',
    title: 'InksLab v2.0 PRO',
    tagline: {
      id: 'Sistem Manajemen, Monitoring Layar HD, & Kendali Laboratorium Komputer Terpusat',
      en: 'Centralized Computer Lab Management, HD Screen Monitoring & Instant Control System',
    },
    summary: {
      id: 'Aplikasi desktop native berbasis Rust + Win32 untuk memantau layar seluruh PC laboratorium secara real-time, mengunci/mengendalikan perangkat massal, dan berjalan 100% di jaringan LAN lokal tanpa ketergantungan internet.',
      en: 'A native Rust + Win32 desktop suite for real-time HD screen monitoring, bulk workstation control, and instant lab orchestration running 100% over local LAN with zero cloud dependency.',
    },
    impactHighlight: {
      id: 'Zero dependency, keamanan autentikasi HMAC-SHA256, dan respons kendali instan untuk puluhan PC dalam satu jaringan LAN.',
      en: 'Zero external runtime dependencies, HMAC-SHA256 authentication, and instant LAN-wide control across dozens of lab PCs.',
    },
    challenge: {
      id: 'Pengelolaan laboratorium komputer sekolah dengan puluhan PC sering terhambat karena pengawas kesulitan memantau aktivitas siswa, menyebarkan materi, atau mematikan/mengunci PC secara serentak — sementara solusi komersial impor berat dan mahal.',
      en: 'Managing school computer labs with dozens of workstations often slows down instruction when supervisors cannot monitor screens, lock devices, or manage power states simultaneously — while imported tools are heavy and costly.',
    },
    solution: {
      id: 'Inkscod merancang arsitektur Agent–Console native menggunakan Rust dan Win32 API murni. Hasilnya berupa executable tunggal yang sangat ringan, otomatis menemukan client di LAN, menyajikan monitoring layar HD latensi rendah, dan terproteksi autentikasi kriptografi HMAC-SHA256.',
      en: 'Inkscod engineered a pure native Agent–Console architecture in Rust and Win32 API. It compiles into lightweight standalone executables with instant LAN discovery, low-latency HD screen monitoring, and HMAC-SHA256 cryptographic authentication.',
    },
    architectureNote: {
      id: 'Dibangun 100% menggunakan Native Rust + Win32 API tanpa runtime tambahan (.NET/Java/Electron), meminimalkan konsumsi RAM/CPU pada PC laboratorium dengan spesifikasi beragam.',
      en: 'Built 100% with Native Rust + Win32 API with zero external runtime overhead (.NET/Java/Electron), keeping RAM and CPU footprints minimal even on modest lab hardware.',
    },
    techStack: ['Rust', 'Win32 API', 'LAN Protocol', 'HMAC-SHA256', 'Windows x64'],
    githubUrl: 'https://github.com/xfru/Inkslab',
    mockupType: 'inkslab',
    accent: 'emerald',
    logoImage: '/images/projects/inkslab-logo.png',
    features: [
      {
        title: { id: 'Monitoring Layar HD Multi-PC', en: 'Multi-PC HD Screen Monitoring' },
        description: {
          id: 'Pantau seluruh layar komputer siswa dalam satu tampilan grid real-time yang responsif.',
          en: 'Monitor every student workstation screen inside a unified, low-latency real-time grid.',
        },
      },
      {
        title: { id: 'Kendali Massal & Instan', en: 'Instant Bulk Control' },
        description: {
          id: 'Kunci layar, broadcast instruksi, restart, atau shutdown massal dari satu meja pengawas.',
          en: 'Lock screens, broadcast instructions, restart, or shut down workstations from a single console.',
        },
      },
      {
        title: { id: '100% LAN Lokal & Zero Dependency', en: '100% Local LAN & Zero Dependency' },
        description: {
          id: 'Bekerja penuh tanpa koneksi internet dan tanpa instalasi runtime berat pada komputer client.',
          en: 'Operates completely offline over local LAN without heavy third-party runtime installations.',
        },
      },
      {
        title: { id: 'Keamanan HMAC-SHA256', en: 'HMAC-SHA256 Security' },
        description: {
          id: 'Setiap perintah kendali ditandatangani secara kriptografis untuk mencegah akses tidak sah di jaringan lokal.',
          en: 'Every control command is cryptographically signed to prevent unauthorized access on the local network.',
        },
      },
    ],
    metrics: [
      { value: '100% LAN', label: { id: 'Operasional penuh tanpa internet', en: 'Full operation without internet' } },
      { value: 'Zero Deps', label: { id: 'Binary native ringan Windows x64', en: 'Lightweight native Windows x64 binary' } },
      { value: 'HMAC-256', label: { id: 'Autentikasi perintah terenkripsi', en: 'Cryptographically signed commands' } },
    ],
  },
  {
    slug: 'tiara-healthy-food',
    year: '2026',
    category: 'healthcare',
    sector: { id: 'Kesehatan & Instalasi Gizi RS', en: 'Healthcare & Hospital Nutrition' },
    platform: 'Web Application (Mobile-First)',
    client: 'RS Tiara Bekasi — Instalasi Gizi',
    title: 'Healthy Food RS Tiara Bekasi',
    tagline: {
      id: 'Sistem Pemesanan Makanan Sehat & Nutrisi Pasien Rawat Inap Berbasis Web',
      en: 'Online Patient Nutrition & Healthy Meal Ordering System for Hospital Inpatients',
    },
    summary: {
      id: 'Platform pemesanan makanan higienis dari Instalasi Gizi RS Tiara Bekasi dengan katalog nutrisi pasien, keranjang pesanan instan, pelacakan status pesanan real-time, serta pengantaran langsung ke ruang rawat inap.',
      en: 'A dedicated ordering web app for RS Tiara Bekasi Nutrition Department featuring patient-safe meal catalogs, instant cart checkout, real-time order tracking, and direct inpatient room delivery.',
    },
    impactHighlight: {
      id: 'Memangkas antrean pemesanan manual dan memudahkan keluarga pasien melacak status pengantaran makanan ke ruang rawat inap.',
      en: 'Eliminates manual ordering bottlenecks and lets patients and families track meal delivery status directly to inpatient rooms.',
    },
    challenge: {
      id: 'Keluarga pasien dan staf rumah sakit membutuhkan cara yang cepat, higienis, dan jelas untuk memesan menu makanan sehat resmi dari Instalasi Gizi tanpa harus bolak-balik meninggalkan ruang perawatan.',
      en: 'Inpatient families and hospital staff needed a fast, hygienic way to order approved nutrition meals from the hospital kitchen without repeatedly leaving patient rooms.',
    },
    solution: {
      id: 'Inkscod membangun web app mobile-first di food.tiarabekasi.com yang menampilkan katalog menu sehat, jadwal operasional dinamis, keranjang pesanan ringkas, fitur lacak status pesanan, dan integrasi cepat ke WhatsApp Instalasi Gizi.',
      en: 'Inkscod built a mobile-first web app at food.tiarabekasi.com featuring curated nutrition menus, dynamic operating hours, frictionless cart checkout, live order status tracking, and WhatsApp coordination.',
    },
    architectureNote: {
      id: 'Dirancang mobile-first agar mudah diakses keluarga pasien langsung dari ponsel melalui QR code di ruang rawat inap dengan waktu muat sangat cepat.',
      en: 'Engineered mobile-first so patients and families can scan a room QR code and place orders smoothly from any smartphone.',
    },
    techStack: ['Web App', 'Alpine.js', 'Tailwind CSS', 'Order Tracking', 'WhatsApp Integration'],
    liveUrl: 'https://food.tiarabekasi.com',
    mockupType: 'tiara-food',
    accent: 'mint',
    logoImage: '/images/projects/tiara-food-logo.png',
    coverImage: '/images/projects/tiara-food-live.png',
    coverImageDark: '/images/projects/tiara-food-dark.png',
    mobileImage: '/images/projects/tiara-food-mobile.png',
    mobileImageDark: '/images/projects/tiara-food-mobile-dark.png',
    features: [
      {
        title: { id: 'Katalog Menu Nutrisi Pasien', en: 'Patient Nutrition Catalog' },
        description: {
          id: 'Menampilkan pilihan menu sehat higienis yang diproduksi langsung oleh Instalasi Gizi RS.',
          en: 'Showcases hygienic, nutritionist-approved meals prepared directly by the hospital kitchen.',
        },
      },
      {
        title: { id: 'Keranjang & Checkout Cepat', en: 'Fast Cart & Room Checkout' },
        description: {
          id: 'Pemesanan praktis dengan spesifikasi ruang rawat inap sehingga pengantaran tepat sasaran.',
          en: 'Streamlined ordering with inpatient room details for accurate, timely delivery.',
        },
      },
      {
        title: { id: 'Pelacakan Status Pesanan', en: 'Live Order Tracking' },
        description: {
          id: 'Pemesan dapat memantau progres persiapan hingga pengantaran makanan secara transparan.',
          en: 'Customers can monitor preparation and delivery progress transparently in real time.',
        },
      },
      {
        title: { id: 'Integrasi Jadwal & WhatsApp', en: 'Dynamic Schedule & WhatsApp' },
        description: {
          id: 'Menampilkan jam operasional aktif otomatis serta jalur bantuan langsung ke petugas gizi.',
          en: 'Displays live operating hours automatically with one-tap WhatsApp support.',
        },
      },
    ],
    metrics: [
      { value: 'Live', label: { id: 'Beroperasi di food.tiarabekasi.com', en: 'Running live at food.tiarabekasi.com' } },
      { value: 'Mobile-First', label: { id: 'Optimal diakses dari ruang rawat inap', en: 'Optimized for inpatient mobile access' } },
      { value: 'End-to-End', label: { id: 'Katalog, keranjang & lacak pesanan', en: 'Catalog, cart & live order tracking' } },
    ],
  },
  {
    slug: 'kg2school',
    year: '2026',
    category: 'education',
    sector: { id: 'Pendidikan & Akademik', en: 'Education & Academic Systems' },
    platform: 'Web Application (SIAKAD)',
    client: 'SMK Karya Guna 2 Bekasi',
    title: 'KG2School — Sistem Informasi Akademik',
    tagline: {
      id: 'Platform Sistem Informasi Akademik & Monitoring Kehadiran Sekolah Terpadu',
      en: 'Integrated Academic Information System & Real-Time School Attendance Monitoring',
    },
    summary: {
      id: 'Sistem informasi akademik berbasis web untuk mengelola operasional harian sekolah — mencakup data akademik, monitoring kehadiran siswa secara real-time, serta pelaporan terpusat bagi manajemen sekolah.',
      en: 'A centralized web-based academic platform managing daily school operations — spanning academic records, real-time student attendance monitoring, and executive reporting.',
    },
    impactHighlight: {
      id: 'Digitalisasi pencatatan kehadiran dan administrasi akademik dalam satu portal terpadu di school.smkkg2.sch.id.',
      en: 'Digitizes attendance tracking and academic administration into one unified portal at school.smkkg2.sch.id.',
    },
    challenge: {
      id: 'Rekap kehadiran siswa dan data akademik yang tersebar di berbagai lembar manual menyulitkan wali kelas maupun pihak manajemen sekolah dalam melakukan pemantauan cepat.',
      en: 'Fragmented manual attendance sheets and academic records made daily monitoring slow and error-prone for homeroom teachers and school leadership.',
    },
    solution: {
      id: 'Inkscod mengembangkan KG2School sebagai portal SIAKAD modern yang cepat diakses dari desktop maupun perangkat mobile, memudahkan guru melakukan pencatatan harian dan menyajikan ringkasan kehadiran otomatis.',
      en: 'Inkscod developed KG2School as a modern academic web portal accessible across desktop and mobile, simplifying daily teacher input and generating automated attendance summaries.',
    },
    architectureNote: {
      id: 'Dibangun dengan arsitektur Single Page Application (SPA) yang responsif untuk kecepatan interaksi harian guru dan staf tata usaha.',
      en: 'Built on a responsive Single Page Application (SPA) architecture tailored for fast daily workflows by teachers and administrative staff.',
    },
    techStack: ['Web App', 'SPA Architecture', 'Academic ERP', 'Attendance Monitoring', 'REST API'],
    liveUrl: 'https://school.smkkg2.sch.id',
    mockupType: 'kg2school',
    accent: 'cobalt',
    logoImage: '/images/projects/kg2school-logo.png',
    coverImage: '/images/projects/kg2school-live.png',
    mobileImage: '/images/projects/kg2school-mobile.png',
    features: [
      {
        title: { id: 'Monitoring Kehadiran Real-Time', en: 'Real-Time Attendance Monitoring' },
        description: {
          id: 'Pencatatan dan pemantauan status kehadiran siswa per kelas secara cepat dan akurat.',
          en: 'Fast, accurate tracking of student attendance across every class and department.',
        },
      },
      {
        title: { id: 'Manajemen Data Akademik', en: 'Academic Data Management' },
        description: {
          id: 'Pengelolaan terpusat untuk rombongan belajar, guru, dan aktivitas akademik sekolah.',
          en: 'Centralized management for classes, teachers, and core academic records.',
        },
      },
      {
        title: { id: 'Akses Multi-Peran', en: 'Role-Based Access' },
        description: {
          id: 'Antarmuka yang disesuaikan dengan kebutuhan admin sekolah, guru, dan pengelola akademik.',
          en: 'Tailored views and permissions for school admins, teachers, and academic coordinators.',
        },
      },
      {
        title: { id: 'Rekap & Pelaporan Instan', en: 'Instant Summaries & Reports' },
        description: {
          id: 'Mengurangi pekerjaan rekap manual bulanan melalui laporan otomatis yang siap ditinjau.',
          en: 'Eliminates manual monthly compilation with automated, review-ready reports.',
        },
      },
    ],
    metrics: [
      { value: 'Live', label: { id: 'Aktif di school.smkkg2.sch.id', en: 'Active at school.smkkg2.sch.id' } },
      { value: 'SIAKAD', label: { id: 'Akademik & absensi satu pintu', en: 'Unified academic & attendance hub' } },
      { value: 'Multi-Role', label: { id: 'Dirancang untuk staf & guru', en: 'Built for teachers & leadership' } },
    ],
  },
  {
    slug: 'rs-tiara-bekasi',
    year: '2026',
    category: 'healthcare',
    sector: { id: 'Kesehatan & Rumah Sakit', en: 'Healthcare & Hospital' },
    platform: 'Institutional Web Portal',
    client: 'RS Tiara Bekasi (PT Maulida Fitria Medika)',
    title: 'Portal Resmi RS Tiara Bekasi',
    tagline: {
      id: 'Website Layanan Rumah Sakit, Jadwal Dokter Spesialis, MCU, & Janji Temu 24 Jam',
      en: 'Official Hospital Portal featuring 24/7 ER Info, Specialist Schedules, MCU & Appointments',
    },
    summary: {
      id: 'Website resmi RS Tiara Bekasi yang menghadirkan akses informasi layanan IGD 24 jam, direktori dokter spesialis, jadwal praktik, paket Medical Check-Up (MCU), dan jalur janji temu pasien secara cepat.',
      en: 'The official digital front door of RS Tiara Bekasi providing instant access to 24/7 ER services, specialist doctor directories, practice schedules, MCU packages, and direct patient appointment booking.',
    },
    impactHighlight: {
      id: 'Memudahkan masyarakat Bekasi mengakses jadwal dokter, layanan BPJS & umum, serta pendaftaran janji temu langsung via WhatsApp 24 jam.',
      en: 'Enables Bekasi patients to check doctor schedules, BPJS & general services, and book 24/7 appointments seamlessly via WhatsApp.',
    },
    challenge: {
      id: 'Pasien rumah sakit sering membutuhkan informasi mendesak — mulai dari kontak IGD 24 jam, jadwal dokter spesialis, hingga ketersediaan layanan BPJS — sehingga struktur website harus sangat jelas, cepat, dan mudah ditemukan di pencarian Google.',
      en: 'Hospital patients frequently need urgent information — from 24/7 ER hotlines and specialist schedules to BPJS coverage — requiring crystal-clear navigation, fast load times, and strong local SEO.',
    },
    solution: {
      id: 'Inkscod membangun portal informasi rumah sakit yang terstruktur rapi dengan fokus pada kemudahan pasien: akses 1-klik ke Hotline IGD & Janji Temu WhatsApp, halaman direktori poliklinik & dokter, paket MCU, serta optimasi SEO lokal.',
      en: 'Inkscod delivered a cleanly structured hospital portal centered on patient usability: one-tap ER hotline and WhatsApp appointment booking, structured specialist & polyclinic directories, MCU packages, and local SEO optimization.',
    },
    architectureNote: {
      id: 'Dioptimalkan untuk performa pencarian lokal (SEO Kesehatan Bekasi) dan aksesibilitas tinggi di perangkat mobile pasien.',
      en: 'Optimized for local healthcare search visibility (Bekasi hospital SEO) and fast mobile accessibility for patients on the go.',
    },
    techStack: ['Web Portal', 'Local SEO', 'Doctor Directory', 'WhatsApp Booking', 'Responsive UI'],
    liveUrl: 'https://tiarabekasi.com',
    mockupType: 'tiara-web',
    accent: 'teal',
    logoImage: '/images/projects/tiara-web-logo.svg',
    coverImage: '/images/projects/tiara-web-live.png',
    mobileImage: '/images/projects/tiara-web-mobile.png',
    features: [
      {
        title: { id: 'Direktori & Jadwal Dokter', en: 'Specialist Doctor Directory' },
        description: {
          id: 'Informasi lengkap dokter spesialis, poliklinik, serta jadwal praktik yang mudah dicari pasien.',
          en: 'Clear, searchable listings of specialist doctors, polyclinics, and practice hours.',
        },
      },
      {
        title: { id: 'Akses Cepat IGD 24 Jam & Janji Temu', en: '24/7 ER & Instant Appointments' },
        description: {
          id: 'Tombol hotline darurat dan pendaftaran janji temu WhatsApp yang selalu mudah dijangkau.',
          en: 'Always-accessible emergency hotline and direct WhatsApp appointment flows.',
        },
      },
      {
        title: { id: 'Informasi Layanan & Paket MCU', en: 'Clinical Services & MCU Packages' },
        description: {
          id: 'Halaman terstruktur untuk Rawat Inap, Laboratorium, Radiologi, Farmasi, dan paket MCU.',
          en: 'Structured service pages covering Inpatient, Lab, Radiology, Pharmacy, and MCU packages.',
        },
      },
      {
        title: { id: 'Optimasi SEO Kesehatan Lokal', en: 'Local Healthcare SEO' },
        description: {
          id: 'Struktur konten dan metadata yang membantu rumah sakit tampil optimal untuk pencarian pasien di Bekasi.',
          en: 'Content hierarchy and metadata engineered to rank prominently for Bekasi hospital searches.',
        },
      },
    ],
    metrics: [
      { value: '24/7', label: { id: 'Akses informasi IGD & janji temu', en: '24/7 ER & appointment access' } },
      { value: 'Live', label: { id: 'Portal resmi di tiarabekasi.com', en: 'Official portal at tiarabekasi.com' } },
      { value: 'SEO-Ready', label: { id: 'Teroptimasi pencarian lokal Bekasi', en: 'Optimized for local Bekasi search' } },
    ],
  },
  {
    slug: 'kg2-esports',
    isFree: true,
    year: '2026',
    category: 'realtime',
    sector: { id: 'Event, Media & Esports', en: 'Events, Media & Esports' },
    platform: 'Real-Time Web & OBS Studio',
    client: 'KG2 Esports — SMK Karya Guna 2 Bekasi',
    title: 'KG2 Esports Hub & Broadcast Studio',
    tagline: {
      id: 'Portal Turnamen Multi-Game, Live Bracket, & Studio Overlay Siaran OBS 1080p Real-Time',
      en: 'Multi-Game Tournament Hub, Live Bracket & Real-Time 1080p OBS Broadcast Overlay Studio',
    },
    summary: {
      id: 'Sistem web terpadu yang menggabungkan portal publik 7 cabang game kompetitif, manajemen bracket turnamen real-time, serta kontrol overlay siaran langsung Full-HD 1080p siap pakai untuk OBS Studio.',
      en: 'An integrated web platform combining a 7-game public esports portal, live tournament bracket management, and a real-time Full-HD 1080p broadcast overlay studio for OBS Studio.',
    },
    impactHighlight: {
      id: 'Menghadirkan kualitas siaran turnamen setara produksi profesional (Draft Pick, Match VS, In-Game HUD, MVP) langsung dari browser.',
      en: 'Delivers broadcast-grade tournament overlays (Draft Pick, Match VS, In-Game HUD, MVP) controlled live from any browser.',
    },
    challenge: {
      id: 'Penyelenggaraan turnamen esports sekolah dengan banyak cabang game membutuhkan pembaruan bracket cepat serta tampilan siaran livestream OBS yang dinamis tanpa harus mengedit grafis manual satu per satu.',
      en: 'Running multi-game school esports tournaments requires rapid bracket updates and dynamic livestream overlays without manually editing graphics between matches.',
    },
    solution: {
      id: 'Inkscod membangun portal publik multi-game (Mobile Legends, Free Fire, PUBG Mobile, Valorant, Point Blank, Blood Strike, eFootball) yang terhubung ke panel operator real-time untuk mengendalikan 8+ scene overlay OBS 1080p secara instan.',
      en: 'Inkscod engineered a multi-game public portal (7 competitive titles) linked to a real-time operator console driving 8+ synchronized 1080p OBS broadcast overlay scenes.',
    },
    architectureNote: {
      id: 'Dibangun dengan React + Vite dan Node.js backend untuk sinkronisasi state real-time antara panel operator, halaman publik, dan Browser Source OBS Studio.',
      en: 'Built with React + Vite and a Node.js backend for real-time state synchronization across operator controls, public brackets, and OBS Browser Sources.',
    },
    techStack: ['React', 'Vite', 'Node.js', 'Real-Time Sync', 'OBS 1080p Overlay'],
    githubUrl: 'https://github.com/xfru/mlbb-draftpick',
    mockupType: 'kg2-esports',
    accent: 'amber',
    logoImage: '/images/projects/kg2-esports-logo.png',
    coverImage: '/images/projects/kg2-esports-hero.png',
    gallery: [
      {
        src: '/images/projects/kg2-esports-hero.png',
        caption: { id: 'Portal Landing Multi-Game & Kompetisi (KIC · KIL · KSL)', en: 'Multi-Game Landing Portal & Competitions (KIC · KIL · KSL)' },
      },
      {
        src: '/images/projects/kg2-esports-bracket.png',
        caption: { id: 'Live Bracket Turnamen Publik Real-Time', en: 'Real-Time Public Tournament Bracket' },
      },
      {
        src: '/images/projects/kg2-esports-draft.png',
        caption: { id: 'OBS Broadcast Overlay — Live Draft Pick 1080p', en: 'OBS Broadcast Overlay — 1080p Live Draft Pick' },
      },
    ],
    features: [
      {
        title: { id: 'Portal 7 Cabang Game Kompetitif', en: '7 Competitive Game Divisions' },
        description: {
          id: 'Mendukung Mobile Legends, Free Fire, PUBG Mobile, Valorant, Point Blank, Blood Strike, dan eFootball.',
          en: 'Supports Mobile Legends, Free Fire, PUBG Mobile, Valorant, Point Blank, Blood Strike, and eFootball.',
        },
      },
      {
        title: { id: 'OBS 1080p Broadcast Overlay Studio', en: '1080p OBS Broadcast Studio' },
        description: {
          id: 'Scene siaran siap pakai: Opening, Match VS, Draft Pick, In-Game HUD, Schedule, MVP, hingga Grand Final.',
          en: 'Broadcast-ready scenes including Opening, Match VS, Draft Pick, In-Game HUD, Schedule, MVP, and Grand Final.',
        },
      },
      {
        title: { id: 'Live Bracket & Klasemen Publik', en: 'Live Public Brackets' },
        description: {
          id: 'Peserta dan penonton dapat memantau perkembangan pertandingan dan bagan turnamen secara langsung.',
          en: 'Players and spectators track match progress and tournament brackets in real time.',
        },
      },
      {
        title: { id: 'Kontrol Operator Real-Time', en: 'Real-Time Operator Console' },
        description: {
          id: 'Pembaruan skor, ban/pick hero, dan pergantian tim langsung tersinkronisasi ke siaran OBS.',
          en: 'Score updates, hero draft picks, and team switches sync instantaneously to OBS.',
        },
      },
    ],
    metrics: [
      { value: '7 Games', label: { id: 'Divisi kompetitif dalam 1 portal', en: 'Competitive divisions in one hub' } },
      { value: '1080p', label: { id: 'Overlay OBS Full-HD real-time', en: 'Real-time Full-HD OBS overlays' } },
      { value: '8+ Scenes', label: { id: 'Opening, Draft Pick, HUD & MVP', en: 'Opening, Draft Pick, HUD & MVP' } },
    ],
  },
  {
    slug: 'inksight',
    year: '2026',
    category: 'realtime',
    sector: { id: 'Analitik, CRM & Marketing Tech', en: 'Analytics, CRM & MarTech' },
    platform: 'Web SaaS Platform',
    client: 'Inkscod Product Studio · Brand & Agensi Digital',
    title: 'InkSight — KOL Analytics & Campaign CRM',
    tagline: {
      id: 'Studio Analitik, Riset Kreator, CRM, & Manajemen Kampanye KOL TikTok & Instagram',
      en: 'Creator Research, Analytics Studio, CRM & KOL Campaign Management for TikTok & Instagram',
    },
    summary: {
      id: 'Platform web SaaS untuk brand dan agensi dalam melakukan riset kreator, memantau metrik performa konten TikTok & Instagram, mengelola database relasi KOL (CRM), hingga melacak eksekusi kampanye secara terpusat.',
      en: 'A unified SaaS workspace empowering brands and agencies to research creators, analyze TikTok & Instagram performance metrics, manage KOL relationships (CRM), and track campaign execution end to end.',
    },
    impactHighlight: {
      id: 'Menyatukan riset kreator, pipeline CRM, dan laporan performa kampanye TikTok & Instagram dalam satu studio kerja di insight.inkscod.com.',
      en: 'Unifies creator discovery, CRM pipelines, and TikTok & Instagram campaign analytics into a single studio at insight.inkscod.com.',
    },
    challenge: {
      id: 'Tim marketing dan agensi KOL sering kewalahan mengelola ratusan data kreator, negosiasi rate card, jadwal tayang konten, dan laporan performa yang tercecer di spreadsheet serta chat terpisah.',
      en: 'Marketing teams and KOL agencies struggle to track hundreds of creators, rate cards, posting schedules, and campaign metrics scattered across spreadsheets and chat threads.',
    },
    solution: {
      id: 'Inkscod mengembangkan InkSight sebagai studio kerja terpadu yang menggabungkan analitik kreator TikTok & Instagram, manajemen pipeline CRM KOL, serta dashboard monitoring kampanye dalam satu antarmuka modern.',
      en: 'Inkscod engineered InkSight as an all-in-one SaaS studio combining TikTok & Instagram creator analytics, structured KOL CRM pipelines, and live campaign dashboards.',
    },
    architectureNote: {
      id: 'Dirancang dengan arsitektur web modern yang fokus pada visualisasi data analitik, pengelolaan pipeline CRM yang cepat, dan skalabilitas multi-kampanye.',
      en: 'Architected as a modern data-driven web platform focused on responsive analytics visualization, fast CRM workflows, and multi-campaign scalability.',
    },
    techStack: ['SaaS Web App', 'Creator Analytics', 'KOL CRM', 'TikTok & Instagram', 'Campaign Dashboard'],
    liveUrl: 'https://insight.inkscod.com',
    mockupType: 'inksight',
    accent: 'violet',
    logoImage: '/images/projects/inksight-logo.png',
    coverImage: '/images/projects/inksight-light.png',
    coverImageDark: '/images/projects/inksight-live.png',
    mobileImage: '/images/projects/inksight-mobile-light.png',
    mobileImageDark: '/images/projects/inksight-mobile.png',
    features: [
      {
        title: { id: 'Riset & Analitik Kreator', en: 'Creator Research & Analytics' },
        description: {
          id: 'Evaluasi performa akun, engagement rate, dan kesesuaian audiens kreator TikTok & Instagram secara berbasis data.',
          en: 'Evaluate account performance, engagement rates, and audience fit across TikTok & Instagram creators.',
        },
      },
      {
        title: { id: 'CRM & Pipeline Relasi KOL', en: 'KOL Relationship CRM' },
        description: {
          id: 'Kelola database kreator, status outreach, negosiasi, dan riwayat kolaborasi dalam satu pipeline terstruktur.',
          en: 'Manage creator databases, outreach status, rate negotiations, and collaboration history in one pipeline.',
        },
      },
      {
        title: { id: 'Manajemen Kampanye Terpusat', en: 'Centralized Campaign Tracking' },
        description: {
          id: 'Pantau brief, progres deliverable konten, jadwal publikasi, dan status eksekusi tiap kampanye secara real-time.',
          en: 'Track campaign briefs, content deliverables, publishing schedules, and execution milestones in real time.',
        },
      },
      {
        title: { id: 'Ringkasan Performa Siap Laporan', en: 'Report-Ready Performance Insights' },
        description: {
          id: 'Memudahkan tim brand maupun agensi mengevaluasi efektivitas kampanye tanpa olah data manual berjam-jam.',
          en: 'Helps brand teams and agencies evaluate campaign ROI without hours of manual spreadsheet compilation.',
        },
      },
    ],
    metrics: [
      { value: 'Live', label: { id: 'Beroperasi di insight.inkscod.com', en: 'Running live at insight.inkscod.com' } },
      { value: '2 Platforms', label: { id: 'Analitik KOL TikTok & Instagram', en: 'TikTok & Instagram KOL analytics' } },
      { value: 'All-in-One', label: { id: 'Riset, CRM & manajemen kampanye', en: 'Research, CRM & campaign ops' } },
    ],
  },
  {
    slug: 'wedding-planner',
    year: '2026',
    category: 'realtime',
    sector: { id: 'Lifestyle & Event Planner PWA', en: 'Lifestyle & Event Planner PWA' },
    platform: 'Progressive Web App (PWA)',
    client: 'Inkscod Creative Labs · Private Event',
    title: 'Project 2027 — Wedding Planner PWA',
    tagline: {
      id: 'Aplikasi Perencanaan Pernikahan Privat dengan Countdown, Multi-Tema, & Akses Sandi',
      en: 'Private Wedding Planning PWA with Live Countdown, Multi-Theme Switcher & Protected Access',
    },
    summary: {
      id: 'Aplikasi Progressive Web App (PWA) privat untuk mengelola seluruh persiapan pernikahan — mulai dari hitung mundur hari H, manajemen anggaran & vendor, checklist persiapan, hingga personalisasi tema warna.',
      en: 'A private Progressive Web App built to orchestrate every wedding preparation milestone — featuring a live countdown, budget & vendor tracking, checklists, and instant theme customization.',
    },
    impactHighlight: {
      id: 'Dapat dipasang langsung di layar utama HP layaknya aplikasi native dengan akses terproteksi sandi & auto-login.',
      en: 'Installable directly onto mobile home screens like a native app with password-protected access and seamless auto-login.',
    },
    challenge: {
      id: 'Persiapan acara besar melibatkan puluhan detail vendor, jadwal, dan anggaran yang sering tercecer di catatan chat serta spreadsheet terpisah.',
      en: 'Planning a major personal event involves dozens of vendors, timelines, and budgets that easily get scattered across chat threads and spreadsheets.',
    },
    solution: {
      id: 'Inkscod merancang aplikasi PWA privat yang estetis dengan akses terproteksi kata sandi, hitung mundur otomatis, dan dukungan ganti tema warna instan agar nyaman digunakan pasangan kapan saja.',
      en: 'Inkscod crafted an aesthetic private PWA with password-gated access, automatic countdown tracking, and instant color-theme switching for effortless daily planning.',
    },
    architectureNote: {
      id: 'Dibangun sebagai Progressive Web App (PWA) ringan dengan manifest, ikon adaptif, dan penyimpanan sesi perangkat yang aman.',
      en: 'Built as a lightweight Progressive Web App (PWA) complete with web manifest, adaptive icons, and secure device session persistence.',
    },
    techStack: ['PWA', 'Web App', 'Multi-Theme UI', 'Private Auth', 'Mobile-First'],
    liveUrl: 'https://inkscod.com/weeding/',
    mockupType: 'wedding',
    accent: 'rose',
    logoImage: '/images/projects/weeding-logo.svg',
    coverImage: '/images/projects/weeding-live.png',
    mobileImage: '/images/projects/weeding-mobile.png',
    features: [
      {
        title: { id: 'Akses Privat & Auto-Login', en: 'Private Access & Auto-Login' },
        description: {
          id: 'Data perencanaan terlindungi kata sandi dengan opsi ingat perangkat untuk akses instan.',
          en: 'Planning data stays password-protected with a remember-device option for instant access.',
        },
      },
      {
        title: { id: 'Hitung Mundur & Timeline Hari H', en: 'Live Countdown & Timeline' },
        description: {
          id: 'Menampilkan sisa hari menuju acara secara real-time untuk menjaga seluruh persiapan tetap tepat waktu.',
          en: 'Displays remaining days in real time to keep every milestone on schedule.',
        },
      },
      {
        title: { id: 'Multi-Tema Warna Instan', en: 'Instant Multi-Theme Palette' },
        description: {
          id: 'Mendukung 5 pilihan palet warna (Rose, Emerald, Violet, Blue, Amber) sesuai selera pengguna.',
          en: 'Supports 5 curated color palettes (Rose, Emerald, Violet, Blue, Amber) switchable on the fly.',
        },
      },
      {
        title: { id: 'Installable PWA di Android & iOS', en: 'Installable Mobile PWA' },
        description: {
          id: 'Ringan dan dapat dipasang langsung ke layar utama ponsel tanpa perlu unduh dari toko aplikasi.',
          en: 'Lightweight and installable straight to mobile home screens without app store friction.',
        },
      },
    ],
    metrics: [
      { value: 'PWA', label: { id: 'Installable di Android & iOS', en: 'Installable on Android & iOS' } },
      { value: '5 Themes', label: { id: 'Ganti palet warna instan', en: 'Instant color theme switcher' } },
      { value: 'Live', label: { id: 'Aktif di inkscod.com/weeding', en: 'Live at inkscod.com/weeding' } },
    ],
  },
  {
    slug: 'inkquiz',
    year: '2026',
    category: 'education',
    sector: { id: 'EdTech & Game Show Kelas', en: 'EdTech & Classroom Game Show' },
    platform: 'Interactive Web & PWA (Proyektor + HP)',
    client: 'Inkscod Creative Labs · Sekolah & Pengajar',
    title: 'INKQUIZ Studio — Game Show Kuis Kelas',
    tagline: {
      id: 'Platform Kuis Interaktif Kelas untuk Proyektor Panggung & Bel Rebutan HP Siswa',
      en: 'Interactive Classroom Game Show Platform for Stage Projectors & Live Student Smartphone Buzzers',
    },
    summary: {
      id: 'Platform game show kuis interaktif bernuansa Nusantara dengan 11 mode permainan, koneksi bel rebutan HP siswa real-time via PeerJS, Studio Guru, bank soal kurikulum, serta papan skor & podium juara otomatis.',
      en: 'An interactive classroom game show platform featuring 11 game modes, real-time smartphone buzzers over PeerJS, a Teacher Studio, curriculum question banks, and automated live scoreboards & winner podiums.',
    },
    impactHighlight: {
      id: 'Mengubah kelas menjadi arena belajar seru: guru memandu di proyektor panggung, siswa tekan bel dan menjawab live dari HP masing-masing.',
      en: 'Turns any classroom into an engaging live game show: teachers host on the projector while students buzz in and play live from their smartphones.',
    },
    challenge: {
      id: 'Aktivitas kuis di kelas sering terasa monoton atau terkendala lisensi platform asing yang mahal dan terbatas jumlah pemainnya saat dipakai satu kelas penuh.',
      en: 'Classroom quizzes often feel repetitive or hit steep paywalls and player caps on foreign platforms when used with full classrooms.',
    },
    solution: {
      id: 'Inkscod membangun INKQUIZ Studio berbasis React 19 + PeerJS + Three.js + Framer Motion dengan 11 mode game (Cerdas Cermat, Ranking 1, Tebak Populer, Gold Quest, Kartu Misteri, TTS) serta kustomisasi karakter siswa.',
      en: 'Inkscod built INKQUIZ Studio on React 19 + PeerJS + Three.js + Framer Motion with 11 interactive game modes, live P2P smartphone buzzers, custom student avatars, and Excel question import/export.',
    },
    architectureNote: {
      id: 'Menggunakan koneksi PeerJS real-time untuk bel HP siswa tanpa latensi, animasi panggung GSAP/Framer Motion/Three.js, serta dukungan PWA installable dan ekspor soal XLSX.',
      en: 'Uses low-latency PeerJS connections for instant student buzzers, GSAP/Framer Motion/Three.js stage animations, installable PWA support, and XLSX question bank import/export.',
    },
    techStack: ['React 19', 'TypeScript', 'PeerJS', 'Framer Motion', 'PWA'],
    mockupType: 'inkquiz',
    accent: 'limegold',
    logoImage: '/images/projects/inkquiz-logo.png',
    coverImage: '/images/projects/inkquiz-live.png',
    mobileImage: '/images/projects/inkquiz-mobile.png',
    features: [
      {
        title: { id: '11 Mode Game Show Interaktif', en: '11 Interactive Game Show Modes' },
        description: {
          id: 'Cerdas Cermat, Ranking 1, Tebak Populer, Gold Quest, Kartu Misteri, Cari Kata, TTS, hingga Mode Fokus.',
          en: 'Includes Quiz Bowl, Ranking 1, Family Feud style, Gold Quest, Mystery Cards, Word Search, Crossword & Focus Mode.',
        },
      },
      {
        title: { id: 'Mode Proyektor & Bel HP Siswa', en: 'Projector Stage & Phone Buzzers' },
        description: {
          id: 'Soal tampil meriah di layar proyektor kelas sementara siswa bergabung via PIN/QR dan menekan bel dari smartphone.',
          en: 'Questions display on the classroom projector while students join via PIN/QR and buzz in live from smartphones.',
        },
      },
      {
        title: { id: 'Studio Guru & Bank Soal Kurikulum', en: 'Teacher Studio & Question Bank' },
        description: {
          id: 'Kelola soal dengan mudah, ekspor/impor Excel, podium juara otomatis, dan rekap hasil pembelajaran.',
          en: 'Manage curriculum question banks, import/export Excel sheets, and view automated winner podiums & reports.',
        },
      },
      {
        title: { id: 'Kustomisasi Karakter & Efek Nama', en: 'Custom Avatars & Name Effects' },
        description: {
          id: 'Siswa dapat memilih karakter maskot, mengumpulkan poin, dan membuka warna serta efek nama unik.',
          en: 'Students pick mascot avatars, earn points, and unlock custom colors and name effects.',
        },
      },
    ],
    metrics: [
      { value: '11 Modes', label: { id: 'Game show proyektor & kuis HP', en: 'Projector game shows & phone quizzes' } },
      { value: 'PeerJS', label: { id: 'Koneksi bel HP siswa real-time', en: 'Real-time student phone buzzers' } },
      { value: 'PWA', label: { id: 'Siap pakai di kelas & proyektor', en: 'Classroom & projector ready' } },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
