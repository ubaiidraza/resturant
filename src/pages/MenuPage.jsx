import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/common/SectionHeading'
import MenuFilters from '../components/menu/MenuFilters'
import DishCard from '../components/menu/DishCard'
import { menuItems, categories } from '../data/menuData'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => { document.title = 'Menu | Royal Spice Restaurant' }, [])

  const filtered = menuItems.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <PageTransition>
      {/* Page hero banner */}
      <section className="relative pt-40 pb-20 px-5 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Our Menu" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/80 to-charcoal-950" />
        </div>
        <div className="relative z-10">
          <SectionHeading subtitle="Culinary Art" title="Our Royal Menu" />
        </div>
      </section>

      <section className="py-12 px-5 md:px-8 bg-charcoal-950 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <MenuFilters
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            search={search}
            setSearch={setSearch}
          />

          {filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-20 text-charcoal-400">
              <p className="text-5xl mb-4">🍽️</p>
              <p className="text-lg">No dishes found for "{search}"</p>
            </motion.div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {filtered.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
