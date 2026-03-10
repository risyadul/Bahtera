// components/layout/Navbar.tsx
'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
    { label: 'Pendahuluan', href: '#intro' },
    { label: 'Visi & Misi', href: '#visi' },
    { label: 'Peta', href: '#peta' },
    { label: 'Penutup', href: '#closing' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        setIsOpen(false)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <>
            <nav
                className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 h-16 transition-all duration-500"
                style={{
                    background: scrolled ? 'rgba(13,34,64,0.7)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(16px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(201,147,58,0.15)' : '1px solid transparent',
                }}
            >
                {/* Logo */}
                <span
                    className="font-heading text-[11px] tracking-[4px] uppercase text-amber"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    ✦ Bahtera
                </span>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleClick(e, link.href)}
                            className="text-[11px] tracking-[2px] uppercase text-muted hover:text-amber transition-colors duration-300"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-amber p-2 focus:outline-none cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-abyss/95 backdrop-blur-md md:hidden"
                        style={{ background: 'rgba(9,15,28,0.95)' }}
                    >
                        {links.map((link, i) => (
                            <motion.a
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleClick(e, link.href)}
                                className="text-[14px] tracking-[3px] uppercase text-sand hover:text-gold transition-colors duration-300"
                                style={{ fontFamily: 'var(--font-heading)' }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
