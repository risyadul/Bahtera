// components/sections/ClosingSection.tsx
import RevealWrapper from '@/components/ui/RevealWrapper'

const CornerOrnament = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
    const corners = {
        tl: 'top-4 left-4 border-t border-l',
        tr: 'top-4 right-4 border-t border-r',
        bl: 'bottom-4 left-4 border-b border-l',
        br: 'bottom-4 right-4 border-b border-r',
    }
    return (
        <div
            className={`absolute w-8 h-8 ${corners[position]}`}
            style={{ borderColor: 'rgba(201,147,58,0.5)' }}
        />
    )
}

export default function ClosingSection() {
    return (
        <section
            id="closing"
            className="relative py-24 md:py-40 px-6 flex items-center justify-center"
            style={{ zIndex: 1 }}
        >
            <RevealWrapper className="w-full max-w-xl">
                {/* Frame */}
                <div
                    className="relative p-8 md:p-20 text-center rounded-sm"
                    style={{
                        background: 'rgba(13,34,64,0.5)',
                        border: '1px solid rgba(201,147,58,0.2)',
                        backdropFilter: 'blur(12px)',
                    }}
                >
                    <CornerOrnament position="tl" />
                    <CornerOrnament position="tr" />
                    <CornerOrnament position="bl" />
                    <CornerOrnament position="br" />

                    {/* Diamond ornaments at top */}
                    <div className="flex items-center justify-center gap-3 mb-6 md:mb-8">
                        <span style={{ color: 'rgba(201,147,58,0.6)', fontSize: '10px' }}>◆</span>
                        <div className="h-[1px] w-12 md:w-16" style={{ background: 'rgba(201,147,58,0.3)' }} />
                        <span style={{ color: 'rgba(201,147,58,0.6)', fontSize: '10px' }}>◆</span>
                    </div>

                    {/* Anchor */}
                    <div
                        className="text-4xl md:text-5xl mb-6 md:mb-8 inline-block"
                        style={{ animation: 'anchorBob 4s ease-in-out infinite' }}
                    >
                        ⚓
                    </div>

                    {/* Title */}
                    <h2
                        className="text-[32px] md:text-[52px] font-light mb-2 leading-tight"
                        style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                    >
                        Mitsaqan Ghaliza
                    </h2>
                    <p
                        className="text-[9px] md:text-[11px] tracking-[4px] uppercase mb-8"
                        style={{ color: '#e8b86d', fontFamily: 'var(--font-heading)' }}
                    >
                        Perjanjian yang Kokoh
                    </p>

                    {/* Divider */}
                    <div
                        className="h-[1px] w-full mb-8"
                        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,147,58,0.4), transparent)' }}
                    />

                    {/* Body text */}
                    <p
                        className="text-[16px] md:text-[18px] leading-relaxed italic mb-5"
                        style={{ color: '#f2dfb3', fontFamily: 'var(--font-display)' }}
                    >
                        Badai pasti akan datang. Tapi selama Kompas (Visi 1) tetap dipegang,
                        Kabin (Visi 2) tetap dirawat, dan Mesin (Visi 3) terus menyala —
                    </p>
                    <p
                        className="text-[16px] md:text-[18px] leading-relaxed italic"
                        style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                    >
                        bahtera kita akan sampai.
                    </p>

                    {/* Bottom ornament */}
                    <div className="flex items-center justify-center gap-3 mt-10">
                        <span style={{ color: 'rgba(201,147,58,0.6)', fontSize: '10px' }}>◆</span>
                        <div className="h-[1px] w-12 md:w-16" style={{ background: 'rgba(201,147,58,0.3)' }} />
                        <span style={{ color: 'rgba(201,147,58,0.6)', fontSize: '10px' }}>◆</span>
                    </div>
                </div>
            </RevealWrapper>

            {/* Footer */}
            <div
                className="absolute bottom-8 left-0 right-0 text-center text-[10px] tracking-[3px] uppercase px-4"
                style={{ color: '#a8c4d4', fontFamily: 'var(--font-heading)' }}
            >
                Menyatukan Dua Arah. Menuju Satu Pelabuhan Akhir.
            </div>
        </section>
    )
}
