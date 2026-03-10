// components/ui/VisiTab.tsx
interface Props {
    label: string
    active: boolean
    onClick: () => void
}

export default function VisiTab({ label, active, onClick }: Props) {
    return (
        <button
            onClick={onClick}
            className="px-5 py-3 text-[11px] tracking-[2px] uppercase transition-all duration-300 relative group overflow-hidden"
            style={{
                fontFamily: 'var(--font-heading)',
                background: active ? '#c9933a' : 'rgba(13,34,64,0.5)',
                color: active ? '#090f1c' : '#a8c4d4',
                border: active ? '1px solid #c9933a' : '1px solid rgba(255,255,255,0.1)',
                cursor: 'none',
                transform: active ? 'scale(1.05)' : 'scale(1)',
                boxShadow: active ? '0 0 15px rgba(201,147,58,0.4)' : 'none',
            }}
            onMouseEnter={(e) => {
                if (!active) {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.borderColor = 'rgba(201,147,58,0.5)'
                    e.currentTarget.style.color = '#faf0dc'
                }
            }}
            onMouseLeave={(e) => {
                if (!active) {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.color = '#a8c4d4'
                }
            }}
        >
            {label}
            {/* Glint effect string highlight on hover */}
            {!active && <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />}
        </button>
    )
}
