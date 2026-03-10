// components/ui/PetaCard.tsx
import type { Visi } from '@/types'

interface Props {
    visi: Visi
}

const borderMap: Record<number, string> = {
    1: '#c9933a',
    2: '#c8e6e8',
    3: '#e8856a',
}

export default function PetaCard({ visi }: Props) {
    const borderColor = borderMap[visi.id]

    return (
        <div
            className="rounded-sm p-6 md:p-8 flex flex-col gap-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] group cursor-pointer"
            style={{
                background: 'rgba(13,34,64,0.5)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderTop: `3px solid ${borderColor}`,
                backdropFilter: 'blur(8px)',
            }}
        >
            {/* Glint Effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
            {/* Symbol + Tag */}
            <div className="flex items-center gap-3">
                <span className="text-2xl" style={{ color: borderColor }}>
                    {visi.id === 1 ? '✦' : visi.id === 2 ? '◈' : '◉'}
                </span>
                <span
                    className="text-[10px] tracking-[3px] uppercase"
                    style={{ color: borderColor, fontFamily: 'var(--font-heading)' }}
                >
                    {visi.tag}
                </span>
            </div>

            {/* Divider */}
            <div className="h-[1px]" style={{ background: 'rgba(255,255,255,0.08)' }} />

            {/* Title */}
            <h3
                className="text-[18px] font-semibold leading-snug"
                style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
            >
                {visi.title}
            </h3>

            {/* Meta */}
            <div className="flex flex-col gap-1">
                <p className="text-[12px]" style={{ color: '#7fb3c8' }}>{visi.fokus}</p>
                <p className="text-[11px]" style={{ color: '#a8c4d4' }}>{visi.dimensi}</p>
            </div>

            {/* Misi count */}
            <div
                className="mt-auto pt-4 border-t text-[11px] tracking-[2px] uppercase"
                style={{ borderColor: 'rgba(255,255,255,0.07)', color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
            >
                {visi.misi.length} Misi
            </div>
        </div>
    )
}
