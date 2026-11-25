'use client'

import React, { useState, useEffect, useRef } from 'react'

interface ProjectData {
  id: string
  index: string
  mockUrl: string
  liveUrl?: string
  title: string
  tagline: string
  category: string
  year: string
  image: string
  alt: string
  summary: string
  uiUx: string
  dev: string
  techStack: string[]
}

interface CertificateData {
  id: string
  index: string
  title: string
  issuer: string
  year: string
  credentialId: string
  category: string
  tagline: string
  summary: string
  skills: string[]
  credentialUrl: string
  accentColor: string
  image: string
  alt: string
}

const certificates: CertificateData[] = [
  {
    id: 'cert-nextjs',
    index: '01',
    title: 'FullStack Next.js Developer',
    issuer: 'SantriKoding.com',
    year: '2026',
    credentialId: 'SK-NBUDKTRKYNALDGK',
    category: 'FULLSTACK · NEXT.JS',
    tagline: 'Praktek Intensif Pengembangan Web FullStack Modern Berbasis Next.js',
    summary:
      'Sertifikasi resmi kelulusan course FullStack Next.js Developer dari SantriKoding.com. Menguasai arsitektur App Router, Server-Side Rendering (SSR), API routes, integrasi basis data, autentikasi aman, dan optimasi performa web skala produksi.',
    skills: ['Next.js App Router', 'React', 'Server-Side Rendering', 'RESTful API', 'Tailwind CSS'],
    credentialUrl: 'https://santrikoding.com/cek-sertifikat',
    accentColor: '#111111',
    image: '/assets/certificates/serti-1.png',
    alt: 'Sertifikat FullStack Next.js Developer — Azam Muda Kafilaya',
  },
  {
    id: 'cert-bun-hono-react-ts',
    index: '02',
    title: 'FullStack JS: Bun, Hono & React TypeScript',
    issuer: 'SantriKoding.com',
    year: '2026',
    credentialId: 'SK-GB7O2HKIFDIII6X',
    category: 'RUNTIME · TS & HONO',
    tagline: 'Rekayasa Backend Ringan dengan Runtime Bun, Hono Framework & React TS',
    summary:
      'Sertifikasi kelulusan praktek ebook FullStack JavaScript Developer menggunakan runtime Bun berkecepatan tinggi, Hono web framework untuk backend ultra-cepat, dan antarmuka type-safe dengan React & TypeScript.',
    skills: ['Bun Runtime', 'Hono Framework', 'React TypeScript', 'Type-Safe Architecture', 'High Performance API'],
    credentialUrl: 'https://santrikoding.com/cek-sertifikat',
    accentColor: '#F59E0B',
    image: '/assets/certificates/serti-2.png',
    alt: 'Sertifikat FullStack JS Bun Hono React TypeScript — Azam Muda Kafilaya',
  },
  {
    id: 'cert-express-react',
    index: '03',
    title: 'FullStack JavaScript: Express & React',
    issuer: 'SantriKoding.com',
    year: '2026',
    credentialId: 'SK-AVG2JJNXIAJET9K',
    category: 'FULLSTACK · MERN/PERN',
    tagline: 'Pengembangan Aplikasi Web End-to-End dengan Node.js Express & React',
    summary:
      'Sertifikasi kelulusan praktek ebook FullStack JavaScript Developer dengan Express.js backend dan React frontend. Mencakup arsitektur RESTful API, validasi request, token-based authentication (JWT), dan state management komponen modular.',
    skills: ['Express.js', 'React.js', 'Node.js', 'REST API & JWT', 'Database Integration'],
    credentialUrl: 'https://santrikoding.com/cek-sertifikat',
    accentColor: '#10B981',
    image: '/assets/certificates/serti-3.png',
    alt: 'Sertifikat FullStack JavaScript Express dan React — Azam Muda Kafilaya',
  },
  {
    id: 'cert-express-flutter',
    index: '04',
    title: 'FullStack Developer: Express & Flutter',
    issuer: 'SantriKoding.com',
    year: '2026',
    credentialId: 'SK-AQMOAFC06CNM9T2',
    category: 'CROSS-PLATFORM · MOBILE & WEB',
    tagline: 'Integrasi Backend API Express.js dengan Aplikasi Mobile Cross-Platform Flutter',
    summary:
      'Sertifikasi kelulusan praktek ebook FullStack Developer dengan backend Express.js dan frontend mobile Flutter (Dart). Mempelajari integrasi API ke client mobile, state management, penanganan offline caching, dan alur autentikasi mobile.',
    skills: ['Flutter & Dart', 'Express.js', 'Mobile API Integration', 'State Management', 'Cross-Platform'],
    credentialUrl: 'https://santrikoding.com/cek-sertifikat',
    accentColor: '#3B82F6',
    image: '/assets/certificates/serti-4.png',
    alt: 'Sertifikat FullStack Developer Express dan Flutter — Azam Muda Kafilaya',
  },
  {
    id: 'cert-rust-vue',
    index: '05',
    title: 'FullStack Developer: Rust & Vue',
    issuer: 'SantriKoding.com',
    year: '2026',
    credentialId: 'SK-1SG1HXZHMA1612G',
    category: 'SYSTEMS · RUST & VUE',
    tagline: 'Rekayasa Perangkat Lunak Berperforma Tinggi dengan Bahasa Rust & Vue.js',
    summary:
      'Sertifikasi kelulusan course FullStack Developer menggunakan bahasa pemrograman sistem Rust untuk performa dan keamanan memori maksimal di sisi backend, berpadu dengan antarmuka reaktif modern Vue.js.',
    skills: ['Rust Language', 'Vue.js', 'Memory Safety', 'High-Throughput Backend', 'Reactive UI'],
    credentialUrl: 'https://santrikoding.com/cek-sertifikat',
    accentColor: '#E84A36',
    image: '/assets/certificates/serti-5.png',
    alt: 'Sertifikat FullStack Developer Rust dan Vue — Azam Muda Kafilaya',
  },
]

const projects: ProjectData[] = [
  {
    id: 'proyek-dompi',
    index: '01',
    mockUrl: 'dompi.app/dashboard',
    title: 'Dompi — Dompet Pintar',
    tagline: 'Personal Finance, Budgeting & Smart Expense Tracker',
    category: 'FINTECH · WEB APPLICATION',
    year: '2026',
    image: '/assets/project-dompi.jpg',
    alt: 'Antarmuka Dashboard Dompi Dompet Pintar',
    summary:
      'Aplikasi manajemen finansial mandiri dengan sentuhan antarmuka neo-brutalisme pastel yang ramah mata. Dompi dirancang untuk mempermudah pencatatan transaksi harian, melacak arus kas bulanan secara dinamis, serta memberikan visualisasi persentase pengeluaran kategori belanja secara transparan.',
    uiUx: 'Hirarki informasi visual saldo dan transaksi yang langsung terbaca, visualisasi donat kategori interaktif, dan palet warna pastel yang menghapus stres saat mengelola uang.',
    dev: 'Arsitektur komponen modular Next.js/React dengan validasi transaksi terstruktur, reaktivitas perhitungan saldo instan, dan penyimpanan tersinkronisasi.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Data Charts', 'Responsive Design'],
  },
  {
    id: 'proyek-ereport',
    index: '02',
    mockUrl: 'e-report.zamore.my.id',
    liveUrl: 'https://e-report.zamore.my.id/',
    title: 'E-Report — Layanan Pengaduan Publik',
    tagline: 'Platform Pengaduan Kendala Lingkungan & Fasilitas Terpadu 24/7',
    category: 'CIVIC TECH · PUBLIC SERVICE',
    year: '2026',
    image: '/assets/project-ereport.jpg',
    alt: 'Antarmuka Portal Resmi Layanan E-Report',
    summary:
      'Platform pengaduan dan aspirasi publik digital yang menghubungkan warga dengan aparatur lapangan secara transparan. Mendukung penanganan aduan infrastruktur dan lingkungan sekitar dengan pelacakan status tindak lanjut petugas yang dapat dipantau langsung oleh masyarakat pelapor.',
    uiUx: 'Desain landing page institusional yang terpercaya, call-to-action kontras tinggi untuk modul akses ganda Warga vs Petugas/Admin, serta navigasi aduan tanpa hambatan.',
    dev: 'Implementasi Role-Based Access Control (RBAC) ketat, integrasi REST API pelaporan, proteksi data pelapor, dan optimasi performa akses publik.',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'REST API', 'Role-Based Auth'],
  },
  {
    id: 'proyek-memora',
    index: '03',
    mockUrl: 'memora.gallery/studio',
    title: 'Memora — Digital Memory Vault',
    tagline: 'Editorial Photo Journal, Curated Albums & Memory Flashbacks',
    category: 'LIFESTYLE · DIGITAL PHOTO VAULT',
    year: '2025',
    image: '/assets/project-memora.jpg',
    alt: 'Antarmuka Aplikasi Galeri Foto Memora',
    summary:
      'Platform jurnal kenangan dan album foto digital bertema majalah editorial. Memora menghadirkan pengalaman bernostalgia yang personal lewat fitur kilas balik harian "Hari Ini, Setahun Lalu", kurasi album perjalanan berbasis momen dan lokasi, serta integrasi studio kreatif.',
    uiUx: 'Tipografi editorial klasik berpadu tata letak kartu polaroid dinamis. Palet warm cream yang menciptakan kesan hangat, intim, dan memanjakan mata pembaca kenangan.',
    dev: 'Optimasi rendering media gambar beresolusi tinggi dengan lazy loading, pengindeksan metadata tanggal dan momen untuk pencarian instan (Ctrl+K), dan layout adaptif.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Media Optimization', 'Editorial UI'],
  },
  {
    id: 'proyek-cale',
    index: '04',
    mockUrl: 'cale.app/calendar',
    title: 'Cale — Calendar & Tasks Planner',
    tagline: 'Minimalist Dark-Mode Productivity, Daily Planner & Habit Tracker',
    category: 'PRODUCTIVITY · TIME MANAGEMENT',
    year: '2026',
    image: '/assets/project-cale.jpg',
    alt: 'Antarmuka Dark Mode Aplikasi Cale Calendar & Tasks',
    summary:
      'Aplikasi produktivitas all-in-one bernuansa dark mode violet futuristik. Mengusung prinsip "Plan more. Stress less. Stay on track", Cale menggabungkan to-do list terprioritas, kalender mingguan interaktif, pelacak konsistensi kebiasaan (habit tracker), dan audio fokus.',
    uiUx: 'Palet warna dark violet dengan aksen glow neon lembut yang nyaman digunakan pada malam hari. Navigasi timeline horizontal harian yang ergonomis dan minim friksi visual.',
    dev: 'State management reaktif untuk penjadwalan real-time, sinkronisasi kalender lokal dengan manajemen timezone presisi, dan penyimpanan data habit persisten.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Dark Mode Glow', 'Calendar Engine'],
  },
]

const educationJourney = [
  {
    year: '2026 – 2030',
    institution: 'Politeknik IDN — Jurusan TRPL',
    sub: 'Teknologi Rekayasa Perangkat Lunak',
    desc: 'Menempuh pendidikan tinggi vokasi dengan fokus mendalam pada rekayasa perangkat lunak terapan, arsitektur sistem berbasis cloud, pengembangan aplikasi web skala industri, serta penguasaan standar pengembangan software modern (SDLC & Agile).',
  },
  {
    year: '2024 – 2026',
    institution: 'SMA Integral Ar-Rahmah — Jurusan IPS',
    sub: 'Ilmu Pengetahuan Sosial',
    desc: 'Mempelajari dinamika sosial, ekonomi, dan perilaku interaksi manusia. Wawasan ini memperkuat empati dan perspektif user-centered yang esensial dalam merancang pengalaman pengguna (UX) yang intuitif serta memecahkan masalah nyata lewat teknologi.',
  },
  {
    year: '2020 – 2023',
    institution: 'SMP Integral Ar-Rahmah',
    sub: 'Sekolah Menengah Pertama',
    desc: 'Fase awal penanaman kedisiplinan dan pembentukan minat di bidang teknologi informasi. Mulai mengeksplorasi dasar-dasar logika komputasi, algoritma pemrograman, dan ketertarikan pada dunia desain antarmuka digital.',
  },
]

// 6 Cards configuration matching the reference master composition
const deckCards = [
  {
    id: 'dompi',
    type: 'project',
    projectId: 'proyek-dompi',
    title: 'Dompi',
    tag: 'FINTECH APP',
    src: '/assets/project-dompi.jpg',
    alt: 'Dompi Dompet Pintar',
    posClass: 'card-pos-0',
  },
  {
    id: 'cale',
    type: 'project',
    projectId: 'proyek-cale',
    title: 'Cale',
    tag: 'PRODUCTIVITY',
    src: '/assets/project-cale.jpg',
    alt: 'Cale Calendar & Tasks',
    posClass: 'card-pos-1',
  },
  {
    id: 'hero-estetik',
    type: 'philosophy',
    title: 'Design Studio',
    tag: 'DESIGN · CODE',
    isEstetikCard: true,
    posClass: 'card-pos-2 is-estetik-card',
  },
  {
    id: 'portrait',
    type: 'bio',
    title: 'Azam M. Kafilaya',
    tag: 'AZAM M. KAFILAYA',
    src: '/assets/card-3-portrait.png',
    alt: 'Azam Muda Kafilaya',
    isPortrait: true,
    posClass: 'card-pos-3 is-portrait-card',
  },
  {
    id: 'memora',
    type: 'project',
    projectId: 'proyek-memora',
    title: 'Memora',
    tag: 'PHOTO JOURNAL',
    src: '/assets/project-memora.jpg',
    alt: 'Memora Photo Vault',
    posClass: 'card-pos-4',
  },
  {
    id: 'ereport',
    type: 'project',
    projectId: 'proyek-ereport',
    title: 'E-Report',
    tag: 'CIVIC TECH',
    src: '/assets/project-ereport.jpg',
    alt: 'E-Report Layanan Publik',
    posClass: 'card-pos-5',
  },
]

function CornerMark() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="eye-mark" fill="none">
      {/* Diamond / Rhombus frame */}
      <polygon
        points="18,2 34,18 18,34 2,18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Inner concentric diamond */}
      <polygon
        points="18,8 28,18 18,28 8,18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.55"
      />
      {/* Center dot */}
      <circle cx="18" cy="18" r="2.8" fill="currentColor" />
      {/* Four cardinal tick marks */}
      <line x1="18" y1="2" x2="18" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="30" x2="18" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="18" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="18" x2="34" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CloverEyeMark() {
  return (
    <svg viewBox="0 0 100 100" className="red-card-clover-eye" aria-hidden="true">
      <path
        d="M 50,15 C 60,15 68,22 68,32 C 78,32 85,40 85,50 C 85,60 78,68 68,68 C 68,78 60,85 50,85 C 40,85 32,78 32,68 C 22,68 15,60 15,50 C 15,40 22,32 32,32 C 32,22 40,15 50,15 Z"
        fill="none"
        stroke="#111"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M 30,50 Q 50,33 70,50 Q 50,67 30,50 Z" fill="#111" />
      <circle cx="50" cy="50" r="4.5" fill="#EF4444" />
      <polygon points="50,26 53,30 47,30" fill="#111" />
      <polygon points="50,74 53,70 47,70" fill="#111" />
    </svg>
  )
}

const HERO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O']

function HeroCurvedTitle() {
  const solidRefs = useRef<(HTMLSpanElement | null)[]>([])
  const outlineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    const startTime = performance.now()

    const applyStrand = (
      refs: (HTMLSpanElement | null)[],
      phaseOffset: number,
      tSec: number
    ) => {
      const speed = 1.15
      const step = 0.42
      const radiusY = 23

      for (let i = 0; i < HERO_LETTERS.length; i++) {
        const el = refs[i]
        if (!el) continue

        // Base angle gives the exact S-twist across the 9 letters at t = 0
        const theta = tSec * speed - i * step + phaseOffset
        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)

        const y = -sinT * radiusY
        const scaleY = 0.34 + 0.72 * Math.abs(sinT)
        const scaleX = 1.32 - 0.08 * Math.abs(cosT)
        const skewY = cosT * 14
        const rotateZ = cosT * 5
        const isFront = cosT >= 0

        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, ${isFront ? 14 : -14}px) skewY(${skewY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`
        el.style.zIndex = isFront ? '5' : '2'
        el.style.opacity = isFront ? '1' : '0.86'
      }
    }

    if (prefersReduced) {
      applyStrand(solidRefs.current, Math.PI * 0.65, 0)
      applyStrand(outlineRefs.current, Math.PI * 1.65, 0)
      return
    }

    const animate = (now: number) => {
      const tSec = (now - startTime) / 1000
      applyStrand(solidRefs.current, Math.PI * 0.65, tSec)
      applyStrand(outlineRefs.current, Math.PI * 1.65, tSec)
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div className="hero-curved-svg-wrap hero-kinetic-wrap" aria-label="PORTFOLIO">
      <div className="hero-ribbon-stage" aria-hidden="true">
        {/* Strand 1: Solid Black Twisted 3D Ribbon */}
        <div className="hero-ribbon-strand strand-solid">
          {HERO_LETTERS.map((char, idx) => (
            <span
              key={`solid-${idx}`}
              ref={(el) => {
                solidRefs.current[idx] = el
              }}
              className="hero-ribbon-char"
            >
              {char}
            </span>
          ))}
        </div>

        {/* Strand 2: Outlined Twisted 3D Ribbon (180deg out of phase) */}
        <div className="hero-ribbon-strand strand-outline">
          {HERO_LETTERS.map((char, idx) => (
            <span
              key={`outline-${idx}`}
              ref={(el) => {
                outlineRefs.current[idx] = el
              }}
              className="hero-ribbon-char"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
      <h1 className="sr-only">PORTFOLIO — Azam Muda Kafilaya</h1>
    </div>
  )
}

export default function Page() {
  const [introPhase, setIntroPhase] = useState<'active' | 'exiting' | 'done'>('active')
  const [introProgress, setIntroProgress] = useState(0)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [activeModal, setActiveModal] = useState<ProjectData | CertificateData | 'bio' | 'philosophy' | null>(null)
  const [workTab, setWorkTab] = useState<'projects' | 'certificates'>('projects')
  const [workIdx, setWorkIdx] = useState(0)
  const [viewMode, setViewMode] = useState<'grid' | 'deck'>('grid')
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; title: string } | null>(null)
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false)

  // Drag & Swipe states for horizontal 3D card deck
  const [isDragging, setIsDragging] = useState(false)
  const [dragDeltaX, setDragDeltaX] = useState(0)
  const dragDeltaXRef = useRef(0)
  const dragStartPosRef = useRef<{ x: number; y: number } | null>(null)
  const isDraggingRef = useRef(false)
  const hasDraggedRef = useRef(false)
  const lastWheelTimeRef = useRef(0)

  // Opening Intro Preloader Animation
  useEffect(() => {
    if (introPhase !== 'active') return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setIntroProgress(100)
      setIntroPhase('done')
      return
    }

    const duration = 1450
    const start = performance.now()
    let rafId = 0
    let exitTimer: ReturnType<typeof setTimeout> | undefined

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setIntroProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        exitTimer = setTimeout(() => {
          setIntroPhase('exiting')
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (exitTimer) clearTimeout(exitTimer)
    }
  }, [introPhase])

  useEffect(() => {
    if (introPhase !== 'exiting') return
    const timer = setTimeout(() => setIntroPhase('done'), 760)
    return () => clearTimeout(timer)
  }, [introPhase])

  const handleSkipIntro = () => {
    setIntroProgress(100)
    setIntroPhase('exiting')
  }

  // Esc key and keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null)
          setIsLightboxZoomed(false)
        } else {
          setActiveModal(null)
        }
      } else if (!lightboxImage && !activeModal) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          handlePrevWork()
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          handleNextWork()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxImage, activeModal, workTab, workIdx])

  const currentList = workTab === 'projects' ? projects : certificates
  const activeItem = currentList[workIdx] || currentList[0]

  const handlePrevWork = () => {
    setWorkIdx((prev) => (prev > 0 ? prev - 1 : currentList.length - 1))
  }

  const handleNextWork = () => {
    setWorkIdx((prev) => (prev < currentList.length - 1 ? prev + 1 : 0))
  }

  const handleTabChange = (tab: 'projects' | 'certificates') => {
    setWorkTab(tab)
    setWorkIdx(0)
  }

  // Pointer & Touch Horizontal Drag Handlers (Reliable touch & click separation)
  const handleDeckPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    dragStartPosRef.current = { x: e.clientX, y: e.clientY }
    isDraggingRef.current = true
    hasDraggedRef.current = false
    dragDeltaXRef.current = 0
    setIsDragging(true)
    setDragDeltaX(0)
  }

  const handleDeckPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !dragStartPosRef.current) return
    const dx = e.clientX - dragStartPosRef.current.x
    const dy = e.clientY - dragStartPosRef.current.y
    if (!hasDraggedRef.current && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      hasDraggedRef.current = true
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }
    dragDeltaXRef.current = dx
    setDragDeltaX(dx)
  }

  const handleDeckPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !dragStartPosRef.current) return
    const dx = dragDeltaXRef.current
    const wasDrag = hasDraggedRef.current

    isDraggingRef.current = false
    dragStartPosRef.current = null
    dragDeltaXRef.current = 0
    setIsDragging(false)
    setDragDeltaX(0)

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {
      // Ignore if not captured
    }

    if (wasDrag && Math.abs(dx) >= 28) {
      if (dx < 0) {
        handleNextWork()
      } else {
        handlePrevWork()
      }
    }
  }

  const handleDeckPointerCancel = () => {
    isDraggingRef.current = false
    dragStartPosRef.current = null
    dragDeltaXRef.current = 0
    setIsDragging(false)
    setDragDeltaX(0)
  }

  // Mouse wheel scroll handler (supports horizontal & vertical wheel) with smooth throttle
  const handleDeckWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (Math.abs(delta) < 18) return
    const now = Date.now()
    if (now - lastWheelTimeRef.current < 280) return
    lastWheelTimeRef.current = now
    if (delta > 0) {
      handleNextWork()
    } else {
      handlePrevWork()
    }
  }

  // Tap / click handler for cards: clicking active card opens Detail Modal
  const handleCardSelect = (idx: number, item: ProjectData | CertificateData) => {
    if (hasDraggedRef.current) return

    if (workIdx === idx) {
      setActiveModal(item)
    } else {
      // Bring inactive card to front
      setWorkIdx(idx)
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12 // -6 to 6 deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8 // -4 to 4 deg
    setTilt({ x, y })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHoveredIdx(null)
  }

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleCardClick = (card: typeof deckCards[0]) => {
    if (card.type === 'project' && card.projectId) {
      const proj = projects.find((p) => p.id === card.projectId)
      if (proj) setActiveModal(proj)
    } else if (card.type === 'bio') {
      setActiveModal('bio')
    } else if (card.type === 'philosophy') {
      setActiveModal('philosophy')
    }
  }

  return (
    <main className="portfolio-site" id="top">
      {/* Editorial Opening Curtain */}
      {introPhase !== 'done' && (
        <div
          className={`intro-curtain ${introPhase === 'exiting' ? 'is-exiting' : ''}`}
          role="status"
          aria-live="polite"
          aria-label="Memuat portofolio Azam Muda Kafilaya"
        >
          <div className="intro-grid-marks" aria-hidden="true">
            <span className="intro-cross itl">+</span>
            <span className="intro-cross itr">+</span>
            <span className="intro-cross ibl">+</span>
            <span className="intro-cross ibr">+</span>
          </div>

          <div className="intro-topbar">
            <span className="intro-edition-tag">PORTFOLIO · EDITION 2026</span>
            <button
              type="button"
              className="intro-skip-btn"
              onClick={handleSkipIntro}
            >
              LEWATI ↗
            </button>
          </div>

          <div className="intro-centerpiece">
            <div className="intro-emblem-wrap" aria-hidden="true">
              <CornerMark />
            </div>
            <div className="intro-text-mask">
              <h2 className="intro-brand-name">AZAM MUDA KAFILAYA</h2>
            </div>
            <div className="intro-text-mask">
              <p className="intro-brand-role">SOFTWARE ENGINEER &amp; UI/UX DESIGNER</p>
            </div>
          </div>

          <div className="intro-bottom-bar">
            <div className="intro-progress-track">
              <div
                className="intro-progress-fill"
                style={{ width: `${introProgress}%` }}
              />
            </div>
            <div className="intro-bottom-meta">
              <span className="intro-status-text">
                {introProgress < 100 ? 'MENYIAPKAN PENGALAMAN VISUAL...' : 'SIAP MENJELAJAH'}
              </span>
              <span className="intro-counter">
                {String(introProgress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Landing Stage */}
      <div className="landing-stage">
        {/* Background Coordinate Marks matching reference */}
        <div className="grid-coordinates" aria-hidden="true">
          <span className="coord-cross cross-top-left">+</span>
          <span className="coord-cross cross-top-right">+</span>
          <span className="coord-cross cross-mid-left">+</span>
          <span className="coord-cross cross-mid-center-left">+</span>
          <span className="coord-cross cross-mid-center-right">+</span>
          <span className="coord-cross cross-mid-right">+</span>
        </div>
        <span className="edge-arrow edge-arrow-left" aria-hidden="true">&#9658;</span>
        <span className="edge-arrow edge-arrow-right" aria-hidden="true">&#9668;</span>

        {/* Topline Header */}
        <header className="topline">
          <p className="welcome">
            WELCOME<br />TO MY
          </p>
          <span className="edition">
            SOFTWARE ENGINEER &amp; UI/UX DESIGNER<br />PORTFOLIO — 2026
          </span>
          <div className="mark-wrap" aria-label="Abstract corner mark symbol">
            <CornerMark />
          </div>
        </header>

        {/* Hero Section with Red Block & Curved Typography */}
        <section
          className="hero"
          aria-labelledby="hero-title"
          style={{
            transform: `translate(${tilt.x * -0.5}px, ${tilt.y * -0.4}px)`,
          }}
        >
          <div className="red-block" />
          <HeroCurvedTitle />
          <div className="hero-meta">
            <span>AZAM MUDA KAFILAYA</span>
            <span className="hero-meta-center">+</span>
            <span>SOFTWARE ENGINEER &amp; UI/UX</span>
          </div>
        </section>

        {/* Editorial Single Hero Showcase — Satu Gambar Utama */}
        <section
          className="hero-single-showcase"
          aria-label="Profil dan pengenalan pengembang"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Left Wing — Editorial Introduction */}
          <div className="hero-wing hero-wing-left">
            <div className="wing-header">
              <span className="wing-index">01</span>
              <span className="wing-sep">/</span>
              <span className="wing-label">PROFIL SINGKAT</span>
            </div>
            <p className="hero-pitch-lead">
              Junior Software Engineer &amp; UI/UX Designer yang berfokus membangun aplikasi web modern yang rapi, responsif, dan mudah digunakan—menggabungkan <strong>fondasi kode yang bersih</strong> dengan perhatian kuat pada <strong>pengalaman pengguna</strong>.
            </p>
            <div className="hero-impact-strip" aria-label="Ringkasan pencapaian">
              <div className="hero-impact-item">
                <strong>04+</strong>
                <span>WEB PROJECTS</span>
              </div>
              <div className="hero-impact-divider" />
              <div className="hero-impact-item">
                <strong>05</strong>
                <span>CERTIFICATIONS</span>
              </div>
              <div className="hero-impact-divider" />
              <div className="hero-impact-item">
                <strong>TRPL</strong>
                <span>POLYTECHNIC</span>
              </div>
            </div>
            <div className="hero-action-row">
              <a href="#karya" className="hero-btn-pill hero-btn-primary">
                <span>LIHAT KARYA</span>
                <span className="hero-btn-arrow" aria-hidden="true">↓</span>
              </a>
              <a href="#tentang" className="hero-btn-pill hero-btn-secondary">
                <span>TENTANG SAYA</span>
              </a>
            </div>
          </div>

          {/* Center: The Single Editorial Portrait Card (Satu Gambar Utama) */}
          <div className="hero-center-card-wrap">
            <div
              className="hero-single-card"
              style={{
                transform: `rotateY(${tilt.x * 0.75}deg) rotateX(${tilt.y * 0.75}deg)`,
              }}
              onClick={() => setActiveModal('bio')}
              role="button"
              tabIndex={0}
              aria-label="Buka profil lengkap Azam Muda Kafilaya"
            >
              {/* Card Topline Status */}
              <div className="hero-card-topbar">
                <span className="hero-status-pill">
                  <span className="hero-status-dot" />
                  AVAILABLE FOR HIRE
                </span>
                <span className="hero-card-edition">2026</span>
              </div>

              {/* Single Image: Sharp Portrait */}
              <div className="hero-portrait-stage">
                <img
                  src="/assets/card-3-portrait.png"
                  alt="Azam Muda Kafilaya — Software Engineer & UI/UX Designer"
                  className="hero-single-img"
                />
                <div className="hero-portrait-glow" />
              </div>

              {/* Card Bottom Identity */}
              <div className="hero-card-bottombar">
                <div className="hero-card-titles">
                  <span className="hero-card-name">AZAM MUDA KAFILAYA</span>
                  <span className="hero-card-role">SOFTWARE ENG · UI/UX</span>
                </div>
                <span className="hero-card-inspect-tag">BIO ↗</span>
              </div>
            </div>

            {/* Circular Rotating "ME" Dial Element */}
            <div
              className="bottom-me-dial-wrap hero-dial-positioned"
              onClick={(e) => {
                e.stopPropagation()
                const el = document.getElementById('tentang')
                el?.scrollIntoView({ behavior: 'smooth' })
              }}
              role="button"
              tabIndex={0}
              aria-label="Gulir ke bagian Tentang Saya"
            >
              <div className="me-dial-indicator">
                <span className="me-dial-arrow">&#9650;</span>
                <span className="me-dial-text">ME</span>
              </div>
              <svg className="me-dial-svg-circle" viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path
                    id="me-dial-path"
                    d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                  />
                </defs>
                <text>
                  <textPath href="#me-dial-path">
                    PORTFOLIO • ME • 2026 • PORTFOLIO • AZAM MUDA KAFILAYA • 
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

          {/* Right Wing — Core Focus & Credentials */}
          <div className="hero-wing hero-wing-right">
            <div className="wing-header">
              <span className="wing-label">KEAHLIAN UTAMA</span>
              <span className="wing-sep">/</span>
              <span className="wing-index">SPEC</span>
            </div>
            <ul className="hero-spec-list">
              <li>
                <span className="spec-bullet">+</span>
                <span>Modern Frontend Web (Next.js, React &amp; Tailwind CSS)</span>
              </li>
              <li>
                <span className="spec-bullet">+</span>
                <span>Clean &amp; Type-Safe Code (JavaScript &amp; TypeScript)</span>
              </li>
              <li>
                <span className="spec-bullet">+</span>
                <span>REST API Integration &amp; Full-Stack Fundamentals</span>
              </li>
              <li>
                <span className="spec-bullet">+</span>
                <span>UI/UX Interface Design &amp; Responsive Layouts</span>
              </li>
            </ul>
            <div className="hero-wing-meta-card">
              <span className="meta-pin-dot" aria-hidden="true" />
              <div className="hero-wing-meta-text">
                <strong>BOGOR, INDONESIA</strong>
                <p>Politeknik IDN — TRPL</p>
              </div>
              <a href="#kontak" className="hero-meta-cta" title="Hubungi saya">
                KONTAK ↗
              </a>
            </div>
          </div>
        </section>

        {/* Signature Studio Marquee Strip */}
        <div className="hero-marquee-strip" aria-hidden="true">
          <div className="hero-marquee-track">
            <span>NEXT.JS &amp; REACT</span>
            <span className="marquee-dot">✦</span>
            <span>TYPESCRIPT ARCHITECTURE</span>
            <span className="marquee-dot">✦</span>
            <span>UI/UX DESIGN SYSTEMS</span>
            <span className="marquee-dot">✦</span>
            <span>FULL-STACK ENGINEERING</span>
            <span className="marquee-dot">✦</span>
            <span>FLUTTER &amp; RUST</span>
            <span className="marquee-dot">✦</span>
            <span>NEXT.JS &amp; REACT</span>
            <span className="marquee-dot">✦</span>
            <span>TYPESCRIPT ARCHITECTURE</span>
            <span className="marquee-dot">✦</span>
            <span>UI/UX DESIGN SYSTEMS</span>
            <span className="marquee-dot">✦</span>
            <span>FULL-STACK ENGINEERING</span>
            <span className="marquee-dot">✦</span>
            <span>FLUTTER &amp; RUST</span>
            <span className="marquee-dot">✦</span>
          </div>
        </div>

        {/* Landing Footer Note */}
        <footer className="bottom-note">
          <a href="#tentang">GULIR UNTUK MENGENAL SAYA ↓</a>
          <span>BERBASIS DI BOGOR, INDONESIA · TERBUKA UNTUK KOLABORASI</span>
          <span>© 2026</span>
        </footer>
      </div>

      {/* 01 / Tentang Saya */}
      <section className="content-section about-section" id="tentang" aria-labelledby="about-title">
        <div className="section-kicker">
          <span>01 / TENTANG SAYA</span>
          <span>KREATIF · FUNGSIONAL · BERORIENTASI SOLUSI</span>
        </div>
        <div className="about-grid">
          <div>
            <h2 id="about-title">
              IDE BESAR.<br />
              <span>KODE</span> PRESISI.
            </h2>
            <div className="about-copy">
              <p className="about-lede">
                Halo, saya Azam Muda Kafilaya — Software Engineer &amp; UI/UX Designer yang memadukan keindahan visual antarmuka dengan rekayasa perangkat lunak yang tangguh dan presisi.
              </p>
              <p>
                Sebagai mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) di Politeknik IDN, saya fokus merekayasa sistem web modern end-to-end: mulai dari riset kebutuhan pengguna &amp; prototyping desain di Figma, penulisan kode type-safe dengan TypeScript, implementasi frontend modern berbasis Next.js &amp; React, hingga integrasi RESTful API, arsitektur basis data, dan optimasi performa.
              </p>
              <a className="text-link" href="#karya">
                JELAJAHI PROYEK SAYA <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>

          {/* Snapshot Profile Card */}
          <div className="about-profile-card">
            <div className="about-profile-header">
              <div className="about-avatar-frame">
                <img src="/assets/card-3-portrait.png" alt="Azam Muda Kafilaya" />
              </div>
              <div className="about-profile-name">
                <h3>Azam Muda Kafilaya</h3>
                <p>Software Engineer &amp; UI/UX Designer</p>
                <div className="online-pill">
                  <span className="online-dot" />
                  <span>Tersedia untuk Proyek Baru</span>
                </div>
              </div>
            </div>
            <div className="about-profile-body">
              Fokus pada rekayasa perangkat lunak web modern (Next.js, TypeScript, React), arsitektur RESTful API &amp; manajemen database, serta perancangan sistem desain UI/UX yang ergonomis dan berpusat pada pengguna. Berbasis di Bogor, Indonesia.
            </div>
            <div className="about-profile-badges">
              <span className="badge-pill">Software Engineering</span>
              <span className="badge-pill">Full-Stack Next.js</span>
              <span className="badge-pill">TypeScript &amp; REST API</span>
              <span className="badge-pill">UI/UX Design Systems</span>
              <span className="badge-pill">Database &amp; RBAC Auth</span>
            </div>
          </div>
        </div>
        <div className="discipline-row">
          <span>SOFTWARE ENGINEERING</span>
          <span>FULL-STACK WEB ARCHITECTURE</span>
          <span>UI / UX DESIGN SYSTEMS</span>
          <span>REST API &amp; DATA MODELING</span>
        </div>
      </section>

      {/* 02 / Karya Pilihan & Sertifikasi */}
      <section className="content-section work-section" id="karya" aria-labelledby="work-title">
        <div className="section-kicker">
          <span>02 / KARYA &amp; SERTIFIKASI</span>
          <span>REKAYASA SISTEM · ANTARMUKA · KOMPETENSI TERUJI</span>
        </div>

        {/* Section Navigation & Tab Switcher + View Mode */}
        <div className="work-header-control-row">
          <div className="section-heading-row compact-heading">
            <h2 id="work-title">
              PILIHAN<br />
              KARYA<span className="red-period">.</span>
            </h2>
            <p>
              Eksplorasi aplikasi web produksi dan sertifikasi kompetensi rekayasa perangkat lunak modern.
            </p>
          </div>

          <div className="work-controls-cluster">
            {/* Category Tab Switcher */}
            <div className="work-tab-switcher" role="tablist" aria-label="Pilih kategori karya">
              <button
                type="button"
                role="tab"
                aria-selected={workTab === 'projects'}
                className={`work-tab-btn ${workTab === 'projects' ? 'is-active' : ''}`}
                onClick={() => handleTabChange('projects')}
              >
                <span className="tab-icon">💻</span>
                <span>PROYEK WEB ({projects.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workTab === 'certificates'}
                className={`work-tab-btn ${workTab === 'certificates' ? 'is-active' : ''}`}
                onClick={() => handleTabChange('certificates')}
              >
                <span className="tab-icon">📜</span>
                <span>SERTIFIKAT ({certificates.length})</span>
              </button>
            </div>

            {/* Layout View Mode Switcher */}
            <div className="work-view-switcher" role="radiogroup" aria-label="Pilih mode tata letak">
              <button
                type="button"
                className={`work-view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Tampilkan seluruh karya dalam format kisi (Grid)"
              >
                <span className="view-icon">⊞</span>
                <span>GRID</span>
              </button>
              <button
                type="button"
                className={`work-view-btn ${viewMode === 'deck' ? 'is-active' : ''}`}
                onClick={() => setViewMode('deck')}
                title="Tampilkan dalam tumpukan kartu interaktif (3D Stack)"
              >
                <span className="view-icon">◫</span>
                <span>3D STACK</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          /* High-Definition 2-Column Showcase Grid */
          <div className="work-showcase-grid">
            {currentList.map((item, idx) => (
              <article
                key={`${workTab}-${item.id}`}
                style={{ animationDelay: `${idx * 70}ms` }}
                className={`showcase-card ${'credentialId' in item ? 'showcase-card-cert' : 'showcase-card-project'}`}
              >
                {'mockUrl' in item ? (
                  /* Web Project Card */
                  <>
                    <div className="project-mockup-frame">
                      <div className="mockup-browser-bar">
                        <span className="mockup-dot dot-red" />
                        <span className="mockup-dot dot-yellow" />
                        <span className="mockup-dot dot-green" />
                        {item.liveUrl ? (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mockup-address is-live-address"
                            title={`Buka ${item.liveUrl}`}
                          >
                            🔒 {item.mockUrl} ↗
                          </a>
                        ) : (
                          <span className="mockup-address">{item.mockUrl}</span>
                        )}
                        <span className="mockup-year-tag">{item.year}</span>
                      </div>
                      <div
                        className="project-screenshot-wrap"
                        onClick={() => setActiveModal(item)}
                        title={`Lihat detail ${item.title}`}
                      >
                        <img src={item.image} alt={item.alt} />
                        <span className="project-index-badge">{item.index}</span>
                        <span className="project-category-tag">{item.category}</span>
                      </div>
                    </div>

                    <div className="project-details-wrap">
                      <div className="project-header-row">
                        <div>
                          <span className="grid-kicker-tag">PRODUCTION WEB APP</span>
                          <h3
                            className="project-card-title is-clickable-title"
                            onClick={() => setActiveModal(item)}
                            title="Klik untuk melihat detail lengkap proyek"
                          >
                            {item.title}
                          </h3>
                        </div>
                        <span className="project-year-pill">{item.year}</span>
                      </div>
                      <div className="project-tagline">{item.tagline}</div>
                      <p className="project-summary-text">{item.summary}</p>

                      <div className="project-highlights-grid">
                        <div className="highlight-line">
                          <span className="highlight-tag uiux">UI/UX</span>
                          <span>{item.uiUx}</span>
                        </div>
                        <div className="highlight-line">
                          <span className="highlight-tag dev">DEV</span>
                          <span>{item.dev}</span>
                        </div>
                      </div>

                      <div className="project-tech-chips">
                        {item.techStack.map((tech) => (
                          <span key={tech} className="tech-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="grid-card-action-row">
                        <button
                          type="button"
                          className="grid-card-btn grid-btn-primary"
                          onClick={() => setActiveModal(item)}
                        >
                          Detail Lengkap ↗
                        </button>
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="grid-card-btn grid-btn-live"
                            title={`Buka aplikasi live ${item.title}`}
                          >
                            🌐 Buka Live ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  /* Certificate Card */
                  <>
                    <div className="cert-grid-mockup-frame">
                      <div className="cert-grid-topbar">
                        <div className="cert-seal-badge">
                          <span>★</span>
                          <span>SERTIFIKAT KELULUSAN RESMI</span>
                        </div>
                        <span className="cert-grid-cred-code">{item.credentialId}</span>
                        <span className="cert-grid-year">{item.year}</span>
                      </div>
                      <div
                        className="cert-grid-image-wrap"
                        onClick={() => setActiveModal(item)}
                        title={`Lihat detail ${item.title}`}
                      >
                        <img src={item.image} alt={item.alt} />
                        <span className="cert-grid-index-badge">{item.index}</span>
                      </div>
                    </div>

                    <div className="cert-grid-details-wrap">
                      <div className="cert-grid-header-row">
                        <div>
                          <span className="grid-kicker-tag cert-kicker">VERIFIED CREDENTIAL</span>
                          <h3 className="project-card-title">{item.title}</h3>
                        </div>
                        <span className="cert-verified-pill">✓ RESMI</span>
                      </div>
                      <div className="cert-meta-subline">
                        <span>Penerbit: <strong>{item.issuer}</strong></span>
                        <span>•</span>
                        <code>ID: {item.credentialId}</code>
                      </div>
                      <p className="project-summary-text">{item.summary}</p>

                      <div className="cert-skills-chips-grid">
                        {item.skills.map((skill) => (
                          <span key={skill} className="tech-chip cert-tech-chip">
                            ✓ {skill}
                          </span>
                        ))}
                      </div>

                      <div className="grid-card-action-row">
                        <button
                          type="button"
                          className="grid-card-btn grid-btn-primary"
                          onClick={() => setActiveModal(item)}
                        >
                          Detail Sertifikat ↗
                        </button>
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid-card-btn grid-btn-secondary cert-verify-link"
                        >
                          🌐 Verifikasi SantriKoding ↗
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        ) : (
          /* Editorial 2-Column 3D Stack Stage (matching reference layout) */
          <div className="work-editorial-stage">
          {/* Left Column: Index, Title, Narrative & Specs */}
          <div className="work-left-panel">
            <div className="work-left-animated" key={activeItem.id}>
            <div className="work-meta-kicker">
              <span>{workTab === 'projects' ? 'PRODUCTION WEB APPS' : 'VERIFIED CREDENTIALS'}</span>
              <span className="kicker-dot">•</span>
              <span>{workTab === 'projects' ? 'NEXT.JS & TYPESCRIPT' : 'INDUSTRY CERTIFICATION'}</span>
            </div>

            {/* Giant Index Number matching reference "03" */}
            <div className="work-big-index-display">
              <span className="work-index-num">{activeItem.index}</span>
              <span className="work-total-count">/ {String(currentList.length).padStart(2, '0')}</span>
            </div>

            <div className="work-horizontal-divider" />

            {/* Big Bold Headline */}
            <h3 className="work-active-title">{activeItem.title}</h3>

            {/* Category / Subtitle */}
            <div className="work-active-tagline">
              <span className="tagline-badge">{activeItem.category}</span>
              {'issuer' in activeItem && (
                <span className="issuer-badge">● {activeItem.issuer}</span>
              )}
            </div>

            {/* Summary */}
            <p className="work-active-summary">{activeItem.summary}</p>

            {/* Highlight specifications */}
            {'uiUx' in activeItem ? (
              <div className="work-spec-mini-grid">
                <div className="spec-mini-line">
                  <span className="spec-tag uiux">UI/UX</span>
                  <span>{activeItem.uiUx}</span>
                </div>
                <div className="spec-mini-line">
                  <span className="spec-tag dev">DEV</span>
                  <span>{activeItem.dev}</span>
                </div>
              </div>
            ) : (
              <div className="work-cert-meta-box">
                <div className="cert-info-item">
                  <span className="info-lbl">LEMBAGA PENERBIT</span>
                  <strong>{activeItem.issuer}</strong>
                </div>
                <div className="cert-info-item">
                  <span className="info-lbl">ID KREDENSIAL</span>
                  <code>{activeItem.credentialId}</code>
                </div>
                <div className="cert-info-item">
                  <span className="info-lbl">STATUS</span>
                  <span className="verified-pill">✓ TERVERIFIKASI RESMI</span>
                </div>
              </div>
            )}

            {/* Chips */}
            <div className="work-active-chips">
              {'techStack' in activeItem
                ? activeItem.techStack.map((tech) => (
                    <span key={tech} className="work-chip">
                      {tech}
                    </span>
                  ))
                : activeItem.skills.map((skill) => (
                    <span key={skill} className="work-chip cert-chip">
                      {skill}
                    </span>
                  ))}
            </div>

            {/* Action Bar: Clean Unified Buttons */}
            <div className="work-action-toolbar">
              <button
                type="button"
                className="work-inspect-btn work-primary-btn"
                onClick={() => setActiveModal(activeItem)}
                title="Lihat spesifikasi dan detail lengkap"
              >
                <span>{workTab === 'certificates' ? 'DETAIL SERTIFIKAT' : 'DETAIL SPESIFIKASI'}</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </button>

              {'credentialUrl' in activeItem ? (
                <a
                  href={activeItem.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-secondary-btn cert-verify-action"
                  title="Cek verifikasi resmi di SantriKoding.com"
                >
                  <span>🌐 VERIFIKASI RESMI ↗</span>
                </a>
              ) : (
                activeItem.liveUrl && (
                  <a
                    href={activeItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-secondary-btn work-live-action"
                    title={`Kunjungi ${activeItem.liveUrl}`}
                  >
                    <span>🌐 BUKA LIVE APP ↗</span>
                  </a>
                )
              )}
            </div>
            </div>
          </div>

          {/* Right Column: Horizontal 3D Coverflow Stack of Cards */}
          <div className="work-deck-stage">
            <div
              className={`work-3d-deck ${isDragging ? 'is-user-dragging' : ''}`}
              aria-label="Koleksi kartu 3D interaktif — geser ke samping untuk beralih"
              onPointerDown={handleDeckPointerDown}
              onPointerMove={handleDeckPointerMove}
              onPointerUp={handleDeckPointerUp}
              onPointerCancel={handleDeckPointerCancel}
              onWheel={handleDeckWheel}
              style={{
                cursor: isDragging ? 'grabbing' : 'grab',
                transform: isDragging ? `translateX(${dragDeltaX * 0.45}px)` : undefined,
                transition: isDragging ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {currentList.map((item, idx) => {
                // Calculate distance relative to active item with circular wrap
                let diff = idx - workIdx
                const half = currentList.length / 2
                if (diff > half) diff -= currentList.length
                if (diff < -half) diff += currentList.length

                let posClass = 'deck-pos-center'
                if (diff === -1) posClass = 'deck-pos-left-1'
                else if (diff <= -2) posClass = 'deck-pos-left-2'
                else if (diff === 1) posClass = 'deck-pos-right-1'
                else if (diff >= 2) posClass = 'deck-pos-right-2'

                const isActive = diff === 0

                return (
                  <div
                    key={item.id}
                    className={`deck-3d-card ${posClass} ${isActive ? 'is-center-active' : ''}`}
                    onClick={() => handleCardSelect(idx, item)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih ${item.title}`}
                  >
                    {'mockUrl' in item ? (
                      /* Clean Full-Bleed Project Showcase Card */
                      <div className="deck-card-project-frame">
                        <div className="deck-screenshot-box">
                          <img
                            src={item.image}
                            alt={item.alt}
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                          />
                          <span className="deck-pill-tag">
                            {item.index} · {item.category}
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Full-Bleed Uncropped Certificate Card */
                      <div className="deck-card-cert-frame deck-card-cert-clean">
                        <div className="deck-screenshot-box cert-screenshot-box">
                          <img
                            src={item.image}
                            alt={item.alt}
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Horizontal Gesture Indicator & Bottom Pips */}
            <div className="deck-gesture-bar">
              <span className="deck-gesture-pill">
                ↔ Geser kartu ke kiri/kanan atau klik untuk beralih
              </span>
              <div className="deck-bottom-pips" aria-label="Navigasi indikator karya">
                {currentList.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`rail-pip ${workIdx === i ? 'is-active' : ''}`}
                    onClick={() => setWorkIdx(i)}
                    aria-label={`Ke ${item.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        )}
      </section>

      {/* 03 / Perjalanan */}
      <section className="content-section journey-section" id="perjalanan" aria-labelledby="journey-title">
        <div className="section-kicker">
          <span>03 / PERJALANAN &amp; PENDIDIKAN</span>
          <span>LANGKAH DEMI LANGKAH MENUJU KUALITAS</span>
        </div>
        <div className="journey-layout">
          <div>
            <h2 id="journey-title">
              TERUS<br />
              <span>BERKEMBANG.</span>
            </h2>
            <p className="journey-intro">
              Perjalanan akademis dan eksplorasi teknologi yang membentuk cara pandang saya dalam memecahkan masalah, memahami pengguna, dan merancang perangkat lunak terpercaya.
            </p>
          </div>
          <ol className="timeline">
            {educationJourney.map((item) => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.institution}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 / Kontak & Kolaborasi (CTA) */}
      <section className="contact-section" id="kontak" aria-labelledby="contact-title">
        <div className="section-kicker">
          <span>04 / PUNYA IDE?</span>
          <span>TERBUKA UNTUK PROYEK &amp; KERJASAMA BARU</span>
        </div>
        <h2 id="contact-title">
          MARI BUAT<br />
          SESUATU <span>BERMAKNA.</span>
        </h2>
        <p className="contact-lead">
          Tertarik mengembangkan aplikasi web inovatif, mendesain antarmuka UI/UX yang memikat, atau membutuhkan partner rekayasa perangkat lunak untuk ide Anda?
        </p>
        <div className="contact-actions">
          <a
            className="contact-link"
            href="mailto:azamuda04@gmail.com?subject=Kolaborasi%20Proyek%20Web%20%26%20UI%2FUX&body=Halo%20Azam%2C%0A%0ASaya%20tertarik%20untuk%20berdiskusi%20mengenai%20proyek%20aplikasi%20web%20%2F%20UI%2FUX.%20Mari%20jadwalkan%20waktu%20untuk%20berbicara."
            aria-label="Kirim email ke azamuda04@gmail.com"
          >
            HUBUNGI SAYA VIA EMAIL <span aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-secondary-btn contact-wa-btn"
            href="https://wa.me/6282352639478?text=Halo%20Azam%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20proyek%20atau%20kolaborasi."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi via WhatsApp 082352639478"
          >
            HUBUNGI VIA WHATSAPP <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="contact-secondary-btn"
            onClick={scrollToTop}
            aria-label="Kembali ke bagian paling atas halaman"
          >
            KEMBALI KE ATAS ↑
          </button>
        </div>
        <div className="contact-foot">
          <span>AZAM MUDA KAFILAYA — SOFTWARE ENGINEER &amp; UI/UX DESIGNER</span>
          <span>BOGOR, INDONESIA</span>
        </div>
      </section>

      {/* Interactive Detail Modal / Drawer */}
      {activeModal && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            {activeModal === 'bio' ? (
              <>
                <div className="modal-header">
                  <div>
                    <h3>Azam Muda Kafilaya</h3>
                    <span className="modal-header-tag">SOFTWARE ENGINEER &amp; UI/UX</span>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setActiveModal(null)}
                    aria-label="Tutup modal"
                  >
                    ✕
                  </button>
                </div>
                <div className="modal-body">
                  <div className="modal-meta-grid">
                    <div className="modal-image-wrap">
                      <img src="/assets/card-3-portrait.png" alt="Azam Muda Kafilaya" />
                    </div>
                    <div className="modal-desc-text">
                      <p><strong>Pendidikan Terkini:</strong> Politeknik IDN — Jurusan TRPL (Teknologi Rekayasa Perangkat Lunak).</p>
                      <p><strong>Domisili:</strong> Bogor, Indonesia.</p>
                      <p><strong>Spesialisasi:</strong> Software Engineering, Full-Stack Next.js &amp; TypeScript, RESTful API Architecture, UI/UX Design System, Database &amp; RBAC Auth.</p>
                      <p>Berfokus merekayasa sistem perangkat lunak yang andal, aman, dan efisien dengan antarmuka yang memberikan pengalaman pengguna terbaik.</p>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="modal-action-btn modal-btn-secondary"
                    onClick={() => setActiveModal(null)}
                  >
                    Tutup
                  </button>
                  <a
                    href="#tentang"
                    className="modal-action-btn modal-btn-primary"
                    onClick={() => setActiveModal(null)}
                  >
                    Lihat Profil Lengkap ↓
                  </a>
                </div>
              </>
            ) : activeModal === 'philosophy' ? (
              <>
                <div className="modal-header">
                  <div>
                    <h3>Filosofi Desain &amp; Kode</h3>
                    <span className="modal-header-tag">CREATIVE CORE</span>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setActiveModal(null)}
                    aria-label="Tutup modal"
                  >
                    ✕
                  </button>
                </div>
                <div className="modal-body">
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ width: '120px', margin: '0 auto 16px' }}>
                      <CloverEyeMark />
                    </div>
                    <h4 style={{ margin: '0 0 10px', fontSize: '20px', fontWeight: 800 }}>
                      Desain dengan Rasa Ingin Tahu, Bangun dengan Presisi.
                    </h4>
                    <p className="modal-desc-text" style={{ maxWidth: '520px', margin: '0 auto' }}>
                      Simbol mata dalam kelopak melambangkan kewaspadaan terhadap detail antarmuka, empati mendalam pada pengguna, serta konsistensi dalam mengejar keunggulan rekayasa perangkat lunak.
                    </p>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="modal-action-btn modal-btn-primary"
                    onClick={() => setActiveModal(null)}
                  >
                    Tutup
                  </button>
                </div>
              </>
            ) : 'issuer' in activeModal ? (
              <>
                <div className="modal-header">
                  <div>
                    <h3>{activeModal.title}</h3>
                    <span className="modal-header-tag cert-modal-tag">{activeModal.category}</span>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setActiveModal(null)}
                    aria-label="Tutup modal"
                  >
                    ✕
                  </button>
                </div>
                <div className="modal-body">
                  {/* Real Certificate Image Display with Zoom */}
                  <div className="modal-image-wrap modal-cert-image-frame">
                    <img src={activeModal.image} alt={activeModal.alt} />
                  </div>
                  <div className="modal-cert-banner">
                    <div className="cert-modal-seal">
                      <span>★</span>
                      <span>VERIFIED OFFICIAL CREDENTIAL — SANTRIKODING.COM</span>
                    </div>
                    <div className="cert-modal-meta-row">
                      <div>
                        <span className="cert-modal-sub">LEMBAGA PENERBIT</span>
                        <h4 style={{ margin: '3px 0 0', fontSize: '14px', fontWeight: 800 }}>{activeModal.issuer}</h4>
                      </div>
                      <div>
                        <span className="cert-modal-sub">ID KREDENSIAL</span>
                        <code style={{ display: 'block', marginTop: '3px', color: 'var(--signal)' }}>{activeModal.credentialId}</code>
                      </div>
                      <div>
                        <span className="cert-modal-sub">TAHUN</span>
                        <strong style={{ display: 'block', marginTop: '3px' }}>{activeModal.year}</strong>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--signal)', fontSize: '13px', fontWeight: 800 }}>
                      {activeModal.tagline}
                    </h4>
                    <p className="modal-desc-text">{activeModal.summary}</p>
                  </div>
                  <div>
                    <h5 style={{ margin: '0 0 8px', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                      Kompetensi &amp; Keahlian Teruji:
                    </h5>
                    <div className="project-tech-chips">
                      {activeModal.skills.map((skill) => (
                        <span key={skill} className="tech-chip cert-tech-chip">
                          ✓ {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <a
                    href={activeModal.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn modal-btn-primary"
                  >
                    Cek Verifikasi di SantriKoding ↗
                  </a>
                  <button
                    type="button"
                    className="modal-action-btn modal-btn-secondary"
                    onClick={() => setActiveModal(null)}
                  >
                    Tutup
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="modal-header modal-header-sticky">
                  <div className="modal-title-group">
                    <div className="modal-badge-row">
                      <span className="modal-index-badge">{activeModal.index}</span>
                      <span className="modal-header-tag">{activeModal.category}</span>
                      <span className="modal-year-badge">{activeModal.year}</span>
                      {activeModal.liveUrl && (
                        <span className="modal-live-pill">
                          <span className="live-dot" /> LIVE PRODUCTION
                        </span>
                      )}
                    </div>
                    <h3>{activeModal.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setActiveModal(null)}
                    aria-label="Tutup modal"
                  >
                    ✕
                  </button>
                </div>
                <div className="modal-body modal-spec-body">
                  {/* Browser Preview Frame */}
                  <div className="modal-browser-showcase">
                    <div className="mockup-browser-bar">
                      <span className="mockup-dot dot-red" />
                      <span className="mockup-dot dot-yellow" />
                      <span className="mockup-dot dot-green" />
                      {activeModal.liveUrl ? (
                        <a
                          href={activeModal.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mockup-address is-live-address"
                          title={`Buka ${activeModal.liveUrl}`}
                        >
                          🔒 {activeModal.mockUrl} ↗
                        </a>
                      ) : (
                        <span className="mockup-address">{activeModal.mockUrl}</span>
                      )}
                      <span className="mockup-year-tag">{activeModal.year}</span>
                    </div>
                    <div className="modal-image-wrap modal-project-stage">
                      <img src={activeModal.image} alt={activeModal.alt} />
                    </div>
                  </div>

                  {/* Executive Overview */}
                  <div className="modal-overview-card">
                    <span className="modal-section-eyebrow">RINGKASAN PROYEK</span>
                    <h4 className="modal-tagline-heading">{activeModal.tagline}</h4>
                    <p className="modal-desc-text">{activeModal.summary}</p>
                  </div>

                  {/* 2-Column UI/UX & Engineering Spec Cards */}
                  <div className="modal-spec-cards">
                    <div className="modal-spec-card spec-card-uiux">
                      <div className="spec-card-head">
                        <span className="highlight-tag uiux">UI/UX DESIGN</span>
                        <span className="spec-card-icon" aria-hidden="true">✦</span>
                      </div>
                      <p>{activeModal.uiUx}</p>
                    </div>
                    <div className="modal-spec-card spec-card-dev">
                      <div className="spec-card-head">
                        <span className="highlight-tag dev">ENGINEERING</span>
                        <span className="spec-card-icon" aria-hidden="true">⚙</span>
                      </div>
                      <p>{activeModal.dev}</p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="modal-tech-block">
                    <span className="modal-section-eyebrow">TEKNOLOGI &amp; ARSITEKTUR</span>
                    <div className="project-tech-chips modal-chips-clean">
                      {activeModal.techStack.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="modal-footer modal-footer-sticky">
                  <button
                    type="button"
                    className="modal-action-btn modal-btn-secondary"
                    onClick={() => setActiveModal(null)}
                  >
                    Tutup
                  </button>
                  {activeModal.liveUrl ? (
                    <a
                      href={activeModal.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-action-btn modal-btn-primary modal-btn-live"
                    >
                      🌐 Buka Live Website ↗
                    </a>
                  ) : (
                    <a
                      href={`#${activeModal.id}`}
                      className="modal-action-btn modal-btn-primary"
                      onClick={() => setActiveModal(null)}
                    >
                      Lihat di Karya Pilihan ↓
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Lightbox / Fullscreen High-Resolution Inspector */}
      {lightboxImage && (
        <div
          className="lightbox-backdrop"
          onClick={() => {
            setLightboxImage(null)
            setIsLightboxZoomed(false)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Penampil Gambar Resolusi Penuh"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <div className="lightbox-header-info">
                <span className="lightbox-badge">HIGH RESOLUTION INSPECTION</span>
                <h4 className="lightbox-title">{lightboxImage.title}</h4>
              </div>
              <div className="lightbox-actions">
                <button
                  type="button"
                  className={`lightbox-action-btn ${isLightboxZoomed ? 'lightbox-zoom-active' : 'lightbox-zoom-toggle'}`}
                  onClick={() => setIsLightboxZoomed(!isLightboxZoomed)}
                  title="Perbesar 100% untuk membaca detail teks sertifikat/karya"
                >
                  {isLightboxZoomed ? '🔍 Tampilan Fit' : '🔍 Perbesar 100% (HD)'}
                </button>
                <a
                  href={lightboxImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightbox-action-btn lightbox-newtab-btn"
                  title="Buka file asli di tab browser terpisah"
                >
                  Buka File Asli ↗
                </a>
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={() => {
                    setLightboxImage(null)
                    setIsLightboxZoomed(false)
                  }}
                  aria-label="Tutup penampil gambar"
                >
                  ✕
                </button>
              </div>
            </div>
            <div
              className={`lightbox-image-stage ${isLightboxZoomed ? 'is-zoomed-stage' : ''}`}
              onClick={() => setIsLightboxZoomed(!isLightboxZoomed)}
              title={isLightboxZoomed ? 'Klik untuk mengecilkan (Fit)' : 'Klik untuk memperbesar 100%'}
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className={isLightboxZoomed ? 'lightbox-img-zoomed' : 'lightbox-img-fit'}
              />
            </div>
            <div className="lightbox-footer">
              <span className="lightbox-tip">
                💡 {isLightboxZoomed ? 'Mode Kaca Pembesar aktif. Geser untuk membaca teks sertifikat/dashboard.' : 'Ketuk/klik gambar untuk zoom 100% atau klik "Buka File Asli ↗" untuk melihat dokumen di tab terpisah.'}
              </span>
              <button
                type="button"
                className="lightbox-close-text-btn"
                onClick={() => {
                  setLightboxImage(null)
                  setIsLightboxZoomed(false)
                }}
              >
                Tutup (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
