import { motion } from 'framer-motion'
import { FaLinkedinIn, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { FiMail, FiPhone } from 'react-icons/fi'

const phoneNumbers = ['+91 6395804360', '+91 6397964720']
const whatsappNumber = '916397964720'
const whatsappMessage = 'Hello ATITECH EDU Pvt. Ltd. Team,%0AI am ready to enroll in your batch and would like to proceed with the purchase. Kindly share the details for the next steps. Looking forward to being a part of your learning program..'

const socialLinks = [
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/atitechcompany/' },
  { label: 'Twitter/X', icon: FaTwitter, href: 'https://x.com/AtitechEDU' },
  {
    label: 'WhatsApp',
    icon: FaWhatsapp,
    href: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
  },
]

function ContactSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14 }}
      className="mt-10 space-y-6"
    >
      <div className="flex flex-wrap items-center gap-3">
        {socialLinks.map(({ label, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0E2D6D] shadow-sm transition hover:-translate-y-1 hover:bg-[#0E2D6D] hover:text-white"
            aria-label={label}
          >
            <Icon className="text-lg" />
          </a>
        ))}
      </div>

      <div className="space-y-3 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <FiMail className="text-[#65d600]" />
          <a href="mailto:atitech.edu.pvt.ltd@gmail.com" className="hover:text-[#0E2D6D]">
            atitech.edu.pvt.ltd@gmail.com
          </a>
        </div>
        <div className="flex items-start gap-3">
          <FiPhone className="mt-1 text-[#65d600]" />
          <div className="flex flex-col gap-2">
            {phoneNumbers.map((number) => (
              <a
                key={number}
                href={`tel:${number.replace(/\s+/g, '')}`}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-[#65d600] hover:text-[#0E2D6D]"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#65d600]">Call</span>
                <span>{number}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600">
        <p className="font-semibold text-[#0E2D6D]">Terms &amp; Conditions</p>
        <p>
          You agree to share information entered on this page with
          ATITECH EDU PVT LTD and Razorpay, adhering to
          applicable laws.
        </p>
        <a href="#" className="inline-flex font-medium text-[#0E2D6D] hover:underline">
          Merchant Business Policies
        </a>
      </div>
    </motion.section>
  )
}

export default ContactSection
