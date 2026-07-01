import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

export default function DishCard({ dish }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="bg-charcoal-900 rounded-md overflow-hidden border border-charcoal-800 hover:border-gold-600/50 transition-colors duration-300 flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
        />
        {dish.popular && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-gold-gradient text-charcoal-950 text-[10px] font-bold px-2 py-1 rounded-full">
            <FaStar size={9} /> POPULAR
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg text-white leading-snug">{dish.name}</h3>
        </div>
        <p className="text-charcoal-400 text-sm mb-4 leading-relaxed flex-1">{dish.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-gold-400 font-semibold text-lg">${dish.price.toFixed(2)}</span>
          <span className="text-[11px] uppercase tracking-wide text-charcoal-500 border border-charcoal-700 rounded-full px-3 py-1">
            {dish.category}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
