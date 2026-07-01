import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import { specialOffers } from '../../data/siteData'

export default function SpecialOffers() {
  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal-950">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Limited Time" title="Special Offers" />

        <div className="grid md:grid-cols-3 gap-6">
          {specialOffers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative group rounded-md overflow-hidden h-80"
            >
              <img
                src={offer.image}
                alt={offer.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/50 to-transparent" />

              <span className="absolute top-4 left-4 bg-gold-gradient text-charcoal-950 text-xs font-bold px-3 py-1.5 rounded-full tracking-wide">
                {offer.discount}
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl text-white mb-2">{offer.title}</h3>
                <p className="text-charcoal-300 text-sm leading-relaxed">{offer.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
