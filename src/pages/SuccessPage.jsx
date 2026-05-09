import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'

export default function SuccessPage() {
  const navigate  = useNavigate()
  const { transactions } = useAppStore()
  const lastTx    = transactions[0]

  return (
    <div className="min-h-dvh bg-bg-primary flex flex-col items-center justify-center px-5 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-success/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/15 rounded-full blur-[60px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm text-center space-y-5">
        {/* Success Icon */}
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="w-24 h-24 rounded-full bg-success/15 border-2 border-success/30 flex items-center justify-center mx-auto">
          <motion.svg initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.5 }}
            className="w-12 h-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <motion.path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </motion.svg>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="text-2xl font-extrabold text-text-primary mb-1">Payment Successful!</h1>
          <p className="text-sm text-text-muted">Your gold has been added to your portfolio</p>
        </motion.div>

        {/* Transaction Details */}
        {lastTx && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="p-4 rounded-2xl bg-bg-card border border-border-default space-y-2.5 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Transaction ID</span>
              <span className="font-mono text-text-primary text-xs">#{lastTx.id.toString().slice(-8)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Amount</span>
              <span className="font-bold text-primary">₹{Math.abs(lastTx.amount).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Date & Time</span>
              <span className="text-text-primary text-xs">{lastTx.date} · {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Status</span>
              <span className="text-success font-bold text-xs">✓ Completed</span>
            </div>
          </motion.div>
        )}

        {/* Confetti dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 15}%`,
              backgroundColor: i % 2 === 0 ? '#D4AF37' : '#22C55E',
            }}
            initial={{ y: 0, opacity: 1, scale: 1 }}
            animate={{ y: -60, opacity: 0, scale: 0.5 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 1.2 }}
          />
        ))}

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="space-y-2">
          <button onClick={() => navigate('/portfolio')}
            className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-bg-primary font-bold text-sm transition-all shadow-md shadow-primary/20 active:scale-[0.98]">
            View Portfolio
          </button>
          <div className="flex gap-2">
            <button onClick={() => navigate('/shop')}
              className="flex-1 py-3 rounded-xl border border-border-default text-text-secondary font-semibold text-sm hover:border-border-hover transition-all">
              Shop More
            </button>
            <button onClick={() => {
              const text = `I just bought gold on GOLDe5! 🪙 Join me and invest in digital gold.\nhttps://golde5.app`
              navigator.share?.({ title: 'I bought gold!', text }) || navigator.clipboard?.writeText(text)
            }} className="flex-1 py-3 rounded-xl border border-border-default text-text-secondary font-semibold text-sm hover:border-border-hover transition-all">
              Share 📤
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
