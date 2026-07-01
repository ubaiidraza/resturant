import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaUser, FaCommentAlt, FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa'
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa'
import Button from '../common/Button'
import { businessHours } from '../../data/siteData'

const initialForm = { name: '', email: '', subject: '', message: '' }

export function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim() || form.message.length < 20) e.message = 'Message must be at least 20 characters.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-14 px-6"
      >
        <FaCheckCircle className="text-gold-500 text-6xl mx-auto mb-5" />
        <h3 className="font-display text-2xl text-white mb-3">Message Sent!</h3>
        <p className="text-charcoal-300 text-sm mb-6">
          Thank you, <span className="text-gold-400">{form.name}</span>. We'll be in touch within 24 hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm(initialForm) }}
          className="text-gold-400 underline text-sm hover:text-gold-300 transition-colors"
        >
          Send another message
        </button>
      </motion.div>
    )
  }

  const inputClass = (field) =>
    `w-full bg-charcoal-800 border rounded-sm px-4 py-3 text-sm text-white placeholder-charcoal-600 focus:outline-none transition-colors ${
      errors[field] ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-charcoal-400">Full Name</label>
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="text" name="name" value={form.name} onChange={handleChange}
              placeholder="Your Name" className={`${inputClass('name')} pl-9`} />
          </div>
          {errors.name && <p className="text-red-400 text-xs">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-charcoal-400">Email</label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" className={`${inputClass('email')} pl-9`} />
          </div>
          {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-charcoal-400">Subject</label>
        <div className="relative">
          <FaCommentAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
          <input type="text" name="subject" value={form.subject} onChange={handleChange}
            placeholder="How can we help?" className={`${inputClass('subject')} pl-9`} />
        </div>
        {errors.subject && <p className="text-red-400 text-xs">{errors.subject}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-charcoal-400">Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={5}
          placeholder="Tell us about your inquiry, event, or feedback..."
          className={`${inputClass('message')} resize-none`} />
        {errors.message && <p className="text-red-400 text-xs">{errors.message}</p>}
      </div>

      <Button type="submit" className="w-full !justify-center">Send Message</Button>
    </form>
  )
}

export function ContactInfo() {
  const socials = [
    { icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: FaFacebookF, url: 'https://facebook.com', label: 'Facebook' },
    { icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: FaYoutube, url: 'https://youtube.com', label: 'YouTube' },
  ]

  return (
    <div className="space-y-8">
      {/* Address / Phone / Email */}
      <div className="space-y-5">
        {[
          { icon: FaMapMarkerAlt, label: 'Our Location', value: '123 Royal Avenue, Downtown District, Metropolis, MP 10001' },
          { icon: FaPhoneAlt, label: 'Phone Number', value: '+1 (555) 234-5678' },
          { icon: FaEnvelope, label: 'Email Address', value: 'reservations@royalspice.com' },
        ].map((item) => (
          <div key={item.label} className="flex gap-4 items-start">
            <div className="w-11 h-11 shrink-0 bg-charcoal-800 border border-charcoal-700 rounded-full flex items-center justify-center text-gold-400">
              <item.icon size={14} />
            </div>
            <div>
              <p className="text-xs text-charcoal-500 uppercase tracking-wide mb-0.5">{item.label}</p>
              <p className="text-charcoal-200 text-sm">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Business Hours */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <FaClock className="text-gold-500" />
          <h4 className="font-display text-lg text-white">Opening Hours</h4>
        </div>
        <ul className="space-y-3">
          {businessHours.map((item) => (
            <li key={item.day} className="flex justify-between text-sm border-b border-charcoal-800 pb-3 last:border-0 last:pb-0">
              <span className="text-charcoal-300">{item.day}</span>
              <span className="text-gold-400 font-medium">{item.hours}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Socials */}
      <div>
        <p className="text-xs uppercase tracking-wider text-charcoal-500 mb-3">Follow Us</p>
        <div className="flex gap-3">
          {socials.map(({ icon: Icon, url, label }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-charcoal-700 text-charcoal-300 hover:border-gold-500 hover:text-gold-400 transition-colors">
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

// Google Maps placeholder with restaurant pin style
export function MapPlaceholder() {
  return (
    <div className="relative w-full h-72 md:h-96 rounded-sm overflow-hidden bg-charcoal-800 border border-charcoal-700">
      {/* Decorative map grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,153,44,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(212,153,44,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Stylized map roads */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#d4992c" strokeWidth="2"/>
        <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#d4992c" strokeWidth="1.5"/>
        <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#d4992c" strokeWidth="1.5"/>
        <line x1="0" y1="30%" x2="100%" y2="30%" stroke="#d4992c" strokeWidth="1"/>
        <line x1="0" y1="70%" x2="100%" y2="70%" stroke="#d4992c" strokeWidth="1"/>
        <rect x="55%" y="40%" width="18%" height="12%" fill="rgba(212,153,44,0.08)" stroke="#d4992c" strokeWidth="0.5"/>
      </svg>
      {/* Pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,153,44,0.6)] mb-1">
          <FaMapMarkerAlt className="text-charcoal-950" size={18} />
        </div>
        <div className="bg-charcoal-900 border border-gold-700 text-white text-xs px-3 py-1.5 rounded-md whitespace-nowrap shadow-lg">
          Royal Spice Restaurant
        </div>
      </div>
      <p className="absolute bottom-3 right-3 text-[10px] text-charcoal-600 bg-charcoal-900/80 px-2 py-1 rounded">
        Map placeholder — integrate Google Maps API
      </p>
    </div>
  )
}
