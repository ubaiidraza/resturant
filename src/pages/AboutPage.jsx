import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaLeaf, FaAward, FaUtensils, FaHeart } from 'react-icons/fa'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'

const values = [
  { icon: FaLeaf, title: 'Farm-to-Table', desc: 'Every ingredient is sourced fresh from local and organic farms weekly.' },
  { icon: FaAward, title: 'Award-Winning', desc: 'Recognized by the culinary world with multiple fine dining awards.' },
  { icon: FaUtensils, title: 'Expert Craftsmanship', desc: 'Each dish is a masterpiece — prepared by chefs with decades of experience.' },
  { icon: FaHeart, title: 'Cooked with Passion', desc: 'Royal Spice is more than a restaurant — it is a labor of love.' },
]

const team = [
  { name: 'Chef Arjun Mehta', role: 'Executive Chef & Founder', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80' },
  { name: 'Chef Sofia Russo', role: 'Pastry & Dessert Chef', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80' },
  { name: 'Chef Marcus Lane', role: 'Sous Chef', img: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=400&q=80' },
]

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '30+', label: 'Signature Dishes' },
  { value: '8', label: 'Culinary Awards' },
  { value: '50K+', label: 'Happy Guests' },
]

export default function AboutPage() {
  useEffect(() => { document.title = 'About Us | Royal Spice Restaurant' }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-44 pb-24 px-5 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80"
            alt="About Royal Spice" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/80 to-charcoal-950" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <SectionHeading subtitle="Our Heritage" title="The Royal Spice Story" />
          <p className="text-charcoal-300 leading-relaxed">
            Born from a royal kitchen tradition spanning three generations, Royal Spice was founded to bring the
            treasured recipes of India's grand courts to the modern dining table — elevated with contemporary
            technique and global inspirations.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-5 md:px-8 bg-charcoal-900">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}>
              <p className="font-display text-4xl md:text-5xl text-gold-gradient font-bold mb-2">{s.value}</p>
              <p className="text-charcoal-400 text-sm uppercase tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-5 md:px-8 bg-charcoal-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=900&q=80"
                alt="Restaurant interior" className="rounded-md w-full h-[420px] object-cover" />
              <div className="absolute -bottom-6 -right-5 hidden sm:block bg-charcoal-900 border border-gold-700 rounded-md p-5">
                <p className="font-display text-gold-gradient text-2xl font-bold">Est. 2009</p>
                <p className="text-charcoal-400 text-xs">Downtown Metropolis</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-gold-500 tracking-[0.3em] text-xs uppercase mb-3">Our Passion</p>
            <h2 className="font-display text-3xl md:text-4xl text-white font-semibold mb-5">
              Where Tradition Meets <span className="text-gold-gradient">Artistry</span>
            </h2>
            <div className="space-y-4 text-charcoal-300 leading-relaxed text-sm">
              <p>Founder and Executive Chef Arjun Mehta began his culinary journey in his grandmother's kitchen,
                where spices were treated as precious jewels and every recipe carried a story of royal heritage.</p>
              <p>After training in Michelin-starred kitchens across Europe, Chef Mehta returned home with a vision —
                to elevate the royal recipes of his lineage using modern technique without losing their soul.</p>
              <p>Today, Royal Spice stands as a testament to that vision — a place where every guest is treated like
                royalty, and every dish is a celebration of India's rich culinary legacy.</p>
            </div>
            <div className="mt-8">
              <Button to="/reservation">Reserve a Table</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-5 md:px-8 bg-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="What We Stand For" title="Our Core Values" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-charcoal-800/50 border border-charcoal-700 rounded-md p-7 hover:border-gold-700 transition-colors group">
                <div className="w-12 h-12 bg-charcoal-900 rounded-full flex items-center justify-center text-gold-400 text-xl mb-4 group-hover:bg-gold-gradient group-hover:text-charcoal-950 transition-all duration-300">
                  <v.icon />
                </div>
                <h3 className="font-display text-lg text-white mb-2">{v.title}</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 px-5 md:px-8 bg-charcoal-950">
        <div className="max-w-5xl mx-auto">
          <SectionHeading subtitle="Behind Every Dish" title="Meet Our Chefs" />
          <div className="grid sm:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center group">
                <div className="relative inline-block mb-4">
                  <img src={member.img} alt={member.name}
                    className="w-36 h-36 rounded-full object-cover mx-auto border-2 border-charcoal-700 group-hover:border-gold-500 transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent group-hover:border-gold-500/30 transition-all duration-300" />
                </div>
                <h3 className="font-display text-lg text-white">{member.name}</h3>
                <p className="text-gold-500 text-xs uppercase tracking-wide mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
