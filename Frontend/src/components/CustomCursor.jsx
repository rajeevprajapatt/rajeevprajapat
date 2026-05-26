import React from 'react'

import { useCursor } from '../hooks/useCursor'

const CustomCursor = () => {
    const { cursorRef, ringRef, hovered } = useCursor()

    return (
        <>
            <div ref={cursorRef}
                className={`cursor ${hovered ? 'hovered' : ''}`}
            />
            <div ref={ringRef}
                className={`cursor-ring ${hovered ? 'hovered' : ''}`}
            />
        </>
    )
}

export default CustomCursor
