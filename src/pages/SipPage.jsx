import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

// ── Add Goal Modal ───────────────────────────────────────────────────────────
function AddGoalModal({ onClose }) {
  const { addGoal } = useAppStore()
  const [form, setForm] = useState({ name: '', target: '', targetDate: '', metal: 'gold', icon: '🎯' })
  const icons = ['🎯','💍','🏠','🚗','✈️','🎓','🛡️','👶','📱','💼']

  const handle = () => {
    if (!form.name || !form.target || !form.targetDate) { toast.error('Fill all fields'); return }
    addGoal({ ...form, target: Number(form.target) })
    onClose()
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="w-full max-w-sm bg-bg-card rounded-2xl border border-border-default p-5 space-y-4"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-text-primary">New Goal</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 text-text-muted">✕</button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {icons.map(ic => (
            <button key={ic} onClick={() => setForm(f => ({ ...f, icon: ic }))} className={`w-9 h-9 rounded-xl text-xl flex items-center justify-center transition-all ${form.icon === ic ? 'bg-primary/20 border border-primary' : 'bg-bg-surface border border-border-default'}`}>{ic}</button>
          ))}
        </div>
        {[['name','Goal Name','text','e.g. Wedding Gold'],['target','Target Amount (₹)','number','e.g. 50000'],['targetDate','Target Date','text','e.g. Dec 2025']].map(([k,l,t,p]) => (
          <div key={k}>
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1.5">{l}</label>
            <input type={t} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={p}
              className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary transition-all" />
          </div>
        ))}
        <button onClick={handle} className="w-full py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all shadow-md shadow-primary/20 active:scale-[0.98]">
          Create Goal {form.icon}
        </button>
      </motion.div>
    </motion.div>
  )
}

const frequencies = ['Daily', 'Weekly', 'Monthly']
const durations   = [1, 3, 5, 10]

export default function SipPage() {
  const navigate = useNavigate()
  const { prices, activeSIPs, createSIP, deleteSIP, pauseSIP, goals, deleteGoal, getGoldChange } = useAppStore()
  const goldChange = getGoldChange()
  const [amount, setAmount]   = useState(5000)
  const [frequency, setFrequency] = useState('Monthly')
  const [duration, setDuration]   = useState(5)
  const [metal, setMetal]     = useState('gold')
  const [sipName, setSipName] = useState('')
  const [activeTab, setActiveTab] = useState('calculator') // 'calculator' | 'sips' | 'goals'
  const [showGoalModal, setShowGoalModal] = useState(false)

  const basePrice = metal === 'gold' ? prices.gold24k : prices.silver

  // Projected data
  const proj = (() => {
    const periodsPerMonth = frequency === 'Daily' ? 30 : frequency === 'Weekly' ? 4.33 : 1
    const monthlyAmount   = amount * periodsPerMonth
    const months          = duration * 12
    const rate            = 0.12 / 12
    let fv = 0
    for (let m = 0; m < months; m++) fv = (fv + monthlyAmount) * (1 + rate)
    const invested = monthlyAmount * months
    const returns  = Math.round(fv - invested)
    const grams    = Math.round((invested / basePrice) * 100) / 100
    const chartData = []
    let cumV = 0
    for (let y = 0; y <= duration; y++) {
      if (y > 0) { for (let m = 0; m < 12; m++) cumV = (cumV + monthlyAmount) * (1 + rate) }
      chartData.push({ year: `Y${y}`, invested: Math.round(monthlyAmount * 12 * y), value: Math.round(y === 0 ? 0 : cumV) })
    }
    return { invested: Math.round(invested), returns, total: Math.round(fv), grams, chartData }
  })()

  const handleCreateSIP = () => {
    const name = sipName.trim() || `${frequency} ${metal === 'gold' ? 'Gold' : 'Silver'} SIP`
    createSIP({ name, frequency, amount, metal })
    toast.success(`${name} started!`, { icon: '✅' })
    setSipName('')
    setActiveTab('sips')
  }

  return (
    <>
      <div className="space-y-5">
        {/* Header with live price */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-text-primary">Invest & Goals</h1>
            <p className="text-xs text-text-muted mt-0.5">SIP · Calculator · Goal Tracker</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="text-[10px] text-text-muted">Live</span>
              <span className="text-sm font-bold text-primary">₹{prices.gold24k.toLocaleString('en-IN')}</span>
            </div>
            <p className={`text-[10px] font-semibold ${goldChange.direction === 'up' ? 'text-success' : 'text-error'}`}>
              {goldChange.direction === 'up' ? '▲' : '▼'} {goldChange.pct}% today
            </p>
          </div>
        </motion.div>

        {/* Tab Bar */}
        <div className="flex bg-bg-card border border-border-default rounded-xl p-1 gap-1">
          {[['calculator','🧮 Calculator'],['sips',`📋 Plans (${activeSIPs.length})`],['goals',`🎯 Goals (${goals.length})`]].map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${activeTab === k ? 'bg-primary/15 text-primary' : 'text-text-muted hover:text-text-secondary'}`}>
              {l}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'calculator' && (
            <motion.div key="calc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              {/* Projected Value Card */}
              <section className="relative p-5 rounded-2xl bg-bg-card border border-border-default overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/8 rounded-full blur-[50px]" />
                <div className="relative z-10">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Projected Value — {duration} Years</p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">₹{proj.total.toLocaleString('en-IN')}</h2>
                  <p className="text-[11px] text-text-muted mt-1">≈ {proj.grams}g of {metal === 'gold' ? 'Gold' : 'Silver'} at today's price</p>
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {[
                      { label: 'Invested', value: `₹${proj.invested.toLocaleString('en-IN')}`, color: 'text-text-primary' },
                      { label: 'Est. Returns', value: `+₹${proj.returns.toLocaleString('en-IN')}`, color: 'text-success' },
                      { label: metal === 'gold' ? 'Gold Grams' : 'Silver Grams', value: `${proj.grams}g`, color: 'text-primary' },
                    ].map(s => (
                      <div key={s.label} className="p-3 rounded-xl bg-bg-surface border border-border-default text-center">
                        <p className="text-[9px] text-text-muted font-semibold mb-1">{s.label}</p>
                        <p className={`text-xs sm:text-sm font-bold ${s.color} break-all`}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Create SIP Form */}
              <section className="p-5 rounded-2xl bg-bg-card border border-border-default space-y-4">
                <h3 className="text-sm font-bold text-text-primary">Configure SIP</h3>

                <div>
                  <label className="text-[10px] text-text-muted font-semibold block mb-1.5">SIP Name (optional)</label>
                  <input type="text" value={sipName} onChange={e => setSipName(e.target.value)} placeholder="e.g. Wedding Fund"
                    className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 outline-none focus:border-primary transition-all" />
                </div>

                <div>
                  <label className="text-[10px] text-text-muted font-semibold block mb-1.5">Metal</label>
                  <div className="flex bg-bg-surface rounded-xl p-1 gap-1">
                    {['gold', 'silver'].map(m => (
                      <button key={m} onClick={() => setMetal(m)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${m === metal ? 'bg-primary/15 text-primary' : 'text-text-muted'}`}>
                        {m === 'gold' ? '🪙 Gold' : '🪩 Silver'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[10px] text-text-muted font-semibold">Amount per Installment</label>
                    <span className="text-lg font-bold text-primary tabular-nums">₹{amount.toLocaleString('en-IN')}</span>
                  </div>
                  <input type="range" min={100} max={50000} step={100} value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer" />
                  <div className="flex justify-between mt-1 text-[9px] text-text-muted"><span>₹100</span><span>₹50,000</span></div>
                  <p className="text-[10px] text-text-muted mt-1">≈ {(amount / basePrice).toFixed(4)}g per installment</p>
                </div>

                <div>
                  <label className="text-[10px] text-text-muted font-semibold block mb-1.5">Frequency</label>
                  <div className="flex bg-bg-surface rounded-xl p-1 gap-1">
                    {frequencies.map(f => (
                      <button key={f} onClick={() => setFrequency(f)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${f === frequency ? 'bg-primary/15 text-primary' : 'text-text-muted'}`}>{f}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-text-muted font-semibold block mb-1.5">Duration</label>
                  <div className="flex gap-2">
                    {durations.map(d => (
                      <button key={d} onClick={() => setDuration(d)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${d === duration ? 'border-primary bg-primary/10 text-primary' : 'border-border-default text-text-muted'}`}>{d}Y</button>
                    ))}
                  </div>
                </div>

                <button onClick={handleCreateSIP}
                  className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-bg-primary font-bold text-sm transition-all shadow-md shadow-primary/20 active:scale-[0.97]">
                  🚀 Start SIP — ₹{amount.toLocaleString('en-IN')} {frequency}
                </button>
              </section>
            </motion.div>
          )}

          {activeTab === 'sips' && (
            <motion.div key="sips" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
              {activeSIPs.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-4xl mb-3">🔄</p>
                  <p className="text-sm text-text-muted mb-4">No active SIPs. Start one from the Calculator tab.</p>
                  <button onClick={() => setActiveTab('calculator')} className="px-5 py-2.5 rounded-xl bg-primary/15 text-primary font-bold text-sm hover:bg-primary/25 transition-all">Go to Calculator</button>
                </div>
              ) : (
                activeSIPs.map(sip => (
                  <motion.div key={sip.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    className="p-4 rounded-xl bg-bg-card border border-border-default space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${sip.status === 'paused' ? 'bg-warning/10' : 'bg-primary/10'}`}>
                          {sip.metal === 'silver' ? '🪩' : '🪙'}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-primary">{sip.name}</p>
                          <p className="text-[10px] text-text-muted">{sip.frequency} · ₹{sip.amount.toLocaleString('en-IN')} · Next: {sip.nextDate}</p>
                        </div>
                      </div>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${sip.status === 'paused' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                        {sip.status === 'paused' ? 'PAUSED' : 'ACTIVE'}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-2 rounded-lg bg-bg-surface border border-border-default">
                        <p className="text-[8px] text-text-muted">Invested</p>
                        <p className="text-xs font-bold text-text-primary">₹{sip.totalInvested.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-bg-surface border border-border-default">
                        <p className="text-[8px] text-text-muted">Accumulated</p>
                        <p className="text-xs font-bold text-primary">{sip.gramsAccumulated}g</p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-bg-surface border border-border-default">
                        <p className="text-[8px] text-text-muted">Returns</p>
                        <p className="text-xs font-bold text-success">+{sip.returns}%</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { pauseSIP(sip.id); toast(sip.status === 'active' ? 'SIP paused' : 'SIP resumed', { icon: sip.status === 'active' ? '⏸' : '▶️' }) }}
                        className="flex-1 py-2 rounded-lg border border-border-default text-text-muted hover:border-warning hover:text-warning text-xs font-bold transition-all">
                        {sip.status === 'active' ? '⏸ Pause' : '▶ Resume'}
                      </button>
                      <button onClick={() => { deleteSIP(sip.id); toast(`${sip.name} cancelled`, { icon: '🗑️' }) }}
                        className="py-2 px-4 rounded-lg border border-border-default text-text-muted hover:border-error hover:text-error text-xs font-bold transition-all">
                        Cancel
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'goals' && (
            <motion.div key="goals" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
              <button onClick={() => setShowGoalModal(true)} className="w-full py-3 rounded-xl border border-dashed border-primary/40 text-primary text-sm font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                + Add New Goal
              </button>
              {goals.length === 0 ? (
                <div className="text-center py-10 text-text-muted text-sm">No goals yet. Create your first investment goal!</div>
              ) : (
                goals.map(goal => {
                  const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100))
                  const remaining = goal.target - goal.saved
                  return (
                    <motion.div key={goal.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="p-4 rounded-xl bg-bg-card border border-border-default space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{goal.icon}</span>
                          <div>
                            <p className="text-sm font-bold text-text-primary">{goal.name}</p>
                            <p className="text-[10px] text-text-muted">Target: {goal.targetDate} · {goal.metal === 'gold' ? '🪙 Gold' : '🪩 Silver'}</p>
                          </div>
                        </div>
                        <button onClick={() => deleteGoal(goal.id)} className="text-text-muted hover:text-error text-xs transition-colors">✕</button>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1.5">
                          <span className="text-xs font-bold text-text-primary">₹{goal.saved.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-text-muted">/ ₹{goal.target.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="w-full h-2.5 bg-bg-surface rounded-full overflow-hidden">
                          <motion.div className="h-full rounded-full" style={{ backgroundColor: goal.color }}
                            initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-[9px] font-bold text-text-muted">{pct}% complete</span>
                          <span className="text-[9px] text-text-muted">₹{remaining.toLocaleString('en-IN')} remaining</span>
                        </div>
                      </div>
                      <button onClick={() => { navigate('/shop'); toast(`Invest towards "${goal.name}"`, { icon: goal.icon }) }}
                        className="w-full py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold hover:bg-primary/20 transition-all">
                        Invest Now →
                      </button>
                    </motion.div>
                  )
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showGoalModal && <AddGoalModal onClose={() => setShowGoalModal(false)} />}
      </AnimatePresence>
    </>
  )
}
