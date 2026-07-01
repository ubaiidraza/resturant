import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaClock, FaUsers, FaUser, FaEnvelope, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa'
import Button from '../common/Button'

const timeSlots = [
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM',
]

const initialForm = {
  name: '', email: '', phone: '', date: '', time: '', guests: 2, occasion: '', notes: '',
}

export default function ReservationForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required.'
    if (!form.phone.trim()) e.phone = 'Phone number is required.'
    if (!form.date) e.date = 'Please select a date.'
    if (!form.time) e.time = 'Please select a time.'
    if (!form.guests || form.guests < 1 || form.guests > 20) e.guests = 'Guests must be between 1 and 20.'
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
        transition={{ duration: 0.5 }}
        className="text-center py-16 px-6"
      >
        <FaCheckCircle className="text-gold-500 text-6xl mx-auto mb-6" />
        <h3 className="font-display text-3xl text-white mb-3">Reservation Confirmed!</h3>
        <p className="text-charcoal-300 mb-2">
          Thank you, <span className="text-gold-400">{form.name}</span>. Your table for{' '}
          <span className="text-gold-400">{form.guests} guests</span> has been reserved.
        </p>
        <p className="text-charcoal-400 text-sm mb-2">
          {form.date} at {form.time}
        </p>
        <p className="text-charcoal-500 text-sm mb-8">
          A confirmation will be sent to <span className="text-charcoal-300">{form.email}</span>
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm(initialForm) }}
          className="text-gold-400 underline text-sm hover:text-gold-300 transition-colors"
        >
          Make another reservation
        </button>
      </motion.div>
    )
  }

  const Field = ({ label, error, children }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-wider text-charcoal-400">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs">{error}</p>}
    </div>
  )

  const inputClass = (field) =>
    `w-full bg-charcoal-800 border rounded-sm px-4 py-3 text-sm text-white placeholder-charcoal-600 focus:outline-none transition-colors ${
      errors[field] ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
    }`

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Full Name" error={errors.name}>
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="text" name="name" value={form.name} onChange={handleChange}
              placeholder="John Smith" className={`${inputClass('name')} pl-9`} />
          </div>
        </Field>
        <Field label="Email Address" error={errors.email}>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="john@example.com" className={`${inputClass('email')} pl-9`} />
          </div>
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Phone Number" error={errors.phone}>
          <div className="relative">
            <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="tel" name="phone" value={form.phone} onChange={handleChange}
              placeholder="+1 (555) 000-0000" className={`${inputClass('phone')} pl-9`} />
          </div>
        </Field>
        <Field label="Number of Guests" error={errors.guests}>
          <div className="relative">
            <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="number" name="guests" value={form.guests} onChange={handleChange}
              min={1} max={20} className={`${inputClass('guests')} pl-9`} />
          </div>
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Preferred Date" error={errors.date}>
          <div className="relative">
            <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs" />
            <input type="date" name="date" value={form.date} onChange={handleChange}
              min={minDate} className={`${inputClass('date')} pl-9`} style={{ colorScheme: 'dark' }} />
          </div>
        </Field>
        <Field label="Preferred Time" error={errors.time}>
          <div className="relative">
            <FaClock className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-600 text-xs pointer-events-none" />
            <select name="time" value={form.time} onChange={handleChange}
              className={`${inputClass('time')} pl-9 appearance-none`}>
              <option value="">Select a time</option>
              {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </Field>
      </div>

      <Field label="Special Occasion (Optional)">
        <select name="occasion" value={form.occasion} onChange={handleChange} className={inputClass('occasion')}>
          <option value="">None / Regular Visit</option>
          <option value="birthday">Birthday Celebration</option>
          <option value="anniversary">Anniversary</option>
          <option value="business">Business Dinner</option>
          <option value="proposal">Proposal</option>
          <option value="other">Other</option>
        </select>
      </Field>

      <Field label="Special Requests (Optional)">
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
          placeholder="Dietary requirements, seating preferences, allergies..."
          className={`${inputClass('notes')} resize-none`} />
      </Field>

      <Button type="submit" className="w-full !justify-center">
        Confirm Reservation
      </Button>
    </form>
  )
}
