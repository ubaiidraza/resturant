import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaWineGlass, FaConciergeBell, FaStar } from 'react-icons/fa'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/common/SectionHeading'
import ReservationForm from '../components/reservation/ReservationForm'

const perks = [
  { icon: FaWineGlass, label: 'Complimentary Welcome Drink' },
  { icon: FaConciergeBell, label: 'Dedicated Table Service' },
  { icon: FaStar, label: 'Priority Chef Recommendations' },
]

export default function ReservationPage() {
  useEffect(() => { document.title = 'Reserve a Table | Royal Spice Restaurant' }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-44 pb-20 px-5 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600&q=80"
            alt="Reservation" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/80 to-charcoal-950" />
        </div>
        <div className="relative z-10">
          <SectionHeading subtitle="Reserve Your Evening" title="Book a Table" />
          <p className="text-charcoal-400 text-sm max-w-md mx-auto">
            Reserve your place at Royal Spice and let us craft an evening you will always remember.
          </p>
        </div>
      </section>

      <section className="pb-24 px-5 md:px-8 bg-charcoal-950">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-10 items-start">
          {/* Left — perks */}
          <div className="space-y-6">
            <div className="bg-charcoal-900 border border-charcoal-800 rounded-md p-7">
              <h3 className="font-display text-xl text-white mb-5">Every Reservation Includes</h3>
              <ul className="space-y-5">
                {perks.map((p) => (
                  <li key={p.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 shrink-0 bg-charcoal-800 rounded-full flex items-center justify-center text-gold-400">
                      <p.icon size={14} />
                    </div>
                    <span className="text-charcoal-200 text-sm">{p.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-charcoal-900 border border-charcoal-800 rounded-md p-7">
              <h3 className="font-display text-xl text-white mb-4">Reservation Policy</h3>
              <ul className="space-y-2 text-charcoal-400 text-sm list-disc list-inside">
                <li>Tables are held for 15 minutes past reservation time.</li>
                <li>Cancellations require 24 hours notice.</li>
                <li>Large groups of 10+ please call us directly.</li>
                <li>Dress code: Smart casual or formal.</li>
              </ul>
            </div>

            <div className="relative rounded-md overflow-hidden h-52">
              <img src="https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=600&q=80"
                alt="Private dining" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-charcoal-950/60 flex flex-col justify-end p-5">
                <p className="font-display text-white text-lg">Private Dining Available</p>
                <p className="text-gold-400 text-xs">Call +1 (555) 234-5678</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-charcoal-900 border border-charcoal-800 rounded-md p-7 md:p-10"
          >
            <h3 className="font-display text-2xl text-white mb-7">Your Reservation Details</h3>
            <ReservationForm />
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
