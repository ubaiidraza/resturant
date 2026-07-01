import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import { businessHours } from '../../data/siteData'

const socialIcons = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  Twitter: FaTwitter,
  YouTube: FaYoutube,
}

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-800 pt-16 pb-8 px-5 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="font-display text-2xl text-gold-gradient font-bold mb-4">ROYAL SPICE</h3>
          <p className="text-charcoal-300 text-sm leading-relaxed mb-5">
            Where royal heritage recipes meet modern culinary artistry. Experience fine dining redefined.
          </p>
          <div className="flex gap-3">
            {[
              { name: 'Instagram', url: 'https://instagram.com' },
              { name: 'Facebook', url: 'https://facebook.com' },
              { name: 'Twitter', url: 'https://twitter.com' },
              { name: 'YouTube', url: 'https://youtube.com' },
            ].map((social) => {
              const Icon = socialIcons[social.name]
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-charcoal-700 text-charcoal-300 hover:border-gold-500 hover:text-gold-400 transition-colors duration-300"
                >
                  <Icon size={14} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-lg text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-charcoal-300">
            {[
              { name: 'Home', path: '/' },
              { name: 'Menu', path: '/menu' },
              { name: 'About Us', path: '/about' },
              { name: 'Gallery', path: '/gallery' },
              { name: 'Reservation', path: '/reservation' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-gold-400 transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-display text-lg text-white mb-4">Opening Hours</h4>
          <ul className="space-y-3 text-sm text-charcoal-300">
            {businessHours.map((item) => (
              <li key={item.day} className="flex justify-between gap-4">
                <span>{item.day}</span>
                <span className="text-gold-400">{item.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-lg text-white mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-charcoal-300">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-gold-500 mt-1 shrink-0" />
              <span>123 Royal Avenue, Downtown District, Metropolis</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-gold-500 shrink-0" />
              <span>+1 (555) 234-5678</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-gold-500 shrink-0" />
              <span>reservations@royalspice.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-charcoal-800 text-center text-xs text-charcoal-500 tracking-wide">
        © {new Date().getFullYear()} Royal Spice Restaurant. All rights reserved. Crafted with passion.
      </div>
    </footer>
  )
}
