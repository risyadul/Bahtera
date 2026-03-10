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
            whileHover={{ y: -2, backgroundColor: open ? 'rgba(13,34,64,0.85)' : 'rgba(13,34,64,0.65)' }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            onClick={() => setOpen(v => !v)}
            className="cursor-pointer transition-colors duration-300 relative group"
            style={{
                border: open ? '1px solid #c9933a' : '1px solid rgba(255,255,255,0.07)',
                background: open ? 'rgba(13,34,64,0.8)' : 'rgba(13,34,64,0.5)',
            }}
        >
            {/* Dynamic Hover Border Gradient */}
            {!open && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ border: '1px solid rgba(201,147,58,0.4)' }} />
            )}
            {/* Header */}
            <div className="flex items-center gap-4 md:gap-5 px-5 py-4 md:px-7 md:py-[22px]">
                <span
                    className="min-w-[24px] md:min-w-[28px] text-[10px] md:text-[11px] tracking-[2px]"
                    style={{ color: '#e8b86d', fontFamily: 'var(--font-heading)' }}
                >
                    {String(index + 1).padStart(2, '0')}
                </span>
                <span
                    className="text-[18px] md:text-[20px] min-w-[24px] md:min-w-[28px] text-center"
                    style={{ color: '#c9933a', fontFamily: 'var(--font-display)' }}
                >
                    {misi.symbol}
                </span>
                <span
                    className="text-[18px] md:text-[22px] font-semibold flex-1 leading-snug"
                    style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                >
                    {misi.title}
                </span>
                <motion.div
                    animate={{ rotate: open ? 225 : 45 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="w-[14px] h-[14px] md:w-[18px] md:h-[18px] flex-shrink-0 mr-1"
                    style={{ borderRight: '2px solid #c9933a', borderBottom: '2px solid #c9933a' }}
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
                        <div className="pl-[64px] pr-5 pb-5 md:pl-[76px] md:pr-7 md:pb-6">
                            <p
                                className="text-[14px] md:text-[15px] leading-[1.85] border-l-2 pl-4 md:pl-5"
                                style={{
                                    color: '#a8c4d4',
                                    borderColor: 'rgba(201,147,58,0.3)',
                                }}
                            >
                                {misi.description}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
