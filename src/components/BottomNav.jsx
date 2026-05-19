import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'

const tabs = [
  { path: '/portfolio', label: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4' },
  { path: '/sip', label: 'SIP', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { path: '/shop', label: 'Market', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', hasBadge: true },
  { path: '/profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
]

export default function BottomNav() {
  const location = useLocation()
  const { cart, user } = useAppStore()
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const isAdmin = user?.role === 'admin' || user?.uid === 'admin_test'
  
  const displayTabs = isAdmin ? [...tabs, { path: '/admin', label: 'Admin', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }] : tabs

  return (
    <nav className="fixed bottom-4 left-4 right-4 z-40">
      <div className="bg-[#161616]/85 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] rounded-[28px] overflow-hidden">
        <div className="flex items-center justify-around h-[68px] max-w-lg mx-auto relative px-2">
          {displayTabs.map((tab) => {
            const isActive = location.pathname === tab.path || location.pathname.startsWith(tab.path + '/')
            return (
              <NavLink key={tab.path} to={tab.path} className="relative flex flex-col items-center justify-center gap-1 w-16 h-full no-select z-10">
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute inset-0 bg-primary/10 rounded-2xl m-1 border border-primary/20"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <div className="relative">
                  <svg className={`w-[22px] h-[22px] transition-colors ${isActive ? 'text-[#F5C842]' : 'text-text-muted'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive ? 2 : 1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
                  </svg>
                  {tab.hasBadge && cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] bg-[#F5C842] text-[8px] font-bold text-bg-primary rounded-full flex items-center justify-center px-0.5 shadow-sm shadow-[#F5C842]/50">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className={`text-[9px] font-bold tracking-wide transition-colors ${isActive ? 'text-[#F5C842]' : 'text-text-muted'}`}>{tab.label}</span>
                {isActive && <div className="absolute -bottom-1.5 w-1 h-1 bg-[#F5C842] rounded-full shadow-[0_0_5px_#F5C842]" />}
              </NavLink>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
