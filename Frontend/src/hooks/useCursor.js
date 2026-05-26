import { useEffect, useRef, useState } from 'react'

export function useCursor() {
    const cursorRef = useRef(null)
    const ringRef = useRef(null)
    const [hovered, setHovered] = useState(false)
    const pos = useRef({ x: 0, y: 0 })
    const ring = useRef({ x: 0, y: 0 })
    const rafId = useRef(null)

    useEffect(() => {
        const onMove = (e) => {
            pos.current = { x: e.clientX, y: e.clientY }
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`
            }
        }
        window.addEventListener('mousemove', onMove)

        // Smooth ring follow
        const animate = () => {
            ring.current.x += (pos.current.x - ring.current.x - 18) * 0.12
            ring.current.y += (pos.current.y - ring.current.y - 18) * 0.12
            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
            }
            rafId.current = requestAnimationFrame(animate)
        }
        rafId.current = requestAnimationFrame(animate)

        // Hover detection on interactive elements
        const selectors = 'a, button, [data-cursor-hover]'
        const addHover = () => setHovered(true)
        const remHover = () => setHovered(false)

        const attach = () => {
            document.querySelectorAll(selectors).forEach(el => {
                el.addEventListener('mouseenter', addHover)
                el.addEventListener('mouseleave', remHover)
            })
        }
        // Attach after a tick so dynamic content is rendered
        const t = setTimeout(attach, 200)

        return () => {
            window.removeEventListener('mousemove', onMove)
            cancelAnimationFrame(rafId.current)
            clearTimeout(t)
        }
    }, [])

    return { cursorRef, ringRef, hovered }
}
