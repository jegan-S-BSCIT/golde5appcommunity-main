import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.4 } })

export default function SipPage() {
  const [tab, setTab] = useState('Calculator')
  const [metal, setMetal] = useState('Gold 🟡')
  const [sipName, setSipName] = useState('')
  const [amount, setAmount] = useState(5000)
  const [freq, setFreq] = useState('Monthly')
  const [duration, setDuration] = useState('3Y')

  const goldPrice = 9403
  const silverPrice = 103.93

  const projected = useMemo(() => {
    let price = metal === 'Gold 🟡' ? goldPrice : silverPrice
    let timesPerYear = freq === 'Daily' ? 365 : freq === 'Weekly' ? 52 : 12
    let years = parseInt(duration)
    let totalInvested = amount * timesPerYear * years
    // Assume 12% return
    let estimatedReturns = totalInvested * 0.35 // rough approx for 3-5 years
    let totalValue = totalInvested + estimatedReturns
    let grams = totalValue / price
    return { invested: totalInvested, returns: estimatedReturns, value: totalValue, grams }
  }, [metal, amount, freq, duration])

  return (
    <div className="space-y-6 pb-6 font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      {/* Tabs */}
      <div className="flex bg-[#111] p-1 rounded-xl">
        {['Calculator', 'Plans (0)', 'Goals (0)'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2.5 rounded-lg text-[12px] font-bold ${tab === t ? 'bg-[#F5C842] text-[#0A0A0A] shadow-md' : 'text-gray-400'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Calculator' && (
        <motion.div {...fadeUp(0)} className="space-y-6">
          {/* Metal Toggle */}
          <div className="flex bg-[#111] p-1 rounded-xl border border-[#333]">
            {['Gold 🟡', 'Silver ⚪'].map(m => (
              <button key={m} onClick={() => setMetal(m)} className={`flex-1 py-2.5 rounded-lg text-[13px] font-bold ${metal === m ? 'bg-[#333] text-white' : 'text-gray-500'}`}>
                {m}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[11px] text-gray-400 font-bold mb-2 block uppercase">SIP Name (Optional)</label>
              <input type="text" placeholder="e.g. Wedding Fund" value={sipName} onChange={(e) => setSipName(e.target.value)} className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl p-3.5 text-sm outline-none focus:border-[#F5C842]" />
            </div>

            <div>
              <label className="flex justify-between text-[11px] text-gray-400 font-bold mb-2 uppercase">
                <span>Amount</span>
                <span className="text-[#F5C842] font-space text-sm">₹{amount.toLocaleString('en-IN')}</span>
              </label>
              <input type="range" min="100" max="50000" step="100" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full accent-[#F5C842] h-2 bg-[#333] rounded-lg appearance-none cursor-pointer" />
              <p className="text-[10px] text-gray-500 mt-2 text-right">~{(amount / (metal === 'Gold 🟡' ? goldPrice : silverPrice)).toFixed(4)}g per deposit</p>
            </div>

            <div>
              <label className="text-[11px] text-gray-400 font-bold mb-2 block uppercase">Frequency</label>
              <div className="flex gap-2">
                {['Daily', 'Weekly', 'Monthly'].map(f => (
                  <button key={f} onClick={() => setFreq(f)} className={`flex-1 py-2.5 rounded-xl border text-[12px] font-bold ${freq === f ? 'bg-[#1A1200] border-[#D4A017] text-[#F5C842]' : 'bg-[#1A1A1A] border-[#333] text-gray-400'}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] text-gray-400 font-bold mb-2 block uppercase">Duration</label>
              <div className="flex gap-2">
                {['1Y', '3Y', '5Y', '10Y'].map(d => (
                  <button key={d} onClick={() => setDuration(d)} className={`flex-1 py-2.5 rounded-xl border text-[12px] font-bold ${duration === d ? 'bg-[#1A1200] border-[#D4A017] text-[#F5C842]' : 'bg-[#1A1A1A] border-[#333] text-gray-400'}`}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[linear-gradient(135deg,#1A1200,#2A1E00)] border border-[#D4A017] p-5 rounded-2xl">
            <p className="text-[12px] text-[#F5C842]/80 font-bold uppercase mb-1">Projected Value</p>
            <p className="text-3xl font-space font-black text-[#F5C842] mb-4">₹{projected.value.toLocaleString('en-IN', {maximumFractionDigits:0})}</p>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[12px]">
                <span className="text-gray-400">Total Invested</span>
                <span className="font-space font-bold">₹{projected.invested.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span className="text-gray-400">Estimated Returns</span>
                <span className="font-space font-bold text-green-400">+₹{projected.returns.toLocaleString('en-IN', {maximumFractionDigits:0})}</span>
              </div>
              <div className="flex justify-between text-[12px] pt-2 border-t border-[#D4A017]/20">
                <span className="text-gray-400">Total {metal.split(' ')[0]}</span>
                <span className="font-space font-bold text-[#F5C842]">{projected.grams.toFixed(2)}g</span>
              </div>
            </div>
          </div>

          <button className="w-full h-[48px] bg-[#F5C842] text-[#0A0A0A] rounded-[12px] font-bold text-[15px] shadow-[0_4px_15px_rgba(245,200,66,0.3)] active:scale-95 transition-transform">
            🚀 Start SIP — ₹{amount.toLocaleString('en-IN')} {freq}
          </button>
        </motion.div>
      )}

      {tab === 'Plans (0)' && (
        <motion.div {...fadeUp()} className="text-center py-20">
          <div className="text-6xl mb-4 opacity-50">🔄</div>
          <h3 className="text-lg font-bold mb-2">No active SIP plans yet.</h3>
          <p className="text-gray-400 text-sm mb-6">Start your first SIP!</p>
          <button onClick={() => setTab('Calculator')} className="h-[48px] px-8 bg-[#F5C842] text-[#0A0A0A] rounded-[12px] font-bold text-[15px] shadow-[0_4px_15px_rgba(245,200,66,0.3)] active:scale-95 transition-transform">
            Start SIP
          </button>
        </motion.div>
      )}

      {tab === 'Goals (0)' && (
        <motion.div {...fadeUp()} className="space-y-4">
          <p className="text-sm text-gray-400 mb-4">Select a goal to start saving</p>
          {[
            { n: 'Vehicle', i: '🚗' }, { n: 'Kids Education', i: '📚' },
            { n: 'Family Marriage', i: '💍' }, { n: 'Travel', i: '✈️' }, { n: 'Retirement', i: '👴' }
          ].map(g => (
            <div key={g.n} className="bg-[#1A1A1A] border border-[#333] p-4 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-[#111] rounded-lg flex items-center justify-center text-2xl border border-[#222]">{g.i}</div>
              <div className="flex-1">
                <h4 className="font-bold">{g.n}</h4>
                <div className="flex gap-2 mt-2">
                  <input type="text" placeholder="Target ₹" className="bg-[#0A0A0A] border border-[#333] rounded px-2 py-1 text-xs w-20 outline-none" />
                  <input type="text" placeholder="Years" className="bg-[#0A0A0A] border border-[#333] rounded px-2 py-1 text-xs w-16 outline-none" />
                </div>
              </div>
              <button className="text-[#F5C842] text-sm font-bold bg-[#1A1200] px-3 py-1.5 rounded-lg border border-[#D4A017]">Set</button>
            </div>
          ))}
        </motion.div>
      )}

    </div>
  )
}
