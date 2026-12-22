import './App.css'
import React, { useEffect, useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import Background from './components/Background'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'


function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
  }, [darkMode])


  return (
    <div className={`${darkMode ? '' : 'light'} min-h-screen`}>
      {/* <CustomCursor /> */}
      <Background />
      <Navbar darkMode={darkMode} toggleDark={() => setDarkMode(d => !d)} />

      <main>
        <Home />
        <About />
        <Skills/>
      </main>

    </div>
  )
}

export default App
