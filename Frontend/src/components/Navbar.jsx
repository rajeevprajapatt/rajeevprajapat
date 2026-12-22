
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'

const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'DSA', href: '#dsa' },
    { label: 'Contact', href: '#contact' },
]

const Navbar = ({ darkMode, toggleDark }) => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActive] = useState('')

    // Scroll detection
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)

        window.addEventListener('scroll', onScroll)
        onScroll()

        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Active section tracker
    useEffect(() => {
        const ids = NAV_LINKS.map(l => l.href.replace('#', ''))

        const obs = new IntersectionObserver(
            entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) setActive(e.target.id)
                })
            },
            { rootMargin: '-40% 0px -55% 0px' }
        )

        ids.forEach(id => {
            const el = document.getElementById(id)
            if (el) obs.observe(el)
        })

        return () => obs.disconnect()
    }, [])

    // Smooth scrolling
    const scrollTo = (href) => {
        setMenuOpen(false)
        document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth'
        })
    }

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`
                fixed top-0 left-0 right-0 h-16 z-100
                backdrop-blur-[20px]
                ${scrolled
                    ? 'border-b border-(--border) bg-[rgba(5,7,15,0.85)]'
                    : 'border-b border-transparent bg-transparent'
                }
                flex items-center justify-between
                px-5 sm:px-8 md:px-12 lg:px-16 xl:px-[5%]
                transition-[background,border-color] duration-400
            `}
        >

            {/* Logo */}
            <motion.a
                href="#home"
                onClick={e => {
                    e.preventDefault()
                    scrollTo('#home')
                }}
                className="grad-text shrink-0 no-underline"
                style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 800,
                    fontSize: '1.4rem'
                }}
                whileHover={{ scale: 1.05 }}
            >
                {personalInfo.initials}.
            </motion.a>

            {/* Desktop Links */}
            <ul className="hidden lg:flex gap-5 xl:gap-8 list-none items-center">
                {NAV_LINKS.map(link => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            onClick={e => {
                                e.preventDefault()
                                scrollTo(link.href)
                            }}
                            className="no-underline text-sm font-medium tracking-wide relative pb-1 transition-colors duration-200"
                            style={{
                                color: activeSection === link.href.replace('#', '')
                                    ? 'var(--cyan)'
                                    : 'var(--text2)'
                            }}
                        >
                            {link.label}

                            {activeSection === link.href.replace('#', '') && (
                                <motion.span
                                    layoutId="nav-underline"
                                    className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full"
                                    style={{ background: 'var(--grad)' }}
                                />
                            )}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3">

                {/* Theme Toggle */}
                {/* <motion.button
                    onClick={toggleDark}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="whitespace-nowrap"
                    style={{
                        background: 'var(--glass)',
                        border: '1px solid var(--border2)',
                        color: 'var(--text)',
                        padding: '0.4rem 0.7rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                        fontFamily: 'DM Sans, sans-serif',
                        transition: 'all 0.2s',
                        backdropFilter: 'blur(10px)'
                    }}
                >
                    {darkMode ? '☀️ Light' : '🌙 Dark'}
                </motion.button> */}

                {/* Hamburger */}
                <button
                    onClick={() => setMenuOpen(o => !o)}
                    className="flex lg:hidden items-center justify-center w-9 h-9 text-xl"
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text)'
                    }}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Mobile / Tablet Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25 }}
                        className="absolute top-16 left-0 right-0 flex flex-col gap-5 px-5 sm:px-8 py-6 lg:hidden"
                        style={{
                            background: 'rgba(5,7,15,0.97)',
                            backdropFilter: 'blur(20px)',
                            borderBottom: '1px solid var(--border)'
                        }}
                    >
                        {NAV_LINKS.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={e => {
                                    e.preventDefault()
                                    scrollTo(link.href)
                                }}
                                className="no-underline text-base font-medium transition-colors duration-200"
                                style={{
                                    color: activeSection === link.href.replace('#', '')
                                        ? 'var(--cyan)'
                                        : 'var(--text2)'
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.nav>
    )
}

export default Navbar
