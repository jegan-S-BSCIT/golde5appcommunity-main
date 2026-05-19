import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { sendOTP, setupRecaptcha } from '../services/authService'
import { useAppStore } from '../store/useAppStore'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const setConfirmationResult = useAppStore(s => s.setConfirmationResult)

  useEffect(() => {
    setupRecaptcha('recaptcha-container')
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit number')
      return
    }
    setError('')
    setLoading(true)
    
    try {
      const result = await sendOTP(phone)
      setConfirmationResult(result)
      toast.success('OTP Sent successfully!')
      navigate('/otp', { state: { phone } })
    } catch (err) {
      console.error(err)
      setError('Failed to send OTP. Please try again.')
      toast.error('Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-dvh bg-bg-primary flex flex-col">
      {/* Hero */}
      <div className="relative h-48 sm:h-56 overflow-hidden rounded-b-[32px]">
        <div className="absolute inset-0 gold-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pt-4">
          <h1 className="text-[#F5C842] text-4xl font-extrabold tracking-tight mb-2 drop-shadow-md">GOLDe5</h1>
          <p className="text-white text-[12px] font-bold tracking-wide uppercase drop-shadow">Your gold is FULLY PROTECTED!</p>
          <p className="text-[#F5C842] text-[10px] uppercase tracking-[0.2em] font-bold mt-1">From the house of SpixCapital</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 sm:px-8 max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mt-8 mb-6"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Welcome back</h2>
          <p className="text-sm text-text-muted leading-relaxed">Choose an account to continue to GOLDe5</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-6"
        >
          <div>
            <label className="block text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2">Secure Mobile Access</label>
            <div className={`flex items-center bg-bg-input border rounded-2xl p-1 transition-all duration-300 ${error ? 'border-error' : 'border-border-default focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20'}`}>
              <div className="flex items-center px-4 border-r border-border-default text-text-primary font-semibold">
                <span className="mr-2 text-lg">🇮🇳</span>
                <span className="text-sm">+91</span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, '').slice(0, 10)
                  setPhone(v)
                  setError('')
                }}
                placeholder="00000 00000"
                className="w-full bg-transparent border-none outline-none py-3.5 px-4 text-text-primary text-base placeholder:text-text-muted/40 tracking-[0.15em]"
              />
            </div>
            {error && <p className="text-error text-xs mt-2 font-medium">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F5C842] hover:bg-[#D4A017] text-[#0A0A0A] font-bold text-base py-3.5 rounded-xl shadow-lg shadow-[#F5C842]/20 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? 'Sending...' : 'Generate OTP'}
            {!loading && (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            )}
          </button>
          
          <div id="recaptcha-container"></div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border-default" />
            <span className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">or</span>
            <div className="flex-1 h-px bg-border-default" />
          </div>

          <button
            type="button"
            className="w-full border border-border-default hover:bg-white/[0.03] text-text-secondary font-semibold text-sm py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Login with Email
          </button>
        </motion.form>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col items-center mt-8 gap-3"
        >
          <div className="flex items-center gap-2 bg-bg-card px-5 py-2 rounded-full border border-border-default">
            <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.12em]">AES-256 Encrypted</span>
          </div>
          <p className="text-[11px] text-text-muted text-center px-8">
            By proceeding, you agree to our <button className="text-primary font-bold hover:underline">Terms</button> & <button className="text-primary font-bold hover:underline">Privacy Policy</button>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
