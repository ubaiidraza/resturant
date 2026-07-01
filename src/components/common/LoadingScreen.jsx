import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Cinematic loading screen shown on first app load
export default function LoadingScreen() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 400)
          return 100
        }
        return prev + 4
      })
    }, 40)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal-950"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
        >
          <motion.h1
            className="font-display text-3xl md:text-5xl tracking-[0.3em] text-gold-gradient mb-8"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            ROYAL SPICE
          </motion.h1>
          <div className="w-56 md:w-72 h-[2px] bg-charcoal-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gold-gradient"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <p className="mt-4 text-xs tracking-[0.3em] text-charcoal-400">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
