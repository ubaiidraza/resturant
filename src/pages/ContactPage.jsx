import { useEffect } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/common/SectionHeading'
import { ContactForm, ContactInfo, MapPlaceholder } from '../components/contact/ContactComponents'

export default function ContactPage() {
  useEffect(() => { document.title = 'Contact Us | Royal Spice Restaurant' }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-44 pb-20 px-5 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1600&q=80"
            alt="Contact" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/80 to-charcoal-950" />
        </div>
        <div className="relative z-10">
          <SectionHeading subtitle="Get In Touch" title="Contact Royal Spice" />
          <p className="text-charcoal-400 text-sm max-w-md mx-auto">
            Have a question, private event inquiry, or feedback? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="px-5 md:px-8 pb-16 bg-charcoal-950">
        <div className="max-w-7xl mx-auto">
          <MapPlaceholder />
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24 px-5 md:px-8 bg-charcoal-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-charcoal-900 border border-charcoal-800 rounded-md p-7 md:p-10"
          >
            <h3 className="font-display text-2xl text-white mb-7">Send Us a Message</h3>
            <ContactForm />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-charcoal-900 border border-charcoal-800 rounded-md p-7 md:p-10"
          >
            <h3 className="font-display text-2xl text-white mb-7">Our Details</h3>
            <ContactInfo />
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
