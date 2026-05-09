import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { PriceTick, ChangeIndicator, CardSkeleton, StatsSkeleton, ChartSkeleton, ListSkeleton } from '../components/SkeletonLoader'
import toast from 'react-hot-toast'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] } })

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-card/90 backdrop-blur-xl border border-border-hover rounded-xl px-4 py-2 shadow-2xl text-xs">
      <p className="text-text-muted mb-0.5">{label}</p>
      <p className="text-success font-bold text-base">₹{payload[0].value?.toLocaleString('en-IN')}</p>
    </div>
  )
}

export default function PortfolioPage() {
  const navigate = useNavigate()
  const {
    prices, priceLoading, portfolio, holdings, transactions,
    goldHistory, portfolioHistory, goals, activeSIPs,
    getGoldChange, getSilverChange,
  } = useAppStore()

  const goldChange = getGoldChange()
  const silverChange = getSilverChange()
  const [chartView, setChartView] = useState('1Y')

  const totalPL = portfolio.totalValue - holdings.totalInvested
  const totalPLpct = holdings.totalInvested > 0 ? (totalPL / holdings.totalInvested * 100) : 0

  if (priceLoading) {
    return <div className="space-y-6 pb-6"><CardSkeleton /><StatsSkeleton /><ChartSkeleton /><ListSkeleton /></div>
  }

  return (
    <div className="space-y-6 pb-6">

      {/* ── Main Portfolio Card ── */}
      <motion.section {...fadeUp(0)} className="relative p-6 rounded-[28px] bg-gradient-to-br from-[#181818] to-[#101010] border border-white/[0.08] shadow-[0_20px_40px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Glowing Accents */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/15 rounded-full blur-[90px]" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#22C55E]/10 rounded-full blur-[90px]" />

        <div className="relative z-10 flex justify-between items-start">
          <div>
            <p className="text-[11px] text-text-secondary font-bold uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              Portfolio Value
              <span className="w-1.5 h-1.5 bg-success rounded-full shadow-[0_0_8px_#22C55E] animate-pulse"></span>
            </p>
            <PriceTick value={portfolio.totalValue} prevValue={portfolio.totalValue} size="text-[40px] font-black tracking-tighter" className="bg-gradient-to-r from-[#FBBF24] via-[#D4AF37] to-[#F59E0B] bg-clip-text text-transparent drop-shadow-sm" />

            <div className="flex items-center gap-2 mt-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-bold shadow-sm ${totalPL >= 0 ? 'bg-success/10 border border-success/20 text-success' : 'bg-error/10 border border-error/20 text-error'}`}>
                {totalPL >= 0 ? '▲' : '▼'} ₹{Math.abs(totalPL).toLocaleString('en-IN', { maximumFractionDigits: 0 })} ({totalPLpct >= 0 ? '+' : ''}{totalPLpct.toFixed(2)}%)
              </span>
            </div>
          </div>

          {/* Decorative Animated 3D Gold Bar / Icon Area */}
          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [12, 18, 12] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-primary/30 to-transparent border border-primary/40 flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            <span className="text-4xl filter drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">🪙</span>
          </motion.div>
        </div>

        {/* Mini Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-white/[0.06]">
          <div>
            <p className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">Invested</p>
            <p className="text-sm font-bold text-white mt-0.5">₹{holdings.totalInvested.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">Total Gold</p>
            <p className="text-sm font-bold text-primary mt-0.5">{holdings.goldGrams.toFixed(4)}g</p>
          </div>
        </div>
      </motion.section>

      {/* ── Quick Actions (Horizontal Scroll) ── */}
      <motion.section {...fadeUp(0.05)} className="w-[calc(100%+2rem)] -ml-4 px-4 overflow-x-auto hide-scrollbar">
        <div className="flex gap-4 pb-2 w-max">
          {[
            { icon: '➕', label: 'Buy Gold', bg: 'bg-gradient-to-br from-primary/20 to-primary/5', border: 'border-primary/30', color: 'text-primary', act: () => navigate('/shop') },
            { icon: '🔄', label: 'Start SIP', bg: 'bg-gradient-to-br from-info/20 to-info/5', border: 'border-info/30', color: 'text-info', act: () => navigate('/sip') },
            { icon: '💸', label: 'Sell Gold', bg: 'bg-gradient-to-br from-white/10 to-transparent', border: 'border-white/10', color: 'text-white', act: () => toast('Sell Gold feature coming soon!') },
            { icon: '🎁', label: 'Refer', bg: 'bg-gradient-to-br from-success/20 to-success/5', border: 'border-success/30', color: 'text-success', act: () => navigate('/profile') },
          ].map((action, i) => (
            <button key={i} onClick={action.act} className="flex flex-col items-center gap-2.5 active:scale-90 transition-all duration-200 min-w-[76px] group">
              <div className={`w-[60px] h-[60px] rounded-[22px] ${action.bg} ${action.color} flex items-center justify-center text-[26px] border ${action.border} shadow-lg group-hover:shadow-[0_8px_20px_rgba(255,255,255,0.05)]`}>
                <span className="group-active:scale-95 transition-transform">{action.icon}</span>
              </div>
              <span className="text-[11px] font-bold text-text-secondary tracking-wide">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.section>

      {/* ── Live Market Section ── */}
      <motion.section {...fadeUp(0.1)} className="grid grid-cols-2 gap-3.5">
        {[
          { title: 'Gold 24K', price: prices.gold24k, prev: prices.gold24kPrev, change: goldChange, icon: '🪙', color: '#D4AF37' },
          { title: 'Silver 999', price: prices.silver, prev: prices.silverPrev, change: silverChange, icon: '🪩', color: '#94A3B8' },
        ].map((market, i) => (
          <div key={i} className="bg-[#121212] p-4 rounded-[22px] border border-white/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.3)] relative overflow-hidden group hover:border-white/10 transition-colors">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/5 rounded-full blur-[20px]" />
            <div className="absolute top-0 right-0 p-3 opacity-20 text-3xl transition-transform group-hover:scale-110">{market.icon}</div>
            
            <p className="text-[11px] text-text-secondary font-bold uppercase tracking-wider mb-2">{market.title}</p>
            <PriceTick value={market.price} prevValue={market.prev} size="text-[19px] font-black tracking-tight" />
            <div className="mt-1">
              <ChangeIndicator change={market.change.change} pct={market.change.pct} size="text-[10px]" />
            </div>
            {/* Shimmer mini chart */}
            <div className="mt-4 w-full h-[32px] flex items-end gap-[3px]">
              {[...Array(16)].map((_, j) => (
                <div key={j} className="flex-1 rounded-t-[2px]" style={{ height: (30 + Math.random() * 70) + '%', backgroundColor: market.change.change >= 0 ? '#22C55E' : '#EF4444', opacity: 0.15 + (j/30) }} />
              ))}
            </div>
          </div>
        ))}
      </motion.section>

      {/* ── Portfolio Growth Chart ── */}
      <motion.section {...fadeUp(0.15)} className="bg-[#121212] p-5 rounded-[24px] border border-white/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-[13px] font-bold text-white tracking-wide">Portfolio Growth</h3>
          <span className="text-[10px] font-bold text-success bg-success/10 border border-success/20 px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.15)]">+12.4%</span>
        </div>

        <div className="w-full h-[180px] mb-5 relative">
          <div className="absolute inset-0 bg-primary/5 blur-[50px] rounded-full pointer-events-none" />
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={portfolioHistory} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <Tooltip content={<ChartTip />} cursor={{ stroke: 'rgba(212,175,55,0.2)', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={3} fill="url(#chartFill)" dot={false} animationDuration={1500} style={{ filter: 'url(#glow)' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Time Filters */}
        <div className="flex items-center justify-between bg-black/40 p-1.5 rounded-[14px] border border-white/[0.02]">
          {['1D', '1W', '1M', '6M', '1Y', 'ALL'].map((tf) => (
            <button key={tf} onClick={() => setChartView(tf)} className={`flex-1 py-1.5 rounded-[10px] text-[11px] font-bold transition-all duration-300 ${chartView === tf ? 'bg-[#1A1A1A] text-primary shadow-[0_2px_10px_rgba(0,0,0,0.5)] border border-primary/20' : 'text-text-secondary hover:text-white'}`}>
              {tf}
            </button>
          ))}
        </div>
      </motion.section>

      {/* ── Active SIP Section ── */}
      {activeSIPs.length > 0 && (
        <motion.section {...fadeUp(0.2)}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-text-primary">Active Auto-Invest</h3>
            <button onClick={() => navigate('/sip')} className="text-[11px] text-primary font-bold uppercase tracking-wider">Manage</button>
          </div>
          <div className="bg-gradient-to-r from-bg-card to-[#161616] p-4 rounded-[20px] border border-border-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] pointer-events-none" />
            <div className="flex justify-between items-start relative z-10">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg">🔄</div>
                <div>
                  <p className="text-[13px] font-bold text-white">{activeSIPs[0].name || 'Gold SIP'}</p>
                  <p className="text-[11px] text-text-muted mt-0.5">₹{activeSIPs[0].amount.toLocaleString('en-IN')} / {activeSIPs[0].frequency}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Next Date</p>
                <p className="text-[12px] font-bold text-white mt-0.5">{activeSIPs[0].nextDate}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border-default/50 flex justify-between">
              <div>
                <p className="text-[10px] text-text-muted">Total Invested</p>
                <p className="text-[12px] font-bold text-white mt-0.5">₹{activeSIPs[0].totalInvested?.toLocaleString('en-IN') || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-text-muted">Accumulated</p>
                <p className="text-[12px] font-bold text-primary mt-0.5">{activeSIPs[0].gramsAccumulated?.toFixed(4) || 0}g</p>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* ── Recent Transactions ── */}
      <motion.section {...fadeUp(0.25)}>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-[13px] font-bold text-white tracking-wide">Recent Transactions</h3>
          <button className="text-[11px] text-primary font-bold uppercase tracking-wider hover:text-white transition-colors">View All</button>
        </div>
        <div className="space-y-0 bg-[#121212] rounded-[24px] border border-white/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden">
          {transactions.slice(0, 5).map((tx, i) => (
            <div key={tx.id} className={`flex items-center justify-between p-4 bg-transparent active:bg-white/[0.02] transition-colors ${i !== transactions.slice(0,5).length - 1 ? 'border-b border-white/[0.04]' : ''}`}>
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-[14px] flex items-center justify-center text-[22px] border ${tx.amount > 0 ? 'bg-success/10 border-success/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]' : 'bg-primary/10 border-primary/20 shadow-[0_0_15px_rgba(212,175,55,0.1)]'}`}>
                  {tx.amount > 0 ? '💸' : '🪙'}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white leading-tight mb-1 tracking-wide">{tx.title}</p>
                  <p className="text-[11px] text-text-secondary font-medium">{tx.date}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <p className={`text-[15px] font-black tracking-tight ${tx.amount > 0 ? 'text-success drop-shadow-[0_0_5px_rgba(34,197,94,0.4)]' : 'text-white'}`}>
                  {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                </p>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded mt-1.5 uppercase tracking-wider ${tx.status === 'Completed' || tx.status === 'SUCCESS' ? 'text-success bg-success/10 border border-success/20' : 'text-text-secondary bg-white/5 border border-white/10'}`}>{tx.status}</span>
              </div>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-10 text-text-secondary text-[13px] font-medium">No transactions yet.</div>
          )}
        </div>
      </motion.section>

    </div>
  )
}
