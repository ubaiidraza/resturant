import { motion } from 'framer-motion'
import { FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'
import Button from '../common/Button'

export function ReservationCTA() {
  return (
    <section className="relative py-28 px-5 md:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600&q=80"
          alt="Reserve your table"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-950/80" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <p className="text-gold-500 tracking-[0.3em] text-xs md:text-sm uppercase mb-4">Reserve Your Evening</p>
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-white mb-6">
          Experience Royal Dining Tonight
        </h2>
        <p className="text-charcoal-300 mb-9 leading-relaxed">
          Secure your table for an unforgettable evening of exquisite flavors and impeccable service.
        </p>
        <Button to="/reservation">Book Your Table</Button>
      </motion.div>
    </section>
  )
}

export function ContactCTA() {
  return (
    <section className="py-20 px-5 md:px-8 bg-charcoal-900">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-5 bg-charcoal-800/50 border border-charcoal-700 rounded-md p-7"
        >
          <div className="w-14 h-14 shrink-0 rounded-full bg-gold-gradient flex items-center justify-center text-charcoal-950 text-xl">
            <FaPhoneAlt />
          </div>
          <div>
            <h4 className="font-display text-lg text-white mb-1">Call for Inquiries</h4>
            <p className="text-charcoal-300 text-sm">+1 (555) 234-5678</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-5 bg-charcoal-800/50 border border-charcoal-700 rounded-md p-7"
        >
          <div className="w-14 h-14 shrink-0 rounded-full bg-gold-gradient flex items-center justify-center text-charcoal-950 text-xl">
            <FaMapMarkerAlt />
          </div>
          <div>
            <h4 className="font-display text-lg text-white mb-1">Visit Us</h4>
            <p className="text-charcoal-300 text-sm">123 Royal Avenue, Downtown District</p>
          </div>
        </motion.div>
      </div>

      <div className="text-center mt-10">
        <Button to="/contact" variant="outline">
          Get in Touch
        </Button>
      </div>
    </section>
  )
}
