// components/ui/RevealWrapper.tsx
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface Props {
    children: React.ReactNode
    delay?: number
    className?: string
    direction?: 'up' | 'left' | 'right'
}

export default function RevealWrapper({
    children, delay = 0, className = '', direction = 'up'
}: Props) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    const initial = {
        up: { opacity: 0, y: 40 },
        left: { opacity: 0, x: -40 },
        right: { opacity: 0, x: 40 },
    }

    return (
        <motion.div
            ref={ref}
            initial={initial[direction]}
            animate={inView ? { opacity: 1, y: 0, x: 0 } : initial[direction]}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
