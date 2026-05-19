import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useAppStore } from '../store/useAppStore'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.4 } })

export default function PortfolioPage() {
  const navigate = useNavigate()
  const { prices } = useAppStore()
  const [chartView, setChartView] = useState('1Y')
  const [sipFreq, setSipFreq] = useState('Daily')
  const [sipAmount, setSipAmount] = useState(100)

  // Hardcoded prices as per prompt
  const goldPrice = 9403
  const silverPrice = 103.93

  const portfolioHistory = [
    { name: 'Jan', value: 125000 },
    { name: 'Feb', value: 150000 },
    { name: 'Mar', value: 180000 },
    { name: 'Apr', value: 210000 },
    { name: 'May', value: 242741 },
  ]

  const quotes = [
    "Start a Gold SIP and grow wealth gram by gram.",
    "Never Say Never to Gold.",
    "Central banks around the world store gold as reserves.",
    "Gold has protected wealth for over 5,000 years.",
    "Silver is widely used in solar panels and electronics.",
    "Gold has always been a symbol of lasting wealth.",
    "A little gold every month can create a powerful future.",
    "Silver combines industrial demand with investment value.",
    "Smart investors always keep gold in their portfolio."
  ]

  const ads = [
    { title: "SAVE TO BUY A NEW VEHICLE", icon: "🚗", color: "from-blue-900 to-blue-800" },
    { title: "SAVE FOR KIDS EDUCATION", icon: "📚", color: "from-purple-900 to-purple-800" },
    { title: "SAVE FOR YOUR FAMILY MARRIAGE", icon: "💍", color: "from-pink-900 to-pink-800" },
    { title: "EXPLORE THE WORLD", icon: "✈️", color: "from-emerald-900 to-emerald-800" }
  ]

  const calcExpected = () => {
    let days = sipFreq === 'Daily' ? 365 : sipFreq === 'Weekly' ? 52 : 12
    return (sipAmount * days * 1.12).toLocaleString('en-IN', { maximumFractionDigits: 0 })
  }

  return (
    <div className="space-y-6 pb-6 font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      {/* Top Bar / Header inside page since it's specific */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A017] to-[#F5C842] flex items-center justify-center text-black font-bold text-lg">
            RS
          </div>
          <div>
            <p className="text-[12px] text-gray-400">Welcome back,</p>
            <p className="text-[14px] font-bold">Rahul!</p>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border-b border-[#333] -mx-4 px-4 py-1.5 flex justify-center items-center text-[10px] font-space font-bold text-[#F5C842]">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse mr-2"></span>
        GOLD 24K: ₹9,403.00/g | SILVER: ₹103.93/g
      </div>

      {/* Portfolio Card */}
      <motion.section {...fadeUp(0)} className="p-5 rounded-2xl bg-[linear-gradient(135deg,#1A1200,#2A1E00)] border border-[#D4A017] shadow-lg relative overflow-hidden">
        <p className="text-[12px] text-[#F5C842]/80 font-bold uppercase tracking-widest mb-1">Portfolio Value</p>
        <p className="text-4xl font-space font-black text-[#F5C842] mb-2">₹2,42,741</p>
        <p className="text-sm font-bold text-green-400 mb-6">gain +₹1,17,741 (+94.19%)</p>
        
        <div className="flex justify-between border-t border-[#D4A017]/30 pt-4">
          <div>
            <p className="text-[10px] text-[#F5C842]/60 uppercase">Invested</p>
            <p className="text-sm font-space font-bold">₹1,25,000</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-[#F5C842]/60 uppercase">Total Gold</p>
            <p className="text-sm font-space font-bold text-[#F5C842]">8.42g</p>
          </div>
        </div>
      </motion.section>

      {/* Welcome Subtitle */}
      <motion.p {...fadeUp(0.05)} className="text-[10px] text-gray-400 text-center px-4 -mt-2">
        Welcome to GOLDe5! Start Your Journey from Rupees to Gold. Your gold is protected in high-security vaults.
      </motion.p>

      {/* Action Buttons */}
      <motion.section {...fadeUp(0.1)} className="grid grid-cols-4 gap-3">
        {[
          { icon: '🟡', label: 'Buy Gold', path: '/shop' },
          { icon: '🔄', label: 'Start SIP', path: '/sip' },
          { icon: '💸', label: 'Sell Gold', path: '/portfolio' },
          { icon: '🎁', label: 'Refer', path: '/profile' },
        ].map((btn, i) => (
          <button key={i} onClick={() => navigate(btn.path)} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-xl bg-[#1A1A1A] border border-[#333] flex items-center justify-center text-2xl shadow-sm">
              {btn.icon}
            </div>
            <span className="text-[11px] font-bold text-gray-300">{btn.label}</span>
          </button>
        ))}
      </motion.section>

      {/* Live Price Cards */}
      <motion.section {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
        {[
          { title: 'GOLD 24K', price: '₹9,403', change: '+0.25%', up: true },
          { title: 'SILVER 999', price: '₹103.93', change: '-0.55%', up: false }
        ].map((item, i) => (
          <div key={i} className="bg-[#1A1A1A] p-4 rounded-xl border border-[#333]">
            <p className="text-[11px] text-gray-400 font-bold mb-1">{item.title}</p>
            <p className="text-xl font-space font-bold text-[#F5C842]">{item.price}</p>
            <p className={`text-[11px] font-bold mt-1 ${item.up ? 'text-green-400' : 'text-red-400'}`}>{item.change}</p>
            <div className="mt-3 w-full h-8 flex items-end gap-1 opacity-50">
              {[...Array(8)].map((_, j) => (
                <div key={j} className="flex-1 rounded-sm" style={{ height: `${30 + Math.random()*70}%`, backgroundColor: item.up ? '#4ade80' : '#f87171' }} />
              ))}
            </div>
          </div>
        ))}
      </motion.section>

      {/* Growth Chart */}
      <motion.section {...fadeUp(0.3)} className="bg-[#1A1A1A] p-4 rounded-xl border border-[#333]">
        <h3 className="text-[13px] font-bold mb-4">Portfolio Growth</h3>
        <div className="h-[150px] w-full mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={portfolioHistory}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4A017" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#D4A017" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip contentStyle={{backgroundColor:'#111', border:'1px solid #333', borderRadius:'8px'}} itemStyle={{color:'#F5C842'}} />
              <Area type="monotone" dataKey="value" stroke="#F5C842" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between bg-[#0A0A0A] p-1 rounded-lg">
          {['1D', '1W', '1M', '6M', '1Y', 'ALL'].map(tf => (
            <button key={tf} onClick={() => setChartView(tf)} className={`px-3 py-1.5 rounded-md text-[10px] font-bold ${chartView === tf ? 'bg-[#333] text-[#F5C842]' : 'text-gray-500'}`}>
              {tf}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Horizontal Quotes */}
      <motion.section {...fadeUp(0.4)} className="overflow-x-auto hide-scrollbar -mx-4 px-4 flex gap-4">
        {quotes.map((q, i) => (
          <div key={i} className="min-w-[200px] p-4 rounded-xl bg-[linear-gradient(135deg,#1A1200,#2A1E00)] border border-[#D4A017]/30">
            <p className="text-[12px] font-bold italic text-[#F5C842]">"{q}"</p>
          </div>
        ))}
      </motion.section>

      {/* Ad Banners */}
      <motion.section {...fadeUp(0.5)} className="overflow-x-auto hide-scrollbar -mx-4 px-4 flex gap-4">
        {ads.map((ad, i) => (
          <div key={i} className={`min-w-[240px] p-5 rounded-2xl bg-gradient-to-br ${ad.color} relative overflow-hidden`}>
            <div className="text-4xl absolute -right-2 -bottom-2 opacity-50">{ad.icon}</div>
            <p className="text-sm font-bold w-2/3 leading-snug">{ad.title}</p>
          </div>
        ))}
      </motion.section>

      {/* SIP Quick Start */}
      <motion.section {...fadeUp(0.6)} className="bg-[#1A1A1A] p-5 rounded-xl border border-[#333]">
        <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><span>🔄</span> SIP Quick Start</h3>
        <div className="flex bg-[#0A0A0A] p-1 rounded-lg mb-3">
          {['Gold ⭕', 'Silver ⭕'].map(m => (
            <button key={m} className="flex-1 py-1.5 rounded-md text-[11px] font-bold text-gray-400 focus:bg-[#333] focus:text-white">
              {m}
            </button>
          ))}
        </div>
        <div className="flex bg-[#0A0A0A] p-1 rounded-lg mb-4">
          {['Daily', 'Weekly', 'Monthly'].map(f => (
            <button key={f} onClick={() => setSipFreq(f)} className={`flex-1 py-2 rounded-md text-[11px] font-bold ${sipFreq === f ? 'bg-[#333] text-[#F5C842]' : 'text-gray-500'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xl font-space text-gray-400">₹</span>
          <input type="number" value={sipAmount} onChange={(e) => setSipAmount(Number(e.target.value))} className="bg-[#0A0A0A] border border-[#333] rounded-lg p-3 w-full text-lg font-space font-bold text-white outline-none focus:border-[#D4A017]" />
        </div>
        <p className="text-[12px] text-gray-400 mb-4 text-center">Your estimated savings in 12 months: <span className="font-bold text-[#F5C842]">₹{calcExpected()}</span></p>
        <button onClick={() => navigate('/sip')} className="w-full bg-[#F5C842] text-[#0A0A0A] py-3.5 rounded-xl font-bold text-sm shadow-[0_4px_15px_rgba(245,200,66,0.3)]">
          Start Saving {sipFreq}
        </button>
      </motion.section>

      {/* Shop Preview */}
      <motion.section {...fadeUp(0.7)}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[13px] font-bold">Shop at GOLDe5</h3>
          <span className="text-[10px] text-[#F5C842] font-bold" onClick={() => navigate('/shop')}>View All</span>
        </div>
        <div className="overflow-x-auto hide-scrollbar -mx-4 px-4 flex gap-4">
          {['Gold Coin 1g', 'Silver Coin 10g', 'Gold Bar 10g'].map((p, i) => (
            <div key={i} onClick={() => navigate('/shop')} className="min-w-[140px] bg-[#1A1A1A] p-4 rounded-xl border border-[#333] text-center active:scale-95 transition-transform">
              <div className="text-4xl mb-2">{i === 1 ? '🪩' : i === 2 ? '🧱' : '🥇'}</div>
              <p className="text-[12px] font-bold mb-1">{p}</p>
              <p className="text-[10px] text-[#F5C842]">Explore →</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* FAQ & Transactions */}
      <motion.section {...fadeUp(0.8)} className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[13px] font-bold">Help & Recent</h3>
          <span className="text-[10px] text-[#F5C842] font-bold">View All</span>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl border border-[#333] divide-y divide-[#333]">
          <div className="p-4 text-[12px] font-bold text-gray-300">❓ How to do KYC to verify Your Account</div>
          <div className="p-4 text-[12px] font-bold text-gray-300">❓ How to share Referral Code & Earn Instantly</div>
        </div>

        <div className="bg-[#1A1A1A] rounded-xl border border-[#333] p-4 space-y-4">
          <h3 className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2">Recent Transactions</h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[13px] font-bold">Buy Gold ₹23,000</p>
              <p className="text-[11px] text-gray-400">May 05, 2025 — <span className="text-green-400">COMPLETED</span></p>
            </div>
            <span className="text-lg">🪙</span>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[13px] font-bold">SIP Gold ₹5,000</p>
              <p className="text-[11px] text-gray-400">Apr 28, 2025 — <span className="text-green-400">COMPLETED</span></p>
            </div>
            <span className="text-lg">🔄</span>
          </div>
        </div>
      </motion.section>

    </div>
  )
}
