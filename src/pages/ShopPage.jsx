import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.4 } })

export default function ShopPage() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  
  const products = [
    { id: 1, name: 'Digital Gold', price: 9402.70, unit: '/g', badge: 'BEST SELLER', stock: 999, img: '🪙', type: 'Gold' },
    { id: 2, name: 'Augmont 0.1Gm', price: 1937.00, unit: '/0.1g', stock: 48, img: '🥇', type: 'Gold', desc: '999 Purity' },
    { id: 3, name: 'Augmont 0.5Gm', price: 8351.00, unit: '/0.5g', stock: 23, img: '🥇', type: 'Gold' },
    { id: 4, name: '1Gm Gold Coin', price: 16368.00, unit: '/1.0g', badge: 'PREMIUM', stock: 12, img: '🏅', type: 'Gold' },
    { id: 5, name: 'AUGMONT 1G', price: 16368.00, unit: '/1.0g', badge: 'EXCLUSIVE', stock: 5, img: '🧱', type: 'Gold' },
    { id: 6, name: 'Digital Silver', price: 103.93, unit: '/g', stock: 999, img: '🪩', type: 'Silver' },
    { id: 7, name: 'Silver Coin 10g', price: 1236.77, unit: '/pc', badge: 'NEW', stock: 67, img: '🪩', type: 'Silver' },
    { id: 8, name: 'Silver Bar 100g', price: 11016.58, unit: '/pc', stock: 15, img: '🧱', type: 'Silver' }
  ]

  const filtered = filter === 'All' ? products : products.filter(p => p.type === filter)

  return (
    <div className="space-y-6 pb-6 font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      {/* Header */}
      <div className="text-center pt-2 mb-2">
        <h1 className="text-2xl font-bold text-[#F5C842]">Gold & Silver Shop</h1>
        <p className="text-[10px] text-gray-400 mt-1 tracking-widest uppercase">BIS Hallmarked · 100% Pure · Insured Delivery</p>
      </div>

      {/* Info Strip */}
      <div className="bg-[#1A1200] border border-[#D4A017]/30 rounded-lg p-2 text-[8px] text-[#F5C842] uppercase text-center font-bold tracking-wider leading-relaxed">
        Secure Home Delivery | 100% 999 Pure | Delivery within 10-14 days | Insured and Protected Shipping
      </div>

      {/* Live Price Bar */}
      <div className="bg-[#111] border border-[#333] rounded-xl px-4 py-3 flex justify-between items-center text-[11px] font-space font-bold">
        <div className="flex flex-col gap-1">
          <span className="text-[#F5C842]">Gold 24K ₹9,402.70 (+0.24%)</span>
          <span className="text-gray-400">Silver ₹103.93 (-0.55%)</span>
        </div>
        <div className="flex items-center gap-1.5 flex-col">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-[8px] text-gray-500 uppercase">Live</span>
        </div>
      </div>

      {/* Search & Sort */}
      <div className="flex gap-2">
        <div className="flex-1 bg-[#1A1A1A] border border-[#333] rounded-xl px-3 py-2.5 flex items-center gap-2">
          <span className="text-gray-500">🔍</span>
          <input type="text" placeholder="Search products..." className="bg-transparent border-none outline-none text-sm w-full" />
        </div>
        <button className="bg-[#1A1A1A] border border-[#333] rounded-xl px-4 flex items-center justify-center text-sm active:scale-95 transition-transform">
          🔽 Sort
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['All', 'Gold', 'Silver'].map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-5 py-2 rounded-full text-[12px] font-bold border ${filter === t ? 'bg-[#F5C842] text-[#0A0A0A] border-[#F5C842]' : 'bg-[#1A1A1A] text-gray-400 border-[#333]'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Banner */}
      <motion.div {...fadeUp()} className="bg-[linear-gradient(135deg,#1A1200,#2A1E00)] border border-[#D4A017] p-4 rounded-xl flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#F5C842]">Book Today, Buy Later!</h3>
          <p className="text-[10px] text-gray-300 mt-1 max-w-[180px]">Save on future Gold purchase by booking it at today's price</p>
        </div>
        <button className="bg-[#1A1200] border border-[#D4A017] text-[#F5C842] text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap active:scale-95 transition-transform">
          Explore →
        </button>
      </motion.div>

      {/* Grid */}
      <motion.div {...fadeUp(0.1)} className="grid grid-cols-2 gap-3 pb-8">
        {filtered.map(p => (
          <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="bg-[#1A1A1A] border border-[#333] rounded-xl p-3 relative flex flex-col active:scale-[0.98] transition-transform">
            <button className="absolute top-2 right-2 text-gray-500 hover:text-red-500 z-10 text-lg">♡</button>
            {p.badge && (
              <span className={`absolute top-2 left-2 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${p.badge==='BEST SELLER' || p.badge==='EXCLUSIVE' ? 'bg-[#F5C842] text-black' : 'bg-[#333] text-white'}`}>
                {p.badge}
              </span>
            )}
            <div className="h-24 flex items-center justify-center text-5xl mb-2 filter drop-shadow-lg mt-4">
              {p.img}
            </div>
            <h4 className="text-[12px] font-bold mb-1 line-clamp-1">{p.name}</h4>
            {p.desc && <p className="text-[9px] text-[#F5C842] mb-1">{p.desc}</p>}
            <p className="text-sm font-space font-black text-white mt-auto pt-1 border-t border-[#333]">₹{p.price.toLocaleString('en-IN', {minimumFractionDigits:2})} <span className="text-[9px] text-gray-500 font-sans">{p.unit}</span></p>
            {p.stock <= 5 ? (
              <p className="text-[9px] text-red-400 mt-1 font-bold">⚠️ Only {p.stock} left in stock</p>
            ) : (
              <p className="text-[9px] text-gray-500 mt-1">{p.stock === 999 ? 'In stock' : `${p.stock} in stock`}</p>
            )}
            <button onClick={(e) => { e.stopPropagation(); navigate(`/product/${p.id}`) }} className="mt-3 w-full h-[36px] bg-[#F5C842] hover:bg-[#D4A017] text-[#0A0A0A] transition-colors text-[11px] font-bold rounded-[8px] shadow-sm">
              View & Buy
            </button>
          </div>
        ))}
      </motion.div>

      {/* Bottom Trust Bar */}
      <div className="flex justify-center gap-4 py-4 border-t border-[#333] text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-4">
        <span>🛡️ BIS Hallmarked</span>
        <span>🚚 Free Delivery</span>
        <span>🔒 Insured</span>
      </div>

    </div>
  )
}
