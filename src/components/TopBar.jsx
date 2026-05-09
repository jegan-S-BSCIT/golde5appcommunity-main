import { useLocation, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function TopBar({ onToggleSidebar }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { notifications, markNotificationRead, cart } = useAppStore()
  const [showNotifs, setShowNotifs] = useState(false)
  const unread = notifications.filter(n => !n.read).length
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const titles = {
    '/portfolio': 'Dashboard',
    '/sip': 'Gold SIP',
    '/shop': 'Shop',
    '/checkout': 'Checkout',
    '/payment': 'Payment',
    '/profile': 'My Profile',
  }
  const title = titles[location.pathname] || 'GOLDe5'

  return (
    <header className="sticky top-0 z-30 bg-bg-primary/85 backdrop-blur-2xl border-b border-border-default safe-top">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Left */}
        <div className="flex items-center gap-3">
          {/* Mobile logo */}
          <div className="lg:hidden w-8 h-8 rounded-lg gold-gradient flex items-center justify-center shadow-md shrink-0">
            <span className="text-white font-extrabold text-[10px]">G5</span>
          </div>
          {/* Desktop sidebar toggle */}
          <button onClick={onToggleSidebar} className="hidden lg:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-white/[0.04] transition-colors text-text-muted">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-base font-bold text-text-primary tracking-tight no-select">{title}</h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1">
          {/* Cart */}
          {cartCount > 0 && (
            <button onClick={() => navigate('/checkout')} className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/[0.04] transition-colors">
              <svg className="w-[18px] h-[18px] text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 bg-primary text-[9px] font-bold text-bg-primary rounded-full flex items-center justify-center px-1">
                {cartCount}
              </span>
            </button>
          )}

          {/* Notifications */}
          <div className="relative">
            <button onClick={() => setShowNotifs(!showNotifs)} className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/[0.04] transition-colors">
              <svg className="w-[18px] h-[18px] text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-bg-primary" />}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 top-11 w-72 sm:w-80 bg-bg-card border border-border-default rounded-2xl shadow-2xl shadow-black/40 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-border-default flex items-center justify-between">
                      <h3 className="text-sm font-bold text-text-primary">Notifications</h3>
                      {unread > 0 && <span className="text-[9px] font-bold bg-primary/15 text-primary px-2 py-0.5 rounded-full">{unread} new</span>}
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => { markNotificationRead(n.id); setShowNotifs(false) }}
                          className={`w-full text-left px-4 py-3 border-b border-border-default/40 hover:bg-white/[0.02] transition-colors ${!n.read ? 'bg-primary/[0.03]' : ''}`}
                        >
                          <div className="flex items-start gap-2.5">
                            {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />}
                            <div className={!n.read ? '' : 'ml-4'}>
                              <p className="text-[13px] font-semibold text-text-primary leading-snug">{n.title}</p>
                              <p className="text-[11px] text-text-muted mt-0.5">{n.body}</p>
                              <p className="text-[10px] text-text-muted/60 mt-1">{n.time}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
