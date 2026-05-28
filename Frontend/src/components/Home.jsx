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
            className='min-h-screen flex items-center relative z-2 pt-26 px-[5%] pb-20'
        >
            <div className='max-w-200 '>

                <motion.div>
                    <span
                        className='inline-flex items-center gap-2 bg-[rgba(124,58,237,0.12)]
                                border border-[rgba(124,58,237,0.3)] badge-pill rounded-2xl
                                text-[0.8rem] text-[#a78bfa] mb-6 leading-none'
                    >
                        <span className='inline-block w-2 h-2 rounded-full bg-[#a78bfa] animate-pulse' />
                        Available for Opportunities
                    </span>
                </motion.div>

            </div>
        </section>
    )
}

export default Home
