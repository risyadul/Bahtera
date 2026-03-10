# Bahtera Menuju Surga — Web Development Plan

> Blueprint interaktif visi-misi pernikahan  
> Stack: **Next.js 14 (App Router) + Tailwind CSS v3 + Framer Motion**

---

## Daftar Isi

1. [Overview & Tujuan](#1-overview--tujuan)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [File Structure](#3-file-structure)
4. [Design Tokens](#4-design-tokens)
5. [Halaman & Routing](#5-halaman--routing)
6. [Section Breakdown & Wireframe](#6-section-breakdown--wireframe)
7. [Komponen](#7-komponen)
8. [Animasi Spec](#8-animasi-spec)
9. [Data Layer](#9-data-layer)
10. [Responsive Breakpoints](#10-responsive-breakpoints)
11. [Task Breakdown](#11-task-breakdown)

---

## 1. Overview & Tujuan

| Atribut | Detail |
|---|---|
| **Nama Proyek** | Bahtera Menuju Surga |
| **Tujuan** | Website interaktif untuk mempresentasikan visi-misi pernikahan kepada calon pasangan |
| **Audiens** | 1 orang — calon pasangan perempuan, dibuka di laptop/HP |
| **Vibe** | Elegan · Serius · Hangat — seperti "senja di lautan" |
| **Tema Warna** | Ocean Navy + Warm Gold |

---

## 2. Tech Stack & Dependencies

### Core
```bash
npx create-next-app@latest bahtera --typescript --tailwind --app
```

### Dependencies yang perlu di-install
```bash
# Animasi
npm install framer-motion

# Ocean particle / wave animation
npm install @tsparticles/react @tsparticles/engine @tsparticles/slim

# Font loader (Google Fonts via next/font)
# → Sudah built-in di Next.js, tidak perlu install tambahan

# Smooth scroll
npm install lenis

# Icon (opsional, untuk chevron dll)
npm install lucide-react
```

### `next.config.js`
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tidak ada config khusus yang dibutuhkan
};
module.exports = nextConfig;
```

---

## 3. File Structure

```
bahtera/
├── app/
│   ├── layout.tsx              ← Root layout (font, metadata, cursor)
│   ├── page.tsx                ← Home page (assembly semua section)
│   └── globals.css             ← Base styles + Tailwind directives
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          ← Fixed nav dengan scroll-aware styling
│   │   ├── CustomCursor.tsx    ← Custom cursor (dot + ring)
│   │   └── ProgressBar.tsx     ← Scroll progress bar (top)
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx     ← Full-screen hero dengan moon + waves
│   │   ├── IntroSection.tsx    ← "Mengapa Bahtera?" + analogi box
│   │   ├── VisiMisiSection.tsx ← Tab Visi 1/2/3 + accordion misi
│   │   ├── PetaSection.tsx     ← Peta pelayaran — 3 card ringkasan
│   │   └── ClosingSection.tsx  ← Mitsaqan Ghaliza + penutup
│   │
│   ├── ui/
│   │   ├── MisiCard.tsx        ← Accordion card per misi
│   │   ├── VisiTab.tsx         ← Tab button Visi 1/2/3
│   │   ├── AnalogiBox.tsx      ← Box analogi bahtera
│   │   ├── PetaCard.tsx        ← Card ringkasan peta pelayaran
│   │   ├── SectionTag.tsx      ← Label kecil atas section title
│   │   └── RevealWrapper.tsx   ← Wrapper scroll-reveal (Framer Motion)
│   │
│   └── canvas/
│       ├── OceanCanvas.tsx     ← Canvas animasi gelombang laut (utama)
│       ├── ParticleField.tsx   ← Partikel bintang / foam laut
│       └── MoonGlow.tsx        ← Efek cahaya bulan di hero
│
├── lib/
│   └── data.ts                 ← Semua konten visi-misi (single source of truth)
│
├── hooks/
│   ├── useScrollProgress.ts    ← Hook untuk progress bar
│   └── useSmoothScroll.ts      ← Hook untuk Lenis smooth scroll
│
├── types/
│   └── index.ts                ← TypeScript types (Visi, Misi, dll)
│
└── public/
    └── (tidak ada aset statis yang dibutuhkan)
```

---

## 4. Design Tokens

Definisikan semua token di `tailwind.config.ts`:

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Ocean Palette — "Senja di Lautan"
        abyss:   '#090f1c',   // background terdalam
        deep:    '#0d2240',   // panel gelap
        mid:     '#0f3460',   // ocean mid
        surface: '#1a5276',   // permukaan laut
        // Gold & Warm
        gold:    '#c9933a',   // aksen utama
        amber:   '#e8b86d',   // aksen lembut
        cream:   '#faf0dc',   // teks utama
        sand:    '#f2dfb3',   // teks sekunder
        // Cool Tones
        foam:    '#c8e6e8',   // aksen sejuk
        muted:   '#7fb3c8',   // teks tersier
        dim:     '#a8c4d4',   // teks sangat redup
        // Accent
        coral:   '#e8856a',   // Visi 3 accent
        rose:    '#d4768a',   // Visi 2 rose accent
      },
      fontFamily: {
        display:  ['var(--font-cormorant)', 'Georgia', 'serif'],
        heading:  ['var(--font-cinzel)', 'serif'],
        body:     ['var(--font-lato)', 'sans-serif'],
      },
      fontSize: {
        // Fluid type scale
        'hero':    ['clamp(72px, 12vw, 130px)', { lineHeight: '1' }],
        'hero-sub':['clamp(36px, 6vw, 68px)',   { lineHeight: '1.1' }],
        'title':   ['clamp(36px, 5vw, 58px)',   { lineHeight: '1.15' }],
        'visi-h':  ['38px',  { lineHeight: '1.2' }],
        'misi-h':  ['22px',  { lineHeight: '1.3' }],
      },
      animation: {
        'moon-float':    'moonFloat 8s ease-in-out infinite',
        'twinkle':       'twinkle 3s ease-in-out infinite',
        'scroll-line':   'scrollLine 2s ease-in-out infinite',
        'anchor-bob':    'anchorBob 4s ease-in-out infinite',
        'compass-spin':  'spin 60s linear infinite',
        'wave-drift':    'waveDrift 12s ease-in-out infinite',
      },
      keyframes: {
        moonFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.1' },
          '50%':      { opacity: '0.8' },
        },
        scrollLine: {
          '0%':   { transform: 'scaleY(0)', transformOrigin: 'top', opacity: '1' },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'top', opacity: '0' },
        },
        anchorBob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        waveDrift: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%':      { transform: 'translateX(-30px)' },
        },
      },
      boxShadow: {
        'moon':   '0 0 80px 40px rgba(232,184,109,0.25), 0 0 200px 80px rgba(201,147,58,0.1)',
        'gold':   '0 0 40px rgba(201,147,58,0.4)',
        'card':   '0 20px 60px rgba(0,0,0,0.4)',
      },
      backdropBlur: {
        'nav': '16px',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 5. Halaman & Routing

Website ini **single-page** (SPA feel). Semua konten ada di `app/page.tsx`.

```tsx
// app/page.tsx
import HeroSection     from '@/components/sections/HeroSection'
import IntroSection    from '@/components/sections/IntroSection'
import VisiMisiSection from '@/components/sections/VisiMisiSection'
import PetaSection     from '@/components/sections/PetaSection'
import ClosingSection  from '@/components/sections/ClosingSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <VisiMisiSection />
      <PetaSection />
      <ClosingSection />
    </main>
  )
}
```

### Anchor Links (Nav)
| Label | Anchor |
|---|---|
| Pendahuluan | `#intro` |
| Visi & Misi | `#visi` |
| Peta | `#peta` |
| Penutup | `#closing` |

---

## 6. Section Breakdown & Wireframe

### 6.1 Hero Section

```
┌─────────────────────────────────────────────────────────┐
│                    [NAVBAR fixed]                        │
│                                                          │
│              ✦ CATATAN NAKHODA ✦                        │ ← font: Cinzel, 11px, tracking-[5px], amber
│                                                          │
│                  B a h t e r a                           │ ← font: Cormorant 300, clamp(72px→130px), cream
│              Menuju Surga                                │ ← font: Cormorant italic, clamp(36px→68px), gold
│                                                          │
│           Blueprint Pernikahan Kita                      │ ← Lato, 13px, tracking-[3px], muted, uppercase
│         ─────────────────────────                        │ ← gradient line: transparent→gold→transparent
│   Ini bukan sekadar dokumen. Ini adalah undangan         │ ← Cormorant italic, 18px, sand
│   untuk berlayar bersama — menuju satu pelabuhan         │
│   yang sama.                                             │
│                                                          │
│      ┌──────┬───────────────┬──────┬──────────────┐     │
│      │  3   │      │   14   │  │   │    1         │     │ ← stat badges
│      │ VISI │      │  MISI  │  │   │  TUJUAN      │     │
│      └──────┴───────────────┴──────┴──────────────┘     │
│                                                          │
│                    SCROLL ↓                              │ ← animated line
│                                                          │
│  ░░░░░░░░░░░░ [OceanCanvas bg] ░░░░░░░░░░░░░░░░░░░░░░   │ ← canvas behind everything
│  ✦ ✦  ✦    ✦   ✦  [Stars]   ✦    ✦  ✦    ✦  ✦        │
│                   [MoonGlow]                             │ ← positioned absolute, top: 10%
└─────────────────────────────────────────────────────────┘
```

**Layer order (z-index):**
- z-0: `OceanCanvas` (fixed, full screen)
- z-0: `ParticleField` / stars (fixed)
- z-1: Section content
- z-100: `Navbar`
- z-200: `ProgressBar`
- z-9999: `CustomCursor`

---

### 6.2 Intro Section

```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  PENDAHULUAN ─────                                       │ ← SectionTag
│  Mengapa Bahtera?                                        │ ← section-title, "Mengapa" italic gold
│                                                          │
│  ┌──────────────────────┬──────────────────────────┐    │
│  │                      │  ┌──────────────────────┐│    │
│  │  Banyak orang        │  │  ANALOGI BAHTERA     ││    │
│  │  menikah — tapi      │  │  ─────────────────   ││    │
│  │  tidak semua tahu    │  │  [V1] Kompas         ││    │
│  │  ke mana mereka      │  │       Arah bahtera   ││    │
│  │  berlayar...         │  │  [V2] Kabin          ││    │
│  │                      │  │       Kondisi        ││    │
│  │  Dokumen ini adalah  │  │       internal       ││    │
│  │  peta pelayaran      │  │  [V3] Mesin          ││    │
│  │  kita...             │  │       Penggerak      ││    │
│  │                      │  └──────────────────────┘│    │
│  └──────────────────────┴──────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

**Grid:** `grid-cols-2 gap-20` di desktop, `grid-cols-1` di mobile

---

### 6.3 Visi & Misi Section

```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  DETAIL ─────                                            │
│  Visi & Misi                                             │
│                                                          │
│  [VISI 1 — KOMPAS] [VISI 2 — KABIN] [VISI 3 — MESIN]   │ ← VisiTab (aktif: bg-gold text-abyss)
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  PANEL AKTIF                                       │ │
│  │  ┌──────────────────┬──────────────────────────┐  │ │
│  │  │ VISI 1 —         │  "quote/deskripsi singkat│  │ │
│  │  │ KOMPAS UTAMA     │  dalam italic..."         │  │ │
│  │  │                  │                           │  │ │
│  │  │ Ibadah           │                           │  │ │
│  │  │ Terpanjang...    │                           │  │ │
│  │  │                  │                           │  │ │
│  │  │ [Dimensi         │                           │  │ │
│  │  │  Spiritual]      │                           │  │ │
│  │  └──────────────────┴──────────────────────────┘  │ │
│  │                                                    │ │
│  │  ┌────────────────────────────────────────────┐   │ │
│  │  │ 01  ✦  Rujukan Utama              [▼]      │   │ ← MisiCard (closed)
│  │  └────────────────────────────────────────────┘   │ │
│  │  ┌────────────────────────────────────────────┐   │ │
│  │  │ 02  ◉  Edukasi Berkelanjutan      [▲]      │   │ ← MisiCard (open)
│  │  │    │ Berkomitmen untuk terus belajar...    │   │ │
│  │  └────────────────────────────────────────────┘   │ │
│  │  ...dst                                            │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

### 6.4 Peta Pelayaran Section

```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  GAMBARAN BESAR ─────                                    │
│  Peta Pelayaran                                          │
│                                                          │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │              │ │              │ │              │     │
│  │ ✦ VISI 1    │ │ ◈ VISI 2    │ │ ◉ VISI 3    │     │
│  │ ─────────── │ │ ─────────── │ │ ─────────── │     │
│  │ Ibadah      │ │ Sakinah,    │ │ Support     │     │
│  │ Terpanjang  │ │ Mawaddah,   │ │ System Visi │     │
│  │ → Surga-Nya │ │ wa Rahmah   │ │ Hidup       │     │
│  │             │ │             │ │             │     │
│  │ Dim.Spiritual│ │ Dim.Emosional│ │ Dim.Tumbuh │     │
│  │ 4 Misi      │ │ 6 Misi      │ │ 4 Misi      │     │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
│   border-top:gold  border-top:foam  border-top:coral     │
└─────────────────────────────────────────────────────────┘
```

---

### 6.5 Closing Section

```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│              ┌─ ◆ ──────────────── ◆ ─┐                │
│              │  ◆                  ◆  │ ← corner ornaments
│              │                        │
│              │          ⚓            │ ← anchor-bob animation
│              │                        │
│              │    Mitsaqan Ghaliza    │ ← Cormorant, 52px, cream
│              │  PERJANJIAN YANG KOKOH │ ← Cinzel, 12px, amber
│              │                        │
│              │  ─────────────────     │ ← divider gradient
│              │                        │
│              │  Badai pasti akan      │ ← Cormorant italic, 19px, sand
│              │  datang. Tapi selama   │
│              │  Kompas (Visi 1)...    │
│              │                        │
│              │  ◆                  ◆  │
│              └─ ◆ ──────────────── ◆ ─┘
│
└─────────────────────────────────────────────────────────┘
```

---

## 7. Komponen

### 7.1 `OceanCanvas.tsx`
Canvas animasi gelombang laut yang berjalan terus di background.

```tsx
// components/canvas/OceanCanvas.tsx
'use client'
import { useEffect, useRef } from 'react'

interface Wave {
  yRatio: number   // posisi vertikal relatif (0-1)
  amplitude: number
  frequency: number
  speed: number
  phase: number
  color: string
}

const WAVES: Wave[] = [
  { yRatio: 0.50, amplitude: 35,  frequency: 0.007, speed: 0.008, phase: 0,   color: 'rgba(26,82,118,0.35)' },
  { yRatio: 0.55, amplitude: 22,  frequency: 0.011, speed: 0.005, phase: 1.5, color: 'rgba(15,52,96,0.28)' },
  { yRatio: 0.60, amplitude: 16,  frequency: 0.015, speed: 0.009, phase: 3.0, color: 'rgba(13,34,64,0.35)' },
  { yRatio: 0.65, amplitude: 28,  frequency: 0.009, speed: 0.006, phase: 0.8, color: 'rgba(9,15,28,0.5)'   },
]

export default function OceanCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let animId: number

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const { width: W, height: H } = canvas
      ctx.clearRect(0, 0, W, H)

      WAVES.forEach(wave => {
        wave.phase += wave.speed
        ctx.beginPath()
        ctx.moveTo(0, H)
        for (let x = 0; x <= W; x += 3) {
          const y = wave.yRatio * H
            + Math.sin(x * wave.frequency + wave.phase) * wave.amplitude
            + Math.sin(x * wave.frequency * 0.5 + wave.phase * 1.3) * (wave.amplitude * 0.4)
          ctx.lineTo(x, y)
        }
        ctx.lineTo(W, H)
        ctx.closePath()
        ctx.fillStyle = wave.color
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-20"
    />
  )
}
```

---

### 7.2 `ParticleField.tsx`
Bintang + foam partikel menggunakan `@tsparticles`.

```tsx
// components/canvas/ParticleField.tsx
'use client'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useEffect, useState } from 'react'

export default function ParticleField() {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setInit(true))
  }, [])

  if (!init) return null

  return (
    <Particles
      className="fixed inset-0 z-0 pointer-events-none"
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          number: { value: 80 },
          color: { value: ['#ffffff', '#e8b86d', '#c8e6e8'] },
          opacity: {
            value: { min: 0.05, max: 0.4 },
            animation: { enable: true, speed: 0.5, sync: false }
          },
          size: {
            value: { min: 0.5, max: 2.5 }
          },
          move: {
            enable: true,
            speed: 0.15,
            direction: 'none',
            random: true,
            straight: false,
          },
          // Foam particles — lebih besar, bergerak lambat ke atas
          twinkle: {
            particles: { enable: true, frequency: 0.05, opacity: 1 }
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
          },
          modes: {
            repulse: { distance: 80, duration: 0.4 }
          }
        },
        detectRetina: true,
      }}
    />
  )
}
```

---

### 7.3 `MisiCard.tsx`

```tsx
// components/ui/MisiCard.tsx
'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Misi } from '@/types'

interface Props {
  misi: Misi
  index: number
}

export default function MisiCard({ misi, index }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      onClick={() => setOpen(v => !v)}
      className={`
        border cursor-pointer transition-colors duration-300
        ${open
          ? 'border-gold bg-deep/80'
          : 'border-white/7 bg-deep/50 hover:border-gold/40 hover:bg-deep/80'
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-5 px-7 py-[22px]">
        <span className="font-heading text-[11px] tracking-[2px] text-amber min-w-[28px]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="text-[20px] text-gold min-w-[28px] text-center font-display">
          {misi.symbol}
        </span>
        <span className="font-display text-[22px] font-semibold text-cream flex-1">
          {misi.title}
        </span>
        <motion.div
          animate={{ rotate: open ? 225 : 45 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="w-[18px] h-[18px] border-r-2 border-b-2 border-gold flex-shrink-0 mr-1"
        />
      </div>

      {/* Body */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pl-[76px] pr-7 pb-6">
              <p className="text-[15px] leading-[1.85] text-dim border-l-2 border-gold/30 pl-5">
                {misi.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
```

---

### 7.4 `RevealWrapper.tsx`
Reusable scroll-triggered reveal.

```tsx
// components/ui/RevealWrapper.tsx
'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface Props {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right'
}

export default function RevealWrapper({
  children, delay = 0, className = '', direction = 'up'
}: Props) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const initial = {
    up:    { opacity: 0, y: 40 },
    left:  { opacity: 0, x: -40 },
    right: { opacity: 0, x: 40 },
  }

  return (
    <motion.div
      ref={ref}
      initial={initial[direction]}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : initial[direction]}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

---

### 7.5 `CustomCursor.tsx`

```tsx
// components/layout/CustomCursor.tsx
'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', move)

    let raf: number
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${pos.current.x - 5}px, ${pos.current.y - 5}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ring.current.x - 18}px, ${ring.current.y - 18}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-gold rounded-full pointer-events-none z-[9999] transition-[width,height,background] duration-300"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[36px] h-[36px] border border-amber/60 rounded-full pointer-events-none z-[9998]"
      />
    </>
  )
}
```

---

## 8. Animasi Spec

### 8.1 Ocean Canvas — Multi-layer Wave

| Layer | `yRatio` | Amplitude | Frequency | Speed | Warna |
|---|---|---|---|---|---|
| Wave 1 (surface) | 0.50 | 35px | 0.007 | 0.008 | `rgba(26,82,118,0.35)` |
| Wave 2 (mid) | 0.55 | 22px | 0.011 | 0.005 | `rgba(15,52,96,0.28)` |
| Wave 3 (deep) | 0.60 | 16px | 0.015 | 0.009 | `rgba(13,34,64,0.35)` |
| Wave 4 (abyss) | 0.65 | 28px | 0.009 | 0.006 | `rgba(9,15,28,0.5)` |

Setiap wave menggunakan **double sine** untuk efek yang lebih organic:
```ts
y = yRatio * H
  + Math.sin(x * freq + phase) * amplitude
  + Math.sin(x * freq * 0.5 + phase * 1.3) * (amplitude * 0.4)
```

### 8.2 Particles — 3 Jenis

| Tipe | Count | Size | Speed | Opacity | Warna |
|---|---|---|---|---|---|
| Bintang jauh | 60 | 0.5–1.5px | 0.05 | 0.05–0.3 | `#ffffff` |
| Bintang dekat | 15 | 1.5–2.5px | 0.1 | 0.2–0.6 | `#e8b86d` |
| Foam laut | 20 | 2–4px | 0.2, arah atas | 0.05–0.15 | `#c8e6e8` |

### 8.3 Hero Entrance — Staggered

```
delay  0.0s → [nothing, layout mount]
delay  0.3s → hero-label      fadeUp 1s
delay  0.6s → hero-title      fadeUp 1s
delay  1.0s → hero-subtitle   fadeUp 1s
delay  1.3s → hero-divider    fadeIn 1s
delay  1.5s → hero-tagline    fadeUp 1s
delay  1.8s → hero-stats      fadeUp 1s
delay  2.5s → scroll-hint     fadeIn 1s (+ loop animation)
```

### 8.4 Scroll Reveal

| Property | Value |
|---|---|
| Initial | `opacity: 0, y: 40px` |
| Final | `opacity: 1, y: 0` |
| Duration | `0.7s` |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` — ease-out expo |
| Trigger | `IntersectionObserver` margin `-80px` |
| Stagger | Tiap child +`0.1s` delay |

### 8.5 Misi Accordion

| Property | Value |
|---|---|
| Height anim | `height: 0 → auto` via `AnimatePresence` |
| Duration | `0.4s` |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` — Material standard |
| Chevron rotate | `45deg → 225deg`, duration `0.35s` |

### 8.6 Visi Tab Switch

```ts
// Panel masuk
initial:  { opacity: 0, y: 16 }
animate:  { opacity: 1, y: 0 }
duration: 0.5s, ease: easeOut

// MisiCard stagger
delay: index * 0.08s
```

### 8.7 Moon Glow
```css
/* Posisi: absolute, top: 10%, left: 50%, translateX(-50%) */
/* Ukuran: 220x220px */
background: radial-gradient(circle at 40% 35%, #fff8e8, #f5e6c0 40%, #dbb870)
box-shadow:
  0 0 80px 40px rgba(232,184,109,0.25),
  0 0 200px 80px rgba(201,147,58,0.10)
animation: moonFloat 8s ease-in-out infinite
```

---

## 9. Data Layer

Semua konten disimpan di satu file. Komponen tidak hardcode teks.

```ts
// lib/data.ts
export interface Misi {
  id: string
  symbol: string
  title: string
  description: string
}

export interface Visi {
  id: number
  tabLabel: string
  tag: string
  title: string
  fokus: string
  dimensi: string
  quote: string
  accentColor: string      // Tailwind class, e.g. 'text-gold'
  borderColor: string      // e.g. 'border-gold'
  misi: Misi[]
}

export const visiData: Visi[] = [
  {
    id: 1,
    tabLabel: 'Visi 1 — Kompas',
    tag: 'Visi 1 — Kompas Utama',
    title: 'Ibadah Terpanjang untuk Meraih Ridha Allah dan Surga-Nya',
    fokus: 'Dimensi Spiritual',
    dimensi: 'Kompas Utama / Arah Bahtera',
    quote: 'Menjadikan pernikahan sebagai ibadah terpanjang. Setiap keputusan, setiap konflik, setiap kebahagiaan — diarahkan oleh satu kompas utama.',
    accentColor: 'text-gold',
    borderColor: 'border-gold',
    misi: [
      {
        id: 'v1m1', symbol: '✦', title: 'Rujukan Utama',
        description: 'Menjadikan Al-Qur\'an dan Sunnah sebagai landasan dan penengah mutlak dalam setiap pengambilan keputusan.',
      },
      {
        id: 'v1m2', symbol: '◉', title: 'Edukasi Berkelanjutan',
        description: 'Berkomitmen untuk terus belajar ilmu agama dan berusaha keras mengamalkannya bersama di dalam rumah.',
      },
      {
        id: 'v1m3', symbol: '◈', title: 'Sistem Proteksi',
        description: 'Saling mengingatkan dan menguatkan satu sama lain dengan cara yang santun, menyadari bahwa iman bersifat dinamis (bisa naik dan turun).',
      },
      {
        id: 'v1m4', symbol: '◆', title: 'Bahan Bakar Bersih',
        description: 'Menjaga kesucian rumah tangga dengan memastikan setiap rezeki yang masuk adalah harta yang halal dan membawa berkah.',
      },
    ],
  },
  {
    id: 2,
    tabLabel: 'Visi 2 — Kabin',
    tag: 'Visi 2 — Kabin Bahtera',
    title: 'Membangun Keluarga Sakinah, Mawaddah, wa Rahmah',
    fokus: 'Dimensi Emosional',
    dimensi: 'Kondisi Internal Kabin Bahtera',
    quote: 'Kabin adalah tempat pulang. Di sinilah kita menemukan ketenangan, kehangatan, dan kasih sayang yang dirawat setiap hari — bukan diasumsi.',
    accentColor: 'text-foam',
    borderColor: 'border-foam',
    misi: [
      { id: 'v2m1', symbol: '⌂', title: 'Ruang Aman (Safe Haven)', description: 'Menjadikan rumah sebagai tempat yang menenangkan—di mana setiap anggota keluarga merasa diterima seutuhnya dan beban mentalnya berkurang setelah pulang.' },
      { id: 'v2m2', symbol: '◎', title: 'Fondasi Kepercayaan',     description: 'Membangun budaya kejujuran dan keterbukaan total sebagai dasar interaksi sehari-hari.' },
      { id: 'v2m3', symbol: '♡', title: 'Perawatan Romantisme',    description: 'Menjaga kehangatan ketertarikan melalui perhatian-perhatian kecil, sapaan yang mesra, dan meluangkan waktu khusus (quality time) bersama.' },
      { id: 'v2m4', symbol: '◈', title: 'Manajemen Konflik',       description: 'Menyelesaikan setiap perselisihan dengan kepala dingin, musyawarah, dan komunikasi yang jujur tanpa memendam masalah (silent treatment).' },
      { id: 'v2m5', symbol: '↺', title: 'Evaluasi Berkala (Retrospective)', description: 'Membangun kebiasaan evaluasi rutin bersama sebagai sarana saling mengoreksi, mengapresiasi, dan memperbaiki diri dengan landasan kasih sayang.' },
      { id: 'v2m6', symbol: '◆', title: 'Benteng Privasi',         description: 'Berkomitmen penuh untuk menjaga marwah keluarga dengan tidak mengumbar masalah rumah tangga atau aib pasangan kepada pihak luar yang tidak berkepentingan.' },
    ],
  },
  {
    id: 3,
    tabLabel: 'Visi 3 — Mesin',
    tag: 'Visi 3 — Mesin Bahtera',
    title: 'Menjadi Support System untuk Visi Hidup Pribadi',
    fokus: 'Dimensi Pertumbuhan Individu',
    dimensi: 'Mesin Penggerak Potensi',
    quote: 'Pernikahan sejati bukan memadamkan api ambisi individu — melainkan menyalakan api itu lebih besar. Kita tumbuh bersama, bukan saling mengikis.',
    accentColor: 'text-coral',
    borderColor: 'border-coral',
    misi: [
      { id: 'v3m1', symbol: '◉', title: 'Teman Diskusi Kritis', description: 'Menjadi pendengar sekaligus rekan diskusi yang jujur, logis, dan suportif terhadap rencana atau ambisi pribadi pasangan.' },
      { id: 'v3m2', symbol: '◈', title: 'Sinergi Aksi',         description: 'Ikut mengambil peran aktif dalam mendukung tercapainya visi pribadi pasangan, selama masih dalam batas kemampuan.' },
      { id: 'v3m3', symbol: '◆', title: 'Filter Prioritas',     description: 'Menggunakan Visi Keluarga (Visi 1 & 2) sebagai kompas penentu—untuk menilai apakah sebuah ambisi pribadi akan membawa kemajuan (traksi) bagi keluarga, atau justru menjadi gangguan (distraksi).' },
      { id: 'v3m4', symbol: '↺', title: 'Adaptabilitas',        description: 'Siap mengevaluasi dan menyesuaikan kembali visi-misi keluarga secara berkala agar tetap relevan dengan perubahan dinamika kehidupan di masa depan.' },
    ],
  },
]
```

---

## 10. Responsive Breakpoints

| Breakpoint | Width | Perubahan |
|---|---|---|
| `sm` | 640px | Font hero mengecil |
| `md` | 768px | Navbar links hidden → hamburger (opsional) |
| `md` | 768px | Intro grid: `grid-cols-2` → `grid-cols-1` |
| `md` | 768px | Visi header: `grid-cols-[1fr_2fr]` → `grid-cols-1` |
| `md` | 768px | Peta cards: `grid-cols-3` → `grid-cols-1` |
| `md` | 768px | Hero stats gap: `48px` → `24px` |
| `md` | 768px | Padding section: `100px 40px` → `72px 24px` |
| `sm` | 640px | Closing frame padding: `64px 60px` → `40px 28px` |

```tsx
// Contoh penggunaan di Tailwind:
<div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
```

---

## 11. Task Breakdown

### Phase 1 — Setup & Foundation
- [ ] `npx create-next-app` dengan flag TypeScript + Tailwind
- [ ] Install semua dependencies (framer-motion, tsparticles, lenis, lucide-react)
- [ ] Setup `tailwind.config.ts` dengan semua color tokens & animation keyframes
- [ ] Setup Google Fonts di `app/layout.tsx` (Cormorant Garamond, Cinzel, Lato)
- [ ] Buat `types/index.ts`
- [ ] Isi `lib/data.ts` dengan seluruh konten visi-misi

### Phase 2 — Canvas & Background
- [ ] Buat `OceanCanvas.tsx` — 4-layer wave dengan double sine
- [ ] Buat `ParticleField.tsx` — 3 tipe partikel (bintang jauh, bintang dekat, foam)
- [ ] Buat `MoonGlow.tsx` — circle dengan radial gradient + box-shadow

### Phase 3 — Layout & Navigation
- [ ] Buat `CustomCursor.tsx` — dot + ring dengan RAF animation
- [ ] Buat `ProgressBar.tsx` — fixed top, scroll-driven width
- [ ] Buat `Navbar.tsx` — transparent → frosted glass saat scroll, anchor links
- [ ] Buat `useSmoothScroll.ts` dengan Lenis
- [ ] Tambahkan `cursor: none` ke `globals.css`

### Phase 4 — Hero Section
- [ ] Assembly `HeroSection.tsx`
- [ ] Staggered entrance animation (8 elemen, delay 0.3s–2.5s)
- [ ] Stat badges (3 Visi, 14 Misi, 1 Tujuan)
- [ ] Scroll hint dengan loop animation

### Phase 5 — Konten Sections
- [ ] Buat `RevealWrapper.tsx`
- [ ] Buat `SectionTag.tsx` dan `AnalogiBox.tsx`
- [ ] Assembly `IntroSection.tsx` — 2 col grid
- [ ] Buat `MisiCard.tsx` dengan AnimatePresence accordion
- [ ] Buat `VisiTab.tsx`
- [ ] Assembly `VisiMisiSection.tsx` — tab switch + render dari `visiData`
- [ ] Buat `PetaCard.tsx`
- [ ] Assembly `PetaSection.tsx` — 3 col cards
- [ ] Assembly `ClosingSection.tsx` — frame dengan corner ornaments

### Phase 6 — Polish & QA
- [ ] Test semua animasi di mobile
- [ ] Pastikan `cursor: none` di-handle dengan benar di touch devices
- [ ] Cek semua teks terbaca di layar kecil
- [ ] Test smooth scroll ke setiap anchor
- [ ] Performance check — pastikan canvas tidak drop frame

---

> *"Menyatukan Dua Arah. Menuju Satu Pelabuhan Akhir."*
