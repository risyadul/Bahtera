// components/layout/ProgressBar.tsx
'use client'
import { useScrollProgress } from '@/hooks/useScrollProgress'

export default function ProgressBar() {
    const progress = useScrollProgress()

    return (
        <div
            className="fixed top-0 left-0 h-[2px] z-[200] transition-none"
            style={{
                width: `${progress * 100}%`,
                background: 'linear-gradient(90deg, #c9933a, #e8b86d)',
                boxShadow: '0 0 8px rgba(201,147,58,0.6)',
            }}
        />
    )
}
