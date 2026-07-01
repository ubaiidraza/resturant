import { FaSearch } from 'react-icons/fa'

export default function MenuFilters({ categories, activeCategory, setActiveCategory, search, setSearch }) {
  return (
    <div className="flex flex-col gap-7 mb-12">
      {/* Search bar */}
      <div className="relative max-w-md mx-auto w-full">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a dish..."
          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-full py-3 pl-11 pr-4 text-sm text-white placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition-colors"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm uppercase tracking-wide transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-gold-gradient text-charcoal-950 font-semibold'
                : 'bg-charcoal-900 text-charcoal-300 border border-charcoal-700 hover:border-gold-500 hover:text-gold-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
