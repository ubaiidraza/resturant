import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import Button from '../common/Button'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Name is required.'
  if (!f.email.trim()) e.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email.'
  if (!f.subject.trim()) e.subject = 'Subject is required.'
  if (!f.message.trim()) e.message = 'Message is required.'
  return e
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handle = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSent(true)
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center py-16 px-6"
      >
        <FaCheckCircle className="text-gold-400 text-5xl mb-5" />
        <h3 className="font-display text-2xl text-white mb-3">Message Sent!</h3>
        <p className="text-charcoal-300 max-w-sm mb-8">
          Thank you, <span className="text-gold-400">{form.name}</span>. We'll be in touch within 24 hours.
        </p>
        <Button onClick={() => { setForm(initialForm); setSent(false) }} variant="outline">
          Send Another Message
        </Button>
      </motion.div>
    )
  }

  const fields = [
    { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
    { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Reservation inquiry...' },
  ]

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-xs uppercase tracking-widest text-charcoal-400 mb-2">{f.label} *</label>
          <input
            type={f.type}
            name={f.name}
            value={form[f.name]}
            onChange={handle}
            placeholder={f.placeholder}
            className={`w-full bg-charcoal-800 border rounded-sm px-4 py-3 text-sm text-white placeholder-charcoal-600 focus:outline-none transition-colors ${
              errors[f.name] ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
            }`}
          />
          <AnimatePresence>
            {errors[f.name] && (
              <motion.p
                initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="text-red-400 text-xs mt-1"
              >{errors[f.name]}</motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}

      <div>
        <label className="block text-xs uppercase tracking-widest text-charcoal-400 mb-2">Message *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handle}
          rows={5}
          placeholder="How can we help you?"
          className={`w-full bg-charcoal-800 border rounded-sm px-4 py-3 text-sm text-white placeholder-charcoal-600 focus:outline-none transition-colors resize-none ${
            errors.message ? 'border-red-500' : 'border-charcoal-700 focus:border-gold-500'
          }`}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="text-red-400 text-xs mt-1"
            >{errors.message}</motion.p>
          )}
        </AnimatePresence>
      </div>

      <Button type="submit" className="w-full !justify-center">Send Message</Button>
    </form>
  )
}
