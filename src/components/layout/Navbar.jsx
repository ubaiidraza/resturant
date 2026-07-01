import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import Button from '../common/Button'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Reservation', path: '/reservation' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-charcoal-950/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <NavLink to="/" className="font-display text-xl md:text-2xl tracking-[0.15em] text-gold-gradient font-bold">
          ROYAL SPICE
        </NavLink>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `relative text-sm tracking-[0.1em] uppercase transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:bg-gold-500 after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-gold-400 after:w-full'
                      : 'text-charcoal-100 hover:text-gold-300 after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button to="/reservation" className="!py-2.5 !px-6 !text-xs">
            Book a Table
          </Button>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden text-3xl text-gold-400"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <HiMenuAlt3 />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal-950/98 backdrop-blur-lg flex flex-col"
          >
            <div className="flex justify-between items-center px-5 py-5">
              <span className="font-display text-xl tracking-[0.15em] text-gold-gradient font-bold">
                ROYAL SPICE
              </span>
              <button onClick={() => setOpen(false)} className="text-3xl text-gold-400" aria-label="Close menu">
                <HiX />
              </button>
            </div>

            <motion.ul
              className="flex flex-col items-center justify-center flex-1 gap-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {navLinks.map((link) => (
                <motion.li
                  key={link.path}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `text-2xl font-display tracking-wide ${
                        isActive ? 'text-gold-400' : 'text-charcoal-100'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Button to="/reservation" onClick={() => setOpen(false)}>
                  Book a Table
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
