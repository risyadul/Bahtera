// components/layout/CustomCursor.tsx
'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const ringRef = useRef<HTMLDivElement>(null)
    const pos = useRef({ x: 0, y: 0 })
    const ring = useRef({ x: 0, y: 0 })
    const isTouchDevice = useRef(false)

    useEffect(() => {
        // Detect touch device
        isTouchDevice.current = window.matchMedia('(hover: none)').matches
        if (isTouchDevice.current) return

        const move = (e: MouseEvent) => {
            pos.current = { x: e.clientX, y: e.clientY }
        }
        window.addEventListener('mousemove', move)

        let raf: number
        const animate = () => {
            ring.current.x += (pos.current.x - ring.current.x) * 0.12
            ring.current.y += (pos.current.y - ring.current.y) * 0.12

            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${pos.current.x - 5}px, ${pos.current.y - 5}px)`
            }
            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ring.current.x - 18}px, ${ring.current.y - 18}px)`
            }
            raf = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            window.removeEventListener('mousemove', move)
            cancelAnimationFrame(raf)
        }
    }, [])

    return (
        <>
            <div
                ref={dotRef}
                className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full pointer-events-none z-[9999]"
                style={{
                    background: '#c9933a',
                    transition: 'width 0.3s, height 0.3s, background 0.3s',
                }}
            />
            <div
                ref={ringRef}
                className="fixed top-0 left-0 w-[36px] h-[36px] rounded-full pointer-events-none z-[9998]"
                style={{
                    border: '1px solid rgba(232,184,109,0.6)',
                }}
            />
        </>
    )
}
