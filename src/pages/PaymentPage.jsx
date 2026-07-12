import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle, FiSmartphone } from 'react-icons/fi'

function PaymentPage({ amount = 499, merchantName = 'Aitech Payment' }) {
  const navigate = useNavigate()
  const methods = [
    {
      id: 'upi',
      label: 'UPI',
      icon: FiSmartphone,
      accent: 'bg-violet-50 text-violet-700',
      detail: 'Pay instantly using any UPI app',
    },
  ]

  const handleContinue = () => {
    navigate('/qr-payment', { state: { amount, merchantName } })
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f5f7ff_0%,_#eef2ff_40%,_#f8fafc_100%)] p-3 text-slate-800 sm:p-4 lg:p-6">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[32px] border border-slate-200/80 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.12)]"
      >
        <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 via-white to-slate-50 px-4 py-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
          >
            <FiArrowLeft /> Back
          </button>
        </div>

        <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Secure payment</p>
                  <h1 className="mt-2 text-2xl font-semibold text-slate-900">{merchantName}</h1>
                  <p className="mt-2 text-sm text-slate-500">Fast, safe, and simple checkout for your payment.</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-right">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-emerald-700">Amount</p>
                  <p className="text-xl font-bold text-emerald-700">₹{amount}</p>
                </div>
              </div>

              <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <FiCheckCircle className="h-4 w-4 text-emerald-500" />
                  <p className="text-sm font-semibold text-slate-700">Choose your payment method</p>
                </div>
                <div className="mt-4 space-y-3">
                  {methods.map((method, index) => {
                    const Icon = method.icon
                    return (
                      <motion.button
                        key={method.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 * index }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={method.id === 'upi' ? handleContinue : undefined}
                        className="flex w-full items-center justify-between rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300 hover:shadow-md"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`rounded-2xl p-2 ${method.accent}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="font-semibold text-slate-900">{method.label}</p>
                            <p className="text-sm text-slate-500">{method.detail}</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-slate-400">›</span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-slate-900 p-5 text-white shadow-[0_20px_45px_rgba(15,23,42,0.18)] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Payment summary</p>
              <div className="mt-6 rounded-[20px] border border-white/10 bg-white/10 p-4 backdrop-blur">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Merchant</span>
                  <span className="font-semibold text-white">{merchantName}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                  <span>Amount</span>
                  <span className="font-semibold text-white">₹{amount}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                  <span>Mode</span>
                  <span className="font-semibold text-white">UPI</span>
                </div>
              </div>

              <div className="mt-6 rounded-[20px] border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                <p className="font-semibold">Important</p>
                <p className="mt-2">This is a static QR-based payment flow. Please pay exactly ₹{amount} using the QR shown on the next screen.</p>
              </div>

              <button
                onClick={handleContinue}
                className="mt-6 flex h-[52px] w-full items-center justify-center rounded-[16px] bg-emerald-500 px-4 font-semibold text-white transition hover:bg-emerald-400"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default PaymentPage
