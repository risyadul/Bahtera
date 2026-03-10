// components/sections/IntroSection.tsx
import SectionTag from '@/components/ui/SectionTag'
import AnalogiBox from '@/components/ui/AnalogiBox'
import RevealWrapper from '@/components/ui/RevealWrapper'

export default function IntroSection() {
    return (
        <section
            id="intro"
            className="relative py-24 md:py-32 px-6 md:px-16 max-w-6xl mx-auto"
            style={{ zIndex: 1 }}
        >
            <RevealWrapper>
                <SectionTag>Pendahuluan</SectionTag>
            </RevealWrapper>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start mt-6">
                {/* Left — Text */}
                <RevealWrapper delay={0.1} direction="left">
                    <h2
                        className="text-[36px] md:text-[48px] leading-tight mb-8"
                        style={{ fontFamily: 'var(--font-display)' }}
                    >
                        <span style={{ color: '#faf0dc' }}>Mengapa </span>
                        <span style={{ color: '#c9933a', fontStyle: 'italic' }}>Bahtera?</span>
                    </h2>
                    <div
                        className="space-y-5 text-lg leading-relaxed"
                        style={{ color: '#f2dfb3', fontFamily: 'var(--font-display)' }}
                    >
                        <p>
                            Banyak orang menikah — tapi tidak semua tahu ke mana
                            mereka berlayar. Ibarat kapal tanpa kompas, tanpa peta,
                            tanpa tujuan pelabuhan yang jelas.
                        </p>
                        <p>
                            Dokumen ini adalah peta pelayaran kita. Bukan perjanjian
                            kaku — melainkan kesepakatan yang lahir dari ketulusan
                            dan cita-cita yang sama.
                        </p>
                        <p>
                            Di dalamnya ada tiga hal utama: ke mana kita menuju
                            <span style={{ color: '#c9933a' }}> (Visi)</span>, bagaimana kita
                            berjalan menuju ke sana
                            <span style={{ color: '#c9933a' }}> (Misi)</span>, dan mengapa
                            semua ini layak diperjuangkan
                            <span style={{ color: '#c9933a' }}> (Tujuan)</span>.
                        </p>
                    </div>
                </RevealWrapper>

                {/* Right — Analogi */}
                <RevealWrapper delay={0.25} direction="right">
                    <AnalogiBox />
                </RevealWrapper>
            </div>
        </section>
    )
}
