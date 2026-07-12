import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi'

const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeH1HW8hyhJDV2ntn05uAfk_trf1hE2o2uruek7G0EVIzENzA/viewform?usp=sharing&ouid=109225979195241230918'

function QRPayment() {
  const location = useLocation()
  const navigate = useNavigate()
  const { amount = 499, merchantName = 'Aitech Payment' } = location.state || {}

  const [timeLeft, setTimeLeft] = useState(5 * 60)
  const [status, setStatus] = useState('Waiting for Payment')
  const [paid, setPaid] = useState(false)

  useEffect(() => {
    if (paid) return

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setStatus('Expired')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [paid])

  const formattedTime = useMemo(() => {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0')
    const seconds = String(timeLeft % 60).padStart(2, '0')
    return `${minutes}:${seconds}`
  }, [timeLeft])

  const handlePaid = () => {
    setPaid(true)
    setStatus('Payment Received')
    window.open(formUrl, '_blank', 'noopener,noreferrer')
  }

  const handleDone = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f5f7ff_0%,_#eef2ff_40%,_#f8fafc_100%)] p-3 text-slate-800 sm:p-4 lg:p-6">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.12)]"
      >
        <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
          >
            Back to Home
          </button>
        </div>

        <div className="grid gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-8">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Static QR payment</p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900">{merchantName}</h1>
              </div>
              <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-right">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-emerald-700">Amount</p>
                <p className="text-xl font-bold text-emerald-700">₹{amount}</p>
              </div>
            </div>

            <div className="mt-5 rounded-[24px] border border-slate-200 bg-white p-4 shadow-inner sm:p-5">
              <img
                src="/qr.svg"
                alt="Payment QR code"
                className="mx-auto h-56 w-56 rounded-2xl object-contain sm:h-64 sm:w-64"
              />
            </div>

            <div className="mt-5 rounded-[20px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <p className="font-semibold">Scan this QR code to complete your payment.</p>
              <p className="mt-2">Please pay exactly ₹{amount} to the linked UPI account.</p>
              <p className="mt-3 leading-6">
                If you have already completed the payment, please click the "I Have Paid" button and upload your payment screenshot for verification.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-slate-900 p-5 text-white shadow-[0_20px_45px_rgba(15,23,42,0.18)] sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              <FiClock className="h-4 w-4" /> Payment status
            </div>

            <div className="mt-5 rounded-[20px] border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm text-slate-300">Merchant</p>
              <p className="mt-1 text-lg font-semibold text-white">{merchantName}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                <span>Amount</span>
                <span className="font-semibold text-white">₹{amount}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                <span>Status</span>
                <span className="font-semibold text-white">{status}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                <span>Time left</span>
                <span className="font-semibold text-white">{formattedTime}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={handlePaid}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] bg-emerald-500 px-4 font-semibold text-white transition hover:bg-emerald-400"
              >
                <FiCheckCircle /> I have paid
              </button>
              <button
                onClick={handleDone}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] border border-white/15 bg-white/10 px-4 font-semibold text-slate-200 transition hover:bg-white/20"
              >
                <FiXCircle /> Cancel Payment
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default QRPayment
