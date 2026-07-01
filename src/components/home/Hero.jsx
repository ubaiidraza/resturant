import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import Button from '../common/Button'

const RotatingPlate3D = lazy(() => import('../three/RotatingPlate3D'))

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal-950">
      {/* Cinematic background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Royal Spice Restaurant ambiance"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/60 to-charcoal-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-transparent to-charcoal-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full grid lg:grid-cols-2 gap-10 items-center pt-28 pb-16">
        {/* Text content */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold-500 tracking-[0.4em] text-xs md:text-sm uppercase mb-5"
          >
            Fine Dining • Royal Heritage
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6"
          >
            A Taste of <span className="text-gold-gradient">Royal</span> Luxury
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="text-charcoal-200 text-base md:text-lg max-w-md mb-9 leading-relaxed"
          >
            Indulge in an exquisite culinary journey where royal heritage recipes meet contemporary
            artistry — crafted for the most discerning palates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Button to="/reservation">Reserve a Table</Button>
            <Button to="/menu" variant="outline">
              View Menu
            </Button>
          </motion.div>
        </div>

        {/* 3D Rotating Plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="relative h-[320px] sm:h-[420px] lg:h-[520px]"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-charcoal-500 text-sm">
                Loading dish...
              </div>
            }
          >
            <RotatingPlate3D />
          </Suspense>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold-500 text-xl z-10"
      >
        <FaChevronDown />
      </motion.div>
    </section>
  )
}
