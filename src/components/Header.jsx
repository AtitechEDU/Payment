import { motion } from 'framer-motion'

function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8 flex flex-col items-center text-center"
    >
      <div className="mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-none bg-transparent p-0 sm:h-28 sm:w-28">
        <img src="/logo.svg" alt="ATITECH EDU logo" className="h-full w-full object-contain" />
      </div>
      <h1 className="text-2xl font-black leading-tight text-[#0E2D6D] sm:text-3xl lg:text-[2rem]">
        ATITECH EDU PVT LTD
      </h1>
    </motion.div>
  )
}

export default Header
