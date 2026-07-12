import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiCheckCircle, FiLoader } from 'react-icons/fi'

function PaymentCard() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+91',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const validate = () => {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone is required.'
    } else {
      const digitsOnly = formData.phone.replace(/\D/g, '')
      if (!/^\d{10}$/.test(digitsOnly) || !/^[6789]/.test(digitsOnly)) {
        nextErrors.phone = 'Invalid mobile number.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
      setFormData((prev) => ({ ...prev, phone: digitsOnly }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }

    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setShowToast(true)
      navigate('/payment', { state: { amount: 499, merchantName: 'Aitech Payment' } })
    }, 1400)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.16 }}
      className="rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] sm:p-8 lg:sticky lg:top-8"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#0E2D6D]">Payment Details</h2>
        <span className="mt-2 block h-1.5 w-24 rounded-full bg-[#65d600]" />
        <p className="mt-3 text-sm text-slate-500">
          Please enter your details to continue.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">
            Name *
          </label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#65d600] focus:ring-2 focus:ring-[#65d600]/20"
            placeholder="Your full name"
          />
          {errors.name ? <p className="mt-1 text-sm text-red-500">{errors.name}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#65d600] focus:ring-2 focus:ring-[#65d600]/20"
            placeholder="name@example.com"
          />
          {errors.email ? <p className="mt-1 text-sm text-red-500">{errors.email}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="phone">
            Phone *
          </label>
          <div className="flex w-full items-stretch gap-2">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="w-[72px] shrink-0 rounded-xl border border-slate-200 px-2 py-3 text-sm outline-none focus:border-[#65d600] focus:ring-2 focus:ring-[#65d600]/20 sm:w-24"
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
            </select>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              inputMode="numeric"
              maxLength={10}
              pattern="[6789][0-9]{9}"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#65d600] focus:ring-2 focus:ring-[#65d600]/20"
              placeholder="9876543210"
            />
          </div>
          {errors.phone ? <p className="mt-1 text-sm text-red-500">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="amount">
            Amount *
          </label>
          <input
            id="amount"
            value="₹499.00"
            readOnly
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-[#0E2D6D]"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="mt-2 flex h-[56px] w-full items-center justify-center rounded-[16px] bg-[#65d600] px-4 text-lg font-bold text-white transition hover:bg-[#54b900] disabled:cursor-not-allowed disabled:opacity-80"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <FiLoader className="animate-spin" />
              Processing...
            </span>
          ) : (
            'Pay Now'
          )}
        </motion.button>
      </form>

      <AnimatePresence>
        {showToast ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
          >
            <FiCheckCircle />
            Payment request prepared successfully.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}

export default PaymentCard
