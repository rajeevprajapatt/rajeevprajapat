import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'

const NAV_LINKS = [
    { lable: 'Home', href: '#home' },
    { lable: 'About', href: '#about' },
    { lable: 'Skills', href: '#skills' },
    { lable: 'Projects', href: '#projects' },
    { lable: 'Contact', href: '#contact' },
]

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home')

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
                        // console.log(entry.target.id)
                        setActiveSection(entry.target.id)
                    }
                })
            }
        )
        sections.forEach(id => {
            const el = document.getElementById(id)
            if (el) obs.observe(el)
        })

        return () => obs.disconnect()
    })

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
                className="grad-text "
            ></motion.a>
        </motion.nav>
    )
}

export default Navbar
