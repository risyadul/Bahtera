// components/sections/HeroSection.tsx
'use client'
import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'
import MoonGlow from '@/components/canvas/MoonGlow'

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: 'easeOut' } as Transition,
})

const fadeIn = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1, delay } as Transition,
})

const stats = [
    { num: '3', label: 'Visi' },
    { num: '14', label: 'Misi' },
    { num: '1', label: 'Tujuan' },
]

export default function HeroSection() {
    return (
        <section
            className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden text-center px-6"
            style={{ zIndex: 1 }}
        >
            {/* Moon */}
            <MoonGlow />

            {/* Content */}
            <div className="relative flex flex-col items-center gap-0" style={{ zIndex: 2 }}>
                {/* Label */}
                <motion.p
                    {...fadeUp(0.3)}
                    className="text-[11px] tracking-[5px] uppercase mb-8"
                    style={{ color: '#e8b86d', fontFamily: 'var(--font-heading)' }}
                >
                    ✦ Catatan Nakhoda ✦
                </motion.p>

                {/* Hero title */}
                <motion.h1
                    {...fadeUp(0.6)}
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(72px, 12vw, 130px)',
                        lineHeight: 1,
                        fontWeight: 300,
                        color: '#faf0dc',
                    }}
                >
                    Bahtera
                </motion.h1>

                {/* Subtitle */}
                <motion.h2
                    {...fadeUp(1.0)}
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(36px, 6vw, 68px)',
                        lineHeight: 1.1,
                        fontStyle: 'italic',
                        color: '#c9933a',
                    }}
                >
                    Menuju Surga
                </motion.h2>

                {/* Tagline */}
                <motion.p
                    {...fadeUp(1.3)}
                    className="mt-8 text-[13px] tracking-[3px] uppercase"
                    style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
                >
                    Blueprint Pernikahan Kita
                </motion.p>

                {/* Divider */}
                <motion.div
                    {...fadeIn(1.3)}
                    className="my-5 h-[1px] w-48"
                    style={{ background: 'linear-gradient(90deg, transparent, #c9933a, transparent)' }}
                />

                {/* Quote */}
                <motion.p
                    {...fadeUp(1.5)}
                    className="max-w-md text-[18px] leading-relaxed italic"
                    style={{ color: '#f2dfb3', fontFamily: 'var(--font-display)' }}
                >
                    Ini bukan sekadar web. Ini adalah undangan
                    untuk berlayar bersama — menuju satu pelabuhan
                    yang sama.
                </motion.p>

                {/* Stats */}
                <motion.div
                    {...fadeUp(1.8)}
                    className="mt-12 flex items-center justify-center gap-4 md:gap-12 flex-wrap"
                >
                    {stats.map((stat, i) => (
                        <div key={stat.label} className="flex items-center gap-4 md:gap-12">
                            <div className="flex flex-col items-center">
                                <span
                                    className="text-3xl md:text-4xl font-light"
                                    style={{ color: '#c9933a', fontFamily: 'var(--font-display)' }}
                                >
                                    {stat.num}
                                </span>
                                <span
                                    className="text-[10px] tracking-[3px] uppercase mt-1"
                                    style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
                                >
                                    {stat.label}
                                </span>
                            </div>
                            {i < stats.length - 1 && (
                                <div
                                    className="h-8 md:h-10 w-[1px]"
                                    style={{ background: 'rgba(201,147,58,0.3)' }}
                                />
                            )}
                        </div>
                    ))}
                </motion.div>

                {/* Scroll hint */}
                <motion.div
                    {...fadeIn(2.5)}
                    className="mt-16 flex flex-col items-center gap-2"
                >
                    <span
                        className="text-[10px] tracking-[4px] uppercase"
                        style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
                    >
                        Scroll
                    </span>
                    <div className="relative h-8 w-[1px] overflow-hidden" style={{ background: 'rgba(201,147,58,0.2)' }}>
                        <div
                            className="absolute top-0 w-full"
                            style={{
                                height: '100%',
                                background: '#c9933a',
                                animation: 'scrollLine 2s ease-in-out infinite',
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
