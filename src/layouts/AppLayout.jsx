import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useState, createContext, useContext } from 'react'
import Sidebar from '../components/Sidebar'
import BottomNav from '../components/BottomNav'
import TopBar from '../components/TopBar'

export const SidebarContext = createContext()
export const useSidebar = () => useContext(SidebarContext)

const authRoutes = ['/', '/login', '/otp', '/processing', '/success']

const pageVariants = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
}

export default function AppLayout() {
  const location = useLocation()
  const isAuthRoute = authRoutes.includes(location.pathname)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  if (isAuthRoute) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="min-h-dvh"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <SidebarContext.Provider value={{ sidebarCollapsed, setSidebarCollapsed }}>
      <div className="min-h-dvh flex bg-bg-primary">
        {/* Desktop Sidebar */}
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col min-h-dvh transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-64'
        }`}>
          <TopBar onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />

          <main className="flex-1 pb-[72px] lg:pb-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Mobile Bottom Nav */}
        <BottomNav />
      </div>
    </SidebarContext.Provider>
  )
}
