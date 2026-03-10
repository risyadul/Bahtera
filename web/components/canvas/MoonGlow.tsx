// components/canvas/MoonGlow.tsx
export default function MoonGlow() {
    return (
        <div
            className="absolute pointer-events-none"
            style={{
                top: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '220px',
                height: '220px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 40% 35%, #fff8e8, #f5e6c0 40%, #dbb870)',
                boxShadow: '0 0 80px 40px rgba(232,184,109,0.25), 0 0 200px 80px rgba(201,147,58,0.10)',
                animation: 'moonFloat 8s ease-in-out infinite',
                zIndex: 1,
            }}
        />
    )
}
