import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { PriceTick, ChangeIndicator, CardSkeleton, StatsSkeleton, ChartSkeleton, ListSkeleton } from '../components/SkeletonLoader'
import { getChange } from '../services/priceEngine'
import toast from 'react-hot-toast'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.3, ease: 'easeOut' } })

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-card border border-border-hover rounded-xl px-3 py-2 shadow-2xl text-xs">
      <p className="text-text-muted mb-0.5">{label}</p>
      <p className="text-primary font-bold">₹{payload[0].value?.toLocaleString('en-IN')}</p>
    </div>
  )
}

// ── Withdraw Modal ──────────────────────────────────────────────────────────
function WithdrawModal({ onClose }) {
  const { holdings, withdraw } = useAppStore()
  const [amount, setAmount] = useState('')
  const [step, setStep] = useState(1) // 1=enter, 2=confirm
  const val = Number(amount)

  const handleConfirm = () => {
    if (val <= 0 || val > holdings.cashBalance) { toast.error('Invalid amount'); return }
    withdraw(val)
    toast.success(`₹${val.toLocaleString('en-IN')} withdrawal initiated!`, { icon: '🏧' })
    onClose()
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}>
      <motion.div className="w-full max-w-sm bg-bg-card rounded-2xl border border-border-default p-5 space-y-4"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-text-primary">Withdraw Funds</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 text-text-muted">✕</button>
        </div>
        <div className="p-3 rounded-xl bg-bg-surface border border-border-default flex items-center justify-between">
          <span className="text-xs text-text-muted">Available Balance</span>
          <span className="text-sm font-bold text-text-primary">₹{holdings.cashBalance.toLocaleString('en-IN')}</span>
        </div>
        {step === 1 ? (
          <>
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1.5">Amount (₹)</label>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount"
                className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-3 text-base font-bold text-text-primary outline-none focus:border-primary transition-all" />
              <div className="flex gap-2 mt-2">
                {[1000, 5000, 10000, 25000].map(q => (
                  <button key={q} onClick={() => setAmount(q)} className="flex-1 py-1.5 rounded-lg text-[10px] font-bold border border-border-default hover:border-primary hover:text-primary text-text-muted transition-all">₹{(q/1000).toFixed(0)}K</button>
                ))}
              </div>
            </div>
            <button onClick={() => { if (!val || val <= 0 || val > holdings.cashBalance) { toast.error('Invalid amount'); return } setStep(2) }}
              className="w-full py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all shadow-md shadow-primary/20 active:scale-[0.98]">
              Continue
            </button>
          </>
        ) : (
          <>
            <div className="p-4 rounded-xl bg-bg-surface border border-border-default space-y-2">
              <div className="flex justify-between text-sm"><span className="text-text-muted">Amount</span><span className="font-bold text-text-primary">₹{val.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-sm"><span className="text-text-muted">To Account</span><span className="font-bold text-text-primary">**** 4521</span></div>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Processing</span><span className="text-warning font-semibold">1-2 Business Days</span></div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-border-default text-text-secondary font-semibold text-sm hover:border-border-hover transition-all">Back</button>
              <button onClick={handleConfirm} className="flex-1 py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all active:scale-[0.98]">Confirm</button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

// ── Add Funds Modal ─────────────────────────────────────────────────────────
function AddFundsModal({ onClose }) {
  const { addFunds } = useAppStore()
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('upi')
  const val = Number(amount)

  const handleAdd = () => {
    if (!val || val < 100) { toast.error('Minimum ₹100'); return }
    addFunds(val)
    toast.success(`₹${val.toLocaleString('en-IN')} added to wallet!`, { icon: '💳' })
    onClose()
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}>
      <motion.div className="w-full max-w-sm bg-bg-card rounded-2xl border border-border-default p-5 space-y-4"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-text-primary">Add Funds</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 text-text-muted">✕</button>
        </div>
        <div className="flex bg-bg-surface rounded-xl p-1 gap-1">
          {[['upi','UPI'],['netbanking','Net Banking'],['card','Card']].map(([k,l]) => (
            <button key={k} onClick={() => setMethod(k)} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${k === method ? 'bg-primary/15 text-primary' : 'text-text-muted'}`}>{l}</button>
          ))}
        </div>
        <div>
          <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1.5">Amount (₹)</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Minimum ₹100"
            className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-3 text-base font-bold text-text-primary outline-none focus:border-primary transition-all" />
          <div className="flex gap-2 mt-2">
            {[5000, 10000, 25000, 50000].map(q => (
              <button key={q} onClick={() => setAmount(q)} className="flex-1 py-1.5 rounded-lg text-[10px] font-bold border border-border-default hover:border-primary hover:text-primary text-text-muted transition-all">₹{(q/1000).toFixed(0)}K</button>
            ))}
          </div>
        </div>
        <button onClick={handleAdd} className="w-full py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all shadow-md shadow-primary/20 active:scale-[0.98]">
          Add ₹{val > 0 ? val.toLocaleString('en-IN') : '—'}
        </button>
      </motion.div>
    </motion.div>
  )
}

// ── Main Page ───────────────────────────────────────────────────────────────
export default function PortfolioPage() {
  const navigate = useNavigate()
  const {
    prices, priceLoading, portfolio, holdings, transactions,
    goldHistory, portfolioHistory, goals,
    getGoldChange, getSilverChange,
    showWithdrawModal, showAddFundsModal, setModal,
  } = useAppStore()

  const goldChange   = getGoldChange()
  const silverChange = getSilverChange()
  const [txFilter, setTxFilter] = useState('all')
  const [chartView, setChartView] = useState('portfolio') // 'portfolio' | 'gold'

  const allocationData = useMemo(() => {
    if (!portfolio.totalValue) return []
    const gPct = Math.round((portfolio.goldValue   / portfolio.totalValue) * 100)
    const sPct = Math.round((portfolio.silverValue  / portfolio.totalValue) * 100)
    const cPct = 100 - gPct - sPct
    return [
      { name: 'Gold',   value: gPct, color: '#D4AF37' },
      { name: 'Silver', value: sPct, color: '#94A3B8' },
      { name: 'Cash',   value: cPct, color: '#22C55E' },
    ]
  }, [portfolio])

  const totalPL    = portfolio.totalValue - holdings.totalInvested
  const totalPLpct = holdings.totalInvested > 0 ? (totalPL / holdings.totalInvested * 100) : 0

  const filteredTx = useMemo(() =>
    txFilter === 'all' ? transactions : transactions.filter(t => t.type === txFilter)
  , [transactions, txFilter])

  const txIcons = { buy: '🪙', sell: '💸', deposit: '🏦', withdraw: '🏧', sip: '🔄', referral: '🎁' }

  if (priceLoading) {
    return <div className="space-y-5"><CardSkeleton /><StatsSkeleton /><ChartSkeleton /><ListSkeleton /></div>
  }

  return (
    <>
      <div className="space-y-5">
        {/* Portfolio Hero Card */}
        <motion.section {...fadeUp(0)} className="relative p-5 sm:p-6 rounded-2xl bg-bg-card border border-border-default overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-[60px]" />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-primary/5 rounded-full blur-[40px]" />
          <div className="relative z-10">
            <p className="text-[11px] text-text-muted font-semibold uppercase tracking-wider mb-1">Total Portfolio Value</p>
            <PriceTick value={portfolio.totalValue} prevValue={portfolio.totalValue} size="text-3xl sm:text-4xl" />
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${totalPL >= 0 ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                {totalPL >= 0 ? '▲' : '▼'} {totalPL >= 0 ? '+' : ''}₹{Math.abs(totalPL).toLocaleString('en-IN', { maximumFractionDigits: 0 })} ({totalPLpct >= 0 ? '+' : ''}{totalPLpct.toFixed(2)}%)
              </span>
              <span className="text-[10px] text-text-muted">All time · Invested ₹{holdings.totalInvested.toLocaleString('en-IN')}</span>
            </div>
            {/* Holdings mini row */}
            <div className="flex gap-4 mt-3">
              <div><p className="text-[10px] text-text-muted">Gold</p><p className="text-xs font-bold text-primary">{holdings.goldGrams.toFixed(4)}g</p></div>
              <div><p className="text-[10px] text-text-muted">Silver</p><p className="text-xs font-bold text-text-secondary">{holdings.silverGrams.toFixed(2)}g</p></div>
              <div><p className="text-[10px] text-text-muted">Wallet</p><p className="text-xs font-bold text-success">₹{holdings.cashBalance.toLocaleString('en-IN')}</p></div>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex gap-2 mt-5 flex-wrap">
            <button onClick={() => navigate('/shop')} className="flex-1 min-w-[100px] py-3 rounded-xl bg-primary hover:bg-primary-dark text-bg-primary font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/25 active:scale-[0.97]">
              <span className="text-base">+</span> Buy Gold
            </button>
            <button onClick={() => setModal('showWithdrawModal', true)} className="flex-1 min-w-[100px] py-3 rounded-xl border border-border-default hover:border-primary/50 hover:text-primary text-text-secondary font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-[0.97]">
              🏧 Withdraw
            </button>
            <button onClick={() => setModal('showAddFundsModal', true)} className="flex-1 min-w-[100px] py-3 rounded-xl border border-border-default hover:border-success/50 hover:text-success text-text-secondary font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-[0.97]">
              💳 Add Funds
            </button>
          </div>
        </motion.section>

        {/* Live Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Gold 24K', value: prices.gold24k, prev: prices.gold24kPrev, sub: '/gram', change: goldChange, icon: '🪙' },
            { label: 'Silver',   value: prices.silver,  prev: prices.silverPrev,  sub: '/gram', change: silverChange, icon: '🪩' },
            { label: 'My Gold',  isGrams: true, grams: holdings.goldGrams,   val: portfolio.goldValue,   icon: '📊' },
            { label: 'Cash',     isCash: true,  cash: holdings.cashBalance, icon: '💰' },
          ].map((s, i) => (
            <motion.div key={i} {...fadeUp(0.04 * (i + 1))} className="p-4 rounded-xl bg-bg-card border border-border-default hover:border-border-hover transition-colors">
              <span className="text-lg mb-2 block">{s.icon}</span>
              <p className="text-[10px] text-text-muted font-semibold uppercase tracking-wider mb-1">{s.label}</p>
              {s.isGrams ? (
                <>
                  <p className="text-sm font-bold text-text-primary">{s.grams.toFixed(4)}g</p>
                  <p className="text-[10px] text-text-muted mt-0.5">≈ ₹{s.val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                </>
              ) : s.isCash ? (
                <>
                  <p className="text-sm font-bold text-success">₹{s.cash.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-text-muted mt-0.5">available</p>
                </>
              ) : (
                <>
                  <PriceTick value={s.value} prevValue={s.prev} size="text-base" />
                  {s.change && <ChangeIndicator change={s.change.change} pct={s.change.pct} size="text-[10px]" />}
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* Chart + Allocation */}
        <motion.section {...fadeUp(0.1)} className="p-5 rounded-2xl bg-bg-card border border-border-default">
          {/* Chart Toggle */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex bg-bg-surface rounded-xl p-1 gap-1">
              {[['portfolio','Portfolio'],['gold','Gold Live']].map(([k,l]) => (
                <button key={k} onClick={() => setChartView(k)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${chartView === k ? 'bg-primary/15 text-primary' : 'text-text-muted'}`}>{l}</button>
              ))}
            </div>
            <div className="flex items-center gap-1 text-[9px] text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />LIVE
            </div>
          </div>

          {chartView === 'portfolio' ? (
            <>
              <p className="text-xs font-bold text-text-primary mb-1">Portfolio Growth — 12 Months</p>
              <div className="w-full h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="portFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#71717A' }} axisLine={false} tickLine={false} interval={2} />
                    <YAxis tick={{ fontSize: 9, fill: '#71717A' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                    <Tooltip content={<ChartTip />} />
                    <Area type="monotone" dataKey="value" stroke="#22C55E" strokeWidth={2} fill="url(#portFill)" dot={false} animationDuration={500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-bold text-text-primary">Gold 24K — Intraday</p>
                <PriceTick value={prices.gold24k} prevValue={prices.gold24kPrev} size="text-sm" />
                <ChangeIndicator change={goldChange.change} pct={goldChange.pct} size="text-[10px]" />
              </div>
              <div className="w-full h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={goldHistory.slice(-80)} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#71717A' }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                    <YAxis tick={{ fontSize: 9, fill: '#71717A' }} axisLine={false} tickLine={false} domain={['dataMin - 20', 'dataMax + 20']} tickFormatter={v => `₹${v}`} />
                    <Tooltip content={<ChartTip />} />
                    <Area type="monotone" dataKey="price" stroke="#D4AF37" strokeWidth={2} fill="url(#goldFill)" dot={false} animationDuration={300} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {/* Allocation Bar */}
          <div className="mt-4 pt-4 border-t border-border-default">
            <p className="text-xs font-bold text-text-primary mb-2">Asset Allocation</p>
            <div className="flex rounded-full h-2.5 overflow-hidden gap-0.5">
              {allocationData.map(a => (
                <motion.div key={a.name} initial={{ width: 0 }} animate={{ width: `${a.value}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full" style={{ backgroundColor: a.color }} title={`${a.name}: ${a.value}%`} />
              ))}
            </div>
            <div className="flex gap-4 mt-2">
              {allocationData.map(a => (
                <div key={a.name} className="flex items-center gap-1.5 text-[10px]">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }} />
                  <span className="text-text-muted">{a.name}</span>
                  <span className="font-bold text-text-primary">{a.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Goals Tracker */}
        {goals.length > 0 && (
          <motion.section {...fadeUp(0.15)} className="p-5 rounded-2xl bg-bg-card border border-border-default">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-text-primary">🎯 Investment Goals</h3>
              <button onClick={() => navigate('/sip')} className="text-[11px] text-primary font-semibold hover:underline">Manage →</button>
            </div>
            <div className="space-y-3">
              {goals.map(goal => {
                const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100))
                return (
                  <div key={goal.id}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span>{goal.icon}</span>
                        <span className="text-xs font-semibold text-text-primary">{goal.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-text-primary">₹{goal.saved.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-text-muted"> / ₹{goal.target.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-bg-surface rounded-full overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ backgroundColor: goal.color }}
                        initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[9px] text-text-muted">{pct}% complete</span>
                      <span className="text-[9px] text-text-muted">By {goal.targetDate}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.section>
        )}

        {/* Recent Transactions */}
        <motion.section {...fadeUp(0.2)}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-text-primary">Transactions</h3>
            <div className="flex gap-1">
              {[['all','All'],['buy','Buy'],['sell','Sell'],['deposit','Deposit']].map(([k,l]) => (
                <button key={k} onClick={() => setTxFilter(k)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${txFilter === k ? 'bg-primary/15 text-primary' : 'text-text-muted hover:text-text-secondary'}`}>{l}</button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredTx.slice(0, 8).map((tx, i) => (
                <motion.div key={tx.id} layout
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-bg-card border border-border-default hover:border-border-hover transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${tx.amount > 0 ? 'bg-success/10' : 'bg-primary/10'}`}>
                      {txIcons[tx.type] || '💰'}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-text-primary">{tx.title}</p>
                      <p className="text-[10px] text-text-muted">{tx.date} · {tx.detail}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-[13px] font-bold tabular-nums ${tx.amount > 0 ? 'text-success' : 'text-text-primary'}`}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </p>
                    <span className={`text-[9px] font-semibold ${tx.status === 'Completed' ? 'text-success' : 'text-warning'}`}>{tx.status}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {filteredTx.length === 0 && (
            <div className="text-center py-10 text-text-muted text-sm">No {txFilter} transactions yet.</div>
          )}
        </motion.section>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showWithdrawModal && <WithdrawModal onClose={() => setModal('showWithdrawModal', false)} />}
        {showAddFundsModal && <AddFundsModal onClose={() => setModal('showAddFundsModal', false)} />}
      </AnimatePresence>
    </>
  )
}
