import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 500) // Delay before unmounting
          return 100
        }
        return prev + Math.floor(Math.random() * 10) + 1
      })
    }, 100)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816] text-white"
      >
        <div className="text-6xl font-space font-bold mb-8">
          JBR<span className="text-[--color-primary]">.</span>
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[--color-primary] to-[--color-purple]"
            style={{ width: `${Math.min(progress, 100)}%` }}
            layout
          />
        </div>
        
        <div className="mt-4 text-sm font-space text-gray-400">
          {Math.min(progress, 100)}%
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
