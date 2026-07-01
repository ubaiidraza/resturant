import { motion } from 'framer-motion'
import { FaAward, FaUtensils, FaLeaf } from 'react-icons/fa'
import Button from '../common/Button'

const highlights = [
  { icon: FaAward, label: 'Award Winning Chefs' },
  { icon: FaUtensils, label: 'Authentic Royal Recipes' },
  { icon: FaLeaf, label: 'Farm-Fresh Ingredients' },
]

export default function AboutPreview() {
  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal-900">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
              alt="Chef preparing a royal dish"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 bg-gold-gradient text-charcoal-950 rounded-md p-6 shadow-xl hidden sm:block">
            <p className="font-display text-3xl font-bold">15+</p>
            <p className="text-xs tracking-wide uppercase">Years of Excellence</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-500 tracking-[0.3em] text-xs md:text-sm uppercase mb-3">Our Story</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">
            A Legacy of Royal Flavors, <span className="text-gold-gradient">Reimagined</span>
          </h2>
          <p className="text-charcoal-300 leading-relaxed mb-8">
            Born from generations of royal culinary tradition, Royal Spice Restaurant brings together
            time-honored recipes and modern gastronomic techniques. Every dish is a tribute to heritage,
            crafted with passion by our award-winning culinary team.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-9">
            {highlights.map((item) => (
              <div key={item.label} className="flex flex-col items-start gap-3">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-charcoal-800 text-gold-400 text-lg">
                  <item.icon />
                </div>
                <p className="text-sm text-charcoal-200 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>

          <Button to="/about" variant="outline">
            Discover Our Story
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
