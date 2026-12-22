import React from 'react'
import { motion } from 'framer-motion'
import { aboutTags, education, personalInfo } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const About = () => {
  return (
    <section
      id="about"
      className="relative z-2 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-25 py-16 md:py-20"
    >
      <SectionHeader tag="About Me" title="Who I" highlight="Am" />

      <div className="about-grid grid grid-cols-1 lg:grid-cols-[minmax(240px,340px)_1fr] gap-8 md:gap-10 lg:gap-12 items-start max-w-275 mx-auto">

        {/* Left Div */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full"
        >
          {/* Avatar Card */}
          <div className="glass-card flex p-6 sm:p-8 md:p-10 flex-col items-center gap-4 mb-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-30 md:h-30 rounded-full border-2 border-(--border2) flex items-center justify-center bg-[linear-gradient(135deg,rgba(124,58,237,0.2),rgba(37,99,235,0.15))]">
              <span className="grad-text font-syne text-3xl sm:text-4xl font-extrabold">
                {personalInfo.initials}
              </span>
            </div>

            <div className="text-center">
              <p className="font-syne font-bold text-lg">
                {personalInfo.name}
              </p>
              <p className="text-(--text2) text-sm mt-1">
                {personalInfo.role}
              </p>
              <p className="text-(--text3) text-xs sm:text-sm mt-1">
                📍 {personalInfo.location}
              </p>
            </div>
          </div>

          {/* Education Cards */}
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              className="glass-card p-4 sm:p-5 mb-4"
            >
              <h4 className="font-syne text-sm sm:text-base font-semibold mb-1">
                {edu.icon} {edu.degree}
              </h4>

              <p className="text-(--text2) text-xs sm:text-sm">
                {edu.school}
              </p>

              <p className="text-(--cyan) text-xs sm:text-sm mt-1">
                {edu.period} · {edu.score}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Div */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full min-w-0"
        >
          <h3 className="font-syne text-[clamp(1.35rem,3vw,1.8rem)] font-bold mb-5">
            Full Stack Developer &{' '}
            <span className="grad-text">Problem Solver</span>
          </h3>

          {personalInfo.bio.map((para, i) => (
            <p
              key={i}
              className="text-(--text2) leading-8 mb-4 text-sm sm:text-[0.93rem]"
            >
              {para}
            </p>
          ))}

          <p className="text-(--text2) leading-8 mb-6 text-sm sm:text-[0.93rem]">
            <strong className="text-(--text)">Career Goal:</strong>{' '}
            {personalInfo.goal}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 sm:gap-2.5 mt-2">
            {aboutTags.map((tag, i) => (
              <motion.span
                key={i}
                className="skill-pill"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default About
