import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function SplashPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login'), 3200)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center relative overflow-hidden gold-gradient">
      {/* Ambient Glow */}
      <div className="absolute top-[-20%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-white opacity-10 blur-[100px]" />
      <div className="absolute bottom-[-20%] right-[-15%] w-[70vw] h-[70vw] rounded-full bg-amber-100 opacity-15 blur-[120px]" />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-[0_8px_40px_rgba(141,75,0,0.5)] flex items-center justify-center mb-6 border-2 border-amber-300/30">
          <span className="text-4xl sm:text-5xl font-extrabold text-amber-800 tracking-tight">G5</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold text-white tracking-[0.08em] drop-shadow-lg"
        >
          GOLDe5
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-amber-100/90 text-sm sm:text-base mt-2 font-medium tracking-wide"
        >
          Your gold is FULLY PROTECTED!
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-amber-100/60 text-xs mt-1"
        >
          From the house of SpixCapital
        </motion.p>
      </motion.div>

      {/* Loading Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-16 sm:bottom-20 flex flex-col items-center gap-3"
      >
        <div className="w-40 h-[3px] bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-1/3 h-full bg-white/70 rounded-full"
          />
        </div>
        <p className="text-[10px] text-amber-100/60 tracking-[0.25em] uppercase font-semibold">Securing your wealth...</p>
      </motion.div>
    </div>
  )
}
