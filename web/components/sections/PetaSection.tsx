// components/sections/PetaSection.tsx
import { visiData } from '@/lib/data'
import SectionTag from '@/components/ui/SectionTag'
import PetaCard from '@/components/ui/PetaCard'
import RevealWrapper from '@/components/ui/RevealWrapper'

export default function PetaSection() {
    return (
        <section
            id="peta"
            className="relative py-24 md:py-32 px-6 md:px-16 max-w-6xl mx-auto"
            style={{ zIndex: 1 }}
        >
            <RevealWrapper>
                <SectionTag>Gambaran Besar</SectionTag>
                <h2
                    className="text-[36px] md:text-[52px] font-light mb-12"
                    style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}
                >
                    Peta Pelayaran
                </h2>
            </RevealWrapper>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {visiData.map((visi, i) => (
                    <RevealWrapper key={visi.id} delay={i * 0.15} direction="up">
                        <PetaCard visi={visi} />
                    </RevealWrapper>
                ))}
            </div>

            {/* Bottom tagline */}
            <RevealWrapper delay={0.5}>
                <p
                    className="mt-14 text-center text-base italic"
                    style={{ color: '#7fb3c8', fontFamily: 'var(--font-display)' }}
                >
                    Tiga visi ini saling menopang. Tanpa satupun, bahtera akan kehilangan arah, kenyamanan, atau tenaganya.
                </p>
            </RevealWrapper>
        </section>
    )
}
