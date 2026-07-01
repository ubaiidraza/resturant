import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/**
 * Reusable premium button.
 * variant: 'solid' | 'outline'
 * Renders a <Link> if `to` provided, otherwise a <button>.
 */
export default function Button({ to, onClick, children, variant = 'solid', className = '', type = 'button' }) {
  const base =
    'inline-flex items-center justify-center gap-2 px-8 py-3 rounded-sm tracking-[0.15em] text-sm uppercase font-medium transition-all duration-300'

  const styles =
    variant === 'solid'
      ? 'bg-gold-gradient text-charcoal-950 hover:shadow-[0_0_25px_rgba(212,153,44,0.5)]'
      : 'border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950'

  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.span>
  )

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className="inline-block">
      {content}
    </button>
  )
}
