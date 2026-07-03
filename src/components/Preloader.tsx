import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 800)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 100)
    return () => clearInterval(interval)
  }, [onComplete])

  const clampedProgress = Math.min(Math.round(progress), 100)

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center"
        exit={{ y: '-100%', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="logo-dark"><img src="/arec-logo.png" alt="AREC" className="w-32 md:w-40 h-auto" /></div>
        </motion.div>

        <div className="w-48 md:w-64 h-[1px] bg-slate-200 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
            style={{ width: `${clampedProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <motion.p
          className="text-blue-600/60 text-sm font-light tracking-[0.3em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {String(clampedProgress).padStart(3, '0')}%
        </motion.p>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>
    </AnimatePresence>
  )
}
