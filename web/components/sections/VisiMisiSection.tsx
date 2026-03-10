// components/sections/VisiMisiSection.tsx
'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { visiData } from '@/lib/data'
import SectionTag from '@/components/ui/SectionTag'
import VisiTab from '@/components/ui/VisiTab'
import MisiCard from '@/components/ui/MisiCard'
import RevealWrapper from '@/components/ui/RevealWrapper'

export default function VisiMisiSection() {
    const [activeId, setActiveId] = useState(1)
    const active = visiData.find(v => v.id === activeId)!

    return (
        <section
            id="visi"
            className="relative py-24 md:py-32 px-6 md:px-16 max-w-6xl mx-auto"
            style={{ zIndex: 1 }}
        >
            <RevealWrapper>
                <SectionTag>Detail</SectionTag>
                <h2
                    className="text-[36px] md:text-[52px] font-light mb-10"
                    style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                >
                    Visi & Misi
                </h2>
            </RevealWrapper>

            {/* Tabs */}
            <RevealWrapper delay={0.15}>
                <div className="flex flex-wrap gap-2 mb-8">
                    {visiData.map(v => (
                        <VisiTab
                            key={v.id}
                            label={v.tabLabel}
                            active={v.id === activeId}
                            onClick={() => setActiveId(v.id)}
                        />
                    ))}
                </div>
            </RevealWrapper>

            {/* Panel */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeId}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="rounded-sm overflow-hidden"
                    style={{
                        background: 'rgba(13,34,64,0.4)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        backdropFilter: 'blur(12px)',
                    }}
                >
                    {/* Visi header */}
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-8 p-6 md:p-10">
                        {/* Left */}
                        <div>
                            <p
                                className="text-[10px] tracking-[3px] uppercase mb-3"
                                style={{ color: '#e8b86d', fontFamily: 'var(--font-heading)' }}
                            >
                                {active.tag}
                            </p>
                            <h3
                                className="text-[26px] md:text-[32px] font-semibold leading-snug mb-4"
                                style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                            >
                                {active.title}
                            </h3>
                            <div className="flex flex-col gap-1 mt-4">
                                <p className="text-sm" style={{ color: '#7fb3c8' }}>{active.fokus}</p>
                                <p className="text-xs" style={{ color: '#a8c4d4' }}>{active.dimensi}</p>
                            </div>
                        </div>
                        {/* Right — Quote */}
                        <div className="flex items-center">
                            <p
                                className="text-[16px] md:text-[18px] leading-relaxed italic border-l-2 pl-5 md:pl-6"
                                style={{
                                    color: '#f2dfb3',
                                    fontFamily: 'var(--font-display)',
                                    borderColor: 'rgba(201,147,58,0.4)',
                                }}
                            >
                                {active.quote}
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-[1px] mx-6 md:mx-8" style={{ background: 'rgba(255,255,255,0.07)' }} />

                    {/* Misi list */}
                    <div className="p-6 md:p-10 flex flex-col gap-2">
                        <p
                            className="text-[10px] tracking-[3px] uppercase mb-3 md:mb-4"
                            style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
                        >
                            Misi — Cara Mencapainya
                        </p>
                        {active.misi.map((misi, i) => (
                            <MisiCard key={misi.id} misi={misi} index={i} />
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </section>
    )
}
