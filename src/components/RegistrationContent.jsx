import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const benefits = [
  'Practical Skills',
  'Industry Exposure',
  'Certifications',
  'Internships',
  'Career-Oriented Learning',
]

const highlights = [
  'Confirm Your Enrollment',
  'Access Industry-Focused Learning',
  'Enhance Your Skills & Career Readiness',
  'Join a Community of Future Professionals',
]

function RegistrationContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08 }}
      className="space-y-8"
    >
      <section>
        <div className="mb-4 inline-flex flex-col">
          <h2 className="text-3xl font-semibold text-[#0E2D6D] sm:text-4xl">
            Registration
          </h2>
          <span className="mt-2 h-1.5 w-24 rounded-full bg-[#65d600]" />
        </div>

        <div className="space-y-4 text-[1rem] leading-8 text-slate-600">
          <p>
            Welcome to ATITECH EDU PVT LTD! Congratulations on taking an
            important step toward your professional and career growth.
          </p>
          <p>
            This payment is for your Program Registration, which confirms your
            enrollment and reserves your place in the selected program.
          </p>
          <p>
            Once your registration is successfully completed, our team will guide
            you through the onboarding process and provide access to:
          </p>
          <ul className="grid gap-2 pl-5 sm:grid-cols-2">
            {['Resources', 'Training', 'Mentorship', 'Internship opportunities'].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-[#65d600]" />
                  <span>{item}</span>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="rounded-[20px] border border-slate-100 bg-slate-50 p-6">
        <h3 className="mb-4 text-xl font-semibold text-[#0E2D6D]">
          At ATITECH EDU PVT LTD, we are committed to helping students gain:
        </h3>
        <ul className="grid gap-2 text-slate-600 sm:grid-cols-2">
          {benefits.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <FiCheckCircle className="text-[#65d600]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4 text-slate-600">
        <ul className="space-y-3">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
              <FiCheckCircle className="text-[#65d600]" />
              <span className="font-medium text-slate-700">{item}</span>
            </li>
          ))}
        </ul>

        <p className="leading-8">
          Thank you for choosing ATITECH EDU PVT LTD as your partner in growth
          and success.
        </p>
        <p className="font-semibold text-[#0E2D6D]">
          Welcome to the ATITECH EDU PVT LTD Family!
        </p>

        <p className="italic text-slate-500">
          Registration Fee of ₹499 confirms your enrollment and is subject to
          the program&apos;s terms and conditions.
        </p>

        <div className="pt-2 text-slate-700">
          <p className="font-semibold">Team ATITECH EDU PVT LTD</p>
          <p className="mt-1 text-sm text-slate-500">
            Empowering Talent. Enabling Success.
          </p>
        </div>
      </section>
    </motion.div>
  )
}

export default RegistrationContent
