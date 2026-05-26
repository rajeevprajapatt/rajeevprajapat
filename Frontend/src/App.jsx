import './App.css'
import React from 'react'

import Background from './components/Background'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'

function App() {

  return (
    <div>
      <CustomCursor />
      <Background />
      <Navbar />

      <div id='home' className='min-h-screen flex items-center justify-center text-4xl font-bold text-white bg-sky-500'>
        Home
      </div>
      <div id='about' className='min-h-screen flex items-center justify-center text-4xl font-bold text-white bg-amber-400'>
        About
      </div>
      <div id='skills' className='min-h-screen flex items-center justify-center text-4xl font-bold text-white bg-green-400'>
        Skills
      </div>
    </div>
  )
}

export default App
