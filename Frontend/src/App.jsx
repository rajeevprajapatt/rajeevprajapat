import './App.css'
import React from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import Background from './components/Background'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Home from './components/Home'
// import { useScroll } from "framer-motion"


function App() {
  // const { scrollYProgress } = useScroll()

  return (
    <div>
      <CustomCursor />
      <Background />
      <Navbar />

      <main>
        <Home />
      </main>

    </div>
  )
}

export default App
