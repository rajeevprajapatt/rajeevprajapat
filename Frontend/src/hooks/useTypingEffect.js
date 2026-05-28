import { useState, useEffect } from 'react'


export function useTypingEffect(words, typeMs = 80, deleteMs = 50, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting,  setDeleting]  = useState(false)

  useEffect(() => {
    const current = words[wordIndex]

    if (!deleting) {
      // Typing
      if (charIndex < current.length) {
        const t = setTimeout(() => setCharIndex(c => c + 1), typeMs)
        return () => clearTimeout(t)
      } else {
        // Finished typing — pause before deleting
        const t = setTimeout(() => setDeleting(true), pauseMs)
        return () => clearTimeout(t)
      }
    } else {
      // Deleting
      if (charIndex > 0) {
        const t = setTimeout(() => setCharIndex(c => c - 1), deleteMs)
        return () => clearTimeout(t)
      } else {
        // Finished deleting — move to next word
        setDeleting(false)
        setWordIndex(i => (i + 1) % words.length)
      }
    }
  }, [charIndex, deleting, wordIndex, words, typeMs, deleteMs, pauseMs])

  useEffect(() => {
    setDisplayed(words[wordIndex].slice(0, charIndex))
  }, [charIndex, wordIndex, words])

  return displayed
}
