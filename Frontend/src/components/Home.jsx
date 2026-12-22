
import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { personalInfo, typingRoles } from '../data/portfolioData'

const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const SOCIALS = [
    { icon: <FiGithub size={18} />, href: personalInfo.socials.github, label: 'GitHub' },
    { icon: <FiLinkedin size={18} />, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
    { icon: <SiLeetcode size={16} />, href: personalInfo.socials.leetcode, label: 'LeetCode' },
    { icon: <FiMail size={18} />, href: personalInfo.socials.email, label: 'Email' },
]

const Home = () => {
    const typedRole = useTypingEffect(typingRoles)

    return (
        <section
            id="home"
            className="min-h-screen flex items-center relative z-2 pt-28 sm:pt-32 lg:pt-26 pb-16 sm:pb-20 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-[5%]"
        >
            <div className="w-full max-w-200 mx-auto lg:mx-0">

                {/* Availability Badge */}
                <motion.div>
                    <span
                        className="inline-flex items-center gap-2 bg-[rgba(124,58,237,0.12)]
                        border border-[rgba(124,58,237,0.3)] badge-pill rounded-2xl
                        text-[0.7rem] sm:text-[0.8rem] text-[#a78bfa] mb-5 sm:mb-6 leading-none"
                    >
                        <span className="inline-block w-2 h-2 rounded-full bg-[#a78bfa] animate-pulse" />
                        Available for Opportunities
                    </span>
                </motion.div>

                {/* Name */}
                <motion.h1
                    variants={itemVariants}
                    className="font-syne text-[clamp(2.2rem,7vw,4rem)] font-extrabold leading-[1.1] mb-3 sm:mb-[0.8rem] wrap-break-word"
                >
                    Hi, I'm{' '}
                    <span className="grad-text">{personalInfo.name}</span>
                </motion.h1>

                {/* Typing Role */}
                <motion.div
                    variants={itemVariants}
                    className="font-syne text-[clamp(1.1rem,3.5vw,1.8rem)] text-(--text2) font-bold mb-4 sm:mb-5 min-h-9 sm:min-h-10"
                >
                    {typedRole}
                    <span className="blink-cursor" />
                </motion.div>

                {/* Bio */}
                <motion.p
                    variants={itemVariants}
                    className="text-(--text2) w-full max-w-170 mb-7 sm:mb-8 text-sm sm:text-[0.95rem] leading-7"
                >
                    I'm a Full Stack Developer passionate about building modern web applications and AI-powered solutions. I work with React, Node.js, Express, and MongoDB, and enjoy integrating AI capabilities into practical projects. With a strong foundation in DSA and problem-solving, I love turning ideas into functional, user-focused products.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10"
                >
                    <motion.a
                        href={personalInfo.resume}
                        download
                        className="btn-primary text-sm sm:text-base"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <FiDownload />
                        Download Resume
                    </motion.a>

                    <motion.a
                        href="#contact"
                        onClick={e => {
                            e.preventDefault()
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="btn-ghost text-sm sm:text-base"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Get in Touch <FiArrowRight />
                    </motion.a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap items-center gap-3 sm:gap-3.5"
                >
                    {SOCIALS.map(s => (
                        <motion.a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link"
                            title={s.label}
                            aria-label={s.label}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.93 }}
                        >
                            {s.icon}
                        </motion.a>
                    ))}
                </motion.div>

            </div>
        </section>
    )
}

export default Home
