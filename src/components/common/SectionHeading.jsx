// Reusable section heading with gold subtitle, title and divider
export default function SectionHeading({ subtitle, title, align = 'center', light = false }) {
  return (
    <div className={`reveal-up mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <p className="text-gold-500 tracking-[0.3em] text-xs md:text-sm uppercase mb-3 font-medium">
          {subtitle}
        </p>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold ${
          light ? 'text-white' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {align === 'center' && (
        <div className="section-divider mt-5">
          <span className="text-gold-500 text-lg">✦</span>
        </div>
      )}
    </div>
  )
}
