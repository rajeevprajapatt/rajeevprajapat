import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import { useScroll } from "framer-motion"

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const { scrollYProgress } = useScroll()

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    useEffect(() => {
        const sections = NAV_LINKS.map(link => link.href.replace('#', ''))
        const obs = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        console.log(entry.target.id)
                        setActiveSection(entry.target.id)
                    }
                })
            },
            { rootMargin: '-40% 0px -55% 0px' }
        )
        sections.forEach(id => {
            const el = document.getElementById(id)
            if (el) obs.observe(el)
        })

        return () => obs.disconnect()
    }, [])

    const scrollTo = (href) => {
        setMenuOpen(false)
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    console.log("Active Section:", activeSection)

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`
                fixed top-0 left-0 right-0 h-16 z-50 backdrop-blur-2xl
                ${scrolled ? 'border-b border-[--border]' : 'border-b-transparent'}
                ${scrolled ? 'bg-[rgba(5,7,15,0.85)]' : 'bg-transparent'}
                flex items-center justify-between 
                px-[5%] transition-[background,border-color] duration-400
            `}
        >
            <motion.a
                href="#home"
                onClick={(e) => {
                    e.preventDefault()
                    scrollTo('#home')
                }}
                className="grad-text font-syne font-extrabold text-[1.4rem] no-underline"
            >
                {personalInfo.initials}
            </motion.a>

            {/* Desktop Links */}
            <ul className="hidden md:flex gap-8 list-none items-center">
                {NAV_LINKS.map(link => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                            className={`${activeSection === link.href.replace('#', '') ? 'text-(--cyan)' : 'text-(--text2)'}
                                        no-underline text-[0.875rem] font-semibold tracking-wide
                                        relative pb-1 transition-colors duration-200
                            `}
                        >
                            {link.label}
                            {activeSection === link.href.replace('#', '') &&
                                (
                                    <motion.span
                                        layoutId='nav-underline'
                                        className='absolute bottom-0 left-0 right-0
                                                    h-[1.5px] bg-(--cyan) border-radius-20px'
                                    />
                                )
                            }
                        </a>
                    </li>
                ))}
            </ul>


            {/* <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }}
                className="hidden md:flex">
                {NAV_LINKS.map(link => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                            style={{
                                color: activeSection === link.href.replace('#', '') ? 'var(--cyan)' : 'var(--text2)',
                                textDecoration: 'none',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                letterSpacing: '0.03em',
                                transition: 'color 0.2s',
                                position: 'relative',
                                paddingBottom: '4px',
                            }}
                        >
                            {link.label}
                            {activeSection === link.href.replace('#', '') && (
                                <motion.span
                                    layoutId="nav-underline"
                                    style={{
                                        position: 'absolute', bottom: 0, left: 0, right: 0,
                                        height: '1.5px',
                                        background: 'var(--grad)',
                                        borderRadius: '2px',
                                    }}
                                />
                            )}
                        </a>
                    </li>
                ))}
            </ul> */}

            {/* Right controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {/* <motion.button
                    onClick={toggleDark}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: 'var(--glass)', border: '1px solid var(--border2)',
                        color: 'var(--text)', padding: '0.4rem 0.9rem',
                        borderRadius: '20px', fontSize: '0.8rem',
                        cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                        transition: 'all 0.2s', backdropFilter: 'blur(10px)',
                    }}
                >
                    {darkMode ? '☀️ Light' : '🌙 Dark'}
                </motion.button> */}

                {/* Hamburger — mobile */}
                {/* <button
                    onClick={() => setMenuOpen(o => !o)}
                    className="flex md:hidden"
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--text)', fontSize: '1.4rem',
                    }}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? '✕' : '☰'}
                </button> */}
            </div>

            {/* Mobile Menu */}
            {/* <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        style={{
                            position: 'absolute', top: '64px', left: 0, right: 0,
                            background: 'rgba(5,7,15,0.97)',
                            backdropFilter: 'blur(20px)',
                            borderBottom: '1px solid var(--border)',
                            padding: '1.5rem 5%',
                            display: 'flex', flexDirection: 'column', gap: '1.5rem',
                        }}
                    >
                        {NAV_LINKS.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                                style={{
                                    color: activeSection === link.href.replace('#', '') ? 'var(--cyan)' : 'var(--text2)',
                                    textDecoration: 'none', fontSize: '1rem', fontWeight: 500,
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence> */}
        </motion.nav>
    )
}

export default Navbar
