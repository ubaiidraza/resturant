import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionHeading from '../common/SectionHeading'
import { testimonials } from '../../data/siteData'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  const current = testimonials[index]

  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal-900 relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <SectionHeading subtitle="Guest Stories" title="What Our Guests Say" />

        <div className="relative min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <FaQuoteLeft className="text-gold-600 text-3xl mb-5" />
              <p className="text-lg md:text-xl text-charcoal-100 leading-relaxed mb-7 font-display italic">
                "{current.quote}"
              </p>
              <img
                src={current.avatar}
                alt={current.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gold-500 mb-3"
              />
              <p className="text-white font-semibold">{current.name}</p>
              <p className="text-charcoal-400 text-sm mb-2">{current.role}</p>
              <div className="flex gap-1 text-gold-400 text-sm">
                {[...Array(current.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-charcoal-700 flex items-center justify-center text-charcoal-300 hover:border-gold-500 hover:text-gold-400 transition-colors"
          >
            <FaChevronLeft size={12} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === index ? 'bg-gold-500 w-6' : 'bg-charcoal-700'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-charcoal-700 flex items-center justify-center text-charcoal-300 hover:border-gold-500 hover:text-gold-400 transition-colors"
          >
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>
    </section>
  )
}
