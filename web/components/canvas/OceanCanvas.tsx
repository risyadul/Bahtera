// components/canvas/OceanCanvas.tsx
'use client'
import { useEffect, useRef } from 'react'

interface Wave {
    yRatio: number
    amplitude: number
    frequency: number
    speed: number
    phase: number
    color: string
}

const WAVES: Wave[] = [
    { yRatio: 0.50, amplitude: 35, frequency: 0.007, speed: 0.008, phase: 0, color: 'rgba(26,82,118,0.35)' },
    { yRatio: 0.55, amplitude: 22, frequency: 0.011, speed: 0.005, phase: 1.5, color: 'rgba(15,52,96,0.28)' },
    { yRatio: 0.60, amplitude: 16, frequency: 0.015, speed: 0.009, phase: 3.0, color: 'rgba(13,34,64,0.35)' },
    { yRatio: 0.65, amplitude: 28, frequency: 0.009, speed: 0.006, phase: 0.8, color: 'rgba(9,15,28,0.5)' },
]

export default function OceanCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current!
        const ctx = canvas.getContext('2d')!
        let animId: number
        const waves = WAVES.map(w => ({ ...w }))

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const draw = () => {
            const { width: W, height: H } = canvas
            ctx.clearRect(0, 0, W, H)

            waves.forEach(wave => {
                wave.phase += wave.speed
                ctx.beginPath()
                ctx.moveTo(0, H)
                for (let x = 0; x <= W; x += 3) {
                    const y = wave.yRatio * H
                        + Math.sin(x * wave.frequency + wave.phase) * wave.amplitude
                        + Math.sin(x * wave.frequency * 0.5 + wave.phase * 1.3) * (wave.amplitude * 0.4)
                    ctx.lineTo(x, y)
                }
                ctx.lineTo(W, H)
                ctx.closePath()
                ctx.fillStyle = wave.color
                ctx.fill()
            })

            animId = requestAnimationFrame(draw)
        }
        draw()

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            style={{ opacity: 0.35 }}
        />
    )
}
