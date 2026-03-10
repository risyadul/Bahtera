// components/canvas/ParticleField.tsx
'use client'
import { useEffect, useState } from 'react'

export default function ParticleField() {
    const [init, setInit] = useState(false)
    const [Particles, setParticles] = useState<React.ComponentType<{ id: string; className?: string; options: Record<string, unknown> }> | null>(null)

    useEffect(() => {
        const load = async () => {
            const { initParticlesEngine } = await import('@tsparticles/react')
            const { loadSlim } = await import('@tsparticles/slim')
            await initParticlesEngine(async (engine) => {
                await loadSlim(engine)
            })
            const mod = await import('@tsparticles/react')
            setParticles(() => mod.default as unknown as React.ComponentType<{ id: string; className?: string; options: Record<string, unknown> }>)
            setInit(true)
        }
        load()
    }, [])

    if (!init || !Particles) return null

    return (
        <Particles
            id="particles"
            className="fixed inset-0 z-0 pointer-events-none"
            options={{
                background: { color: { value: 'transparent' } },
                fpsLimit: 60,
                particles: {
                    number: { value: 95 },
                    color: { value: ['#ffffff', '#e8b86d', '#c8e6e8'] },
                    opacity: {
                        value: { min: 0.05, max: 0.5 },
                        animation: { enable: true, speed: 0.4, sync: false },
                    },
                    size: {
                        value: { min: 0.5, max: 2.5 },
                    },
                    move: {
                        enable: true,
                        speed: 0.12,
                        direction: 'none' as const,
                        random: true,
                        straight: false,
                        outModes: { default: 'out' as const },
                    },
                    twinkle: {
                        particles: { enable: true, frequency: 0.05, opacity: 1 },
                    },
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: 'repulse' },
                    },
                    modes: {
                        repulse: { distance: 80, duration: 0.4 },
                    },
                },
                detectRetina: true,
            }}
        />
    )
}
