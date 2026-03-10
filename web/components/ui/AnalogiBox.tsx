// components/ui/AnalogiBox.tsx
const items = [
    {
        symbol: '✦',
        label: 'Visi 1',
        name: 'Kompas',
        desc: 'Menentukan arah bahtera',
    },
    {
        symbol: '◈',
        label: 'Visi 2',
        name: 'Kabin',
        desc: 'Kondisi internal',
    },
    {
        symbol: '◉',
        label: 'Visi 3',
        name: 'Mesin',
        desc: 'Penggerak potensi',
    },
]

export default function AnalogiBox() {
    return (
        <div
            className="rounded-sm p-6 md:p-8 group cursor-default transition-colors duration-500 hover:border-gold/40 relative overflow-hidden"
            style={{
                background: 'rgba(13,34,64,0.6)',
                border: '1px solid rgba(201,147,58,0.2)',
                backdropFilter: 'blur(8px)',
            }}
        >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_3s_infinite] pointer-events-none" />
            <p
                className="text-[10px] tracking-[4px] uppercase mb-6"
                style={{ color: '#e8b86d', fontFamily: 'var(--font-heading)' }}
            >
                Analogi Bahtera
            </p>
            <div className="h-[1px] mb-6" style={{ background: 'rgba(201,147,58,0.2)' }} />
            <div className="flex flex-col gap-5">
                {items.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                        <span className="text-xl mt-0.5" style={{ color: '#c9933a' }}>
                            {item.symbol}
                        </span>
                        <div>
                            <p className="text-[10px] tracking-[2px] uppercase mb-0.5" style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}>
                                {item.label}
                            </p>
                            <p className="text-base font-semibold" style={{ color: '#faf0dc', fontFamily: 'var(--font-display)' }}>
                                {item.name}
                            </p>
                            <p className="text-sm" style={{ color: '#a8c4d4' }}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
