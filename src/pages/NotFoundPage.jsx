import { useEffect } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import Button from '../components/common/Button'

export default function NotFoundPage() {
  useEffect(() => { document.title = '404 | Royal Spice Restaurant' }, [])
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 bg-charcoal-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-[120px] md:text-[180px] leading-none text-charcoal-800 font-bold select-none">
            404
          </p>
          <p className="text-gold-500 tracking-[0.3em] text-sm uppercase mb-3 -mt-4">Page Not Found</p>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-4">
            This Table Doesn't Exist
          </h1>
          <p className="text-charcoal-400 max-w-sm mx-auto mb-9 text-sm leading-relaxed">
            The page you're looking for has been moved, renamed, or never existed. 
            Let us guide you back to the dining room.
          </p>
          <Button to="/">Return Home</Button>
        </motion.div>
      </div>
    </PageTransition>
  )
}
