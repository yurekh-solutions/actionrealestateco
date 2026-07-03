import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, [data-hover]')) setIsHovering(true)
      else setIsHovering(false)
    }
    const down = () => setIsClicking(true)
    const up = () => setIsClicking(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  // Hide on touch devices
  const [isTouch, setIsTouch] = useState(false)
  useEffect(() => {
    setIsTouch('ontouchstart' in window)
  }, [])

  if (isTouch) return null

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference hidden md:block"
        animate={{
          x: pos.x - (isHovering ? 24 : 16),
          y: pos.y - (isHovering ? 24 : 16),
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          borderColor: isClicking ? 'rgba(96,165,250,0.8)' : 'rgba(255,255,255,0.5)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.5 }}
        style={{
          borderRadius: '50%',
          border: '1.5px solid',
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale: isClicking ? 0.5 : 1,
          backgroundColor: isHovering ? 'rgba(96,165,250,0.8)' : 'rgba(255,255,255,0.8)',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.3 }}
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
        }}
      />
    </>
  )
}
