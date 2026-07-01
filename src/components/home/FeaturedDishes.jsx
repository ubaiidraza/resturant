import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { featuredDishes } from '../../data/siteData'

export default function FeaturedDishes() {
  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal-950">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Chef's Selection" title="Our Featured Dishes" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDishes.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-charcoal-900 rounded-md overflow-hidden border border-charcoal-800 hover:border-gold-600/50 transition-colors duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 to-transparent" />
                <span className="absolute top-3 right-3 flex items-center gap-1 bg-gold-gradient text-charcoal-950 text-[10px] font-bold px-2 py-1 rounded-full">
                  <FaStar size={9} /> POPULAR
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg text-white leading-snug">{dish.name}</h3>
                </div>
                <p className="text-charcoal-400 text-sm mb-3 leading-relaxed">{dish.description}</p>
                <span className="text-gold-400 font-semibold text-lg">${dish.price.toFixed(2)}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/menu">Explore Full Menu</Button>
        </div>
      </div>
    </section>
  )
}
