import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { motion } from 'framer-motion'

import SectionHeader from './SectionHeader'
import { skillCategories } from '../data/portfolioData'

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

const Skills = () => {
  return (
    <section
      id='skills'
      className="relative z-2 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-25 py-16 md:py-20"

    >
      {/* Section Heading */}
      <SectionHeader tag="Tech Stack" title="Skills &" highlight="Technologies" />

      {/* Main Div */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-275 mx-auto'>

        {/* Skill Div */}
        {skillCategories.map((cat, i) => (
          <motion.div key={cat.cat}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className='glass-card p-4 sm:p-5 md:p-6 min-w-0'
          >

            {/* Skill Heading Div */}
            <div className='flex items-center gap-3 mb-4 sm:mb-5 min-w-0'>
              <div className={`flex items-center justify-center shrink-0 w-9 h-9 sm:w-10 sm:h-10 border rounded-lg text-base`}
                style={{ background: cat.color, borderColor: cat.border }}
              >
                {cat.icon}
              </div>
              <span className='font-syne text-sm sm:text-base font-semibold text-(--text) min-w-0'>
                {cat.cat}
              </span>
            </div>

            {/* Skills  */}
            <div className='flex flex-wrap gap-2'>
              {cat.skills.map((skill, j) => (
                <motion.div
                  key={skill.name}
                  className='skill-pill text-xs sm:text-sm'
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 + j * 0.04 }}
                  whileHover={{ y: -2, scale: 1.05 }}
                >
                  <span className='text-xs sm:text-sm md:text-md'>
                    <i className={`${skill.icon}`}/>
                  </span>
                  <span>
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
