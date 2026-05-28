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
                {personalInfo.initials}.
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

            <button
                onClick={() => setMenuOpen(o => !o)}
                className="flex md:hidden bg-none border-none cursor-pointer text-(--text) text-[1.4rem]"
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            {/* Mobile Links */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        className='absolute top-16 left-0 right-0 border-(--border)
                                flex flex-col gap-6 px-[5%] py-6'
                    >
                        {NAV_LINKS.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                                className={`${activeSection === link.href.replace('#', '') ? 'text-(--cyan)' : 'text-(--text2)'}
                                            no-underline text-md font-medium
                                `}  
                            >{link.label}</a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.nav>
    )
}

export default Navbar
