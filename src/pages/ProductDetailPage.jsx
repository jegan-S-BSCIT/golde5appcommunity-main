import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.3 } })

export default function ProductDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [modalOpen, setModalOpen] = useState(false)
  const [activeImg, setActiveImg] = useState(0)
  const [pincode, setPincode] = useState('')

  const basePrice = 1937.00

  return (
    <div className="space-y-6 pb-[120px] font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center text-xl active:scale-95 transition-transform">
          ←
        </button>
        <h1 className="font-bold text-sm truncate max-w-[150px]">Augmont 0.1Gm Gold Coin</h1>
        <div className="flex gap-3 text-lg">
          <button>🔍</button>
          <button>♡</button>
          <button onClick={() => navigate('/checkout')}>🛒</button>
        </div>
      </div>

      {/* Hero Carousel */}
      <motion.div {...fadeUp(0)} className="w-full relative">
        <div className="h-72 bg-[linear-gradient(135deg,#1A1200,#2A1E00)] rounded-[32px] flex items-center justify-center border border-[#D4A017]/30 shadow-[0_0_40px_rgba(212,160,23,0.1)] relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={activeImg} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-9xl drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]">
              {activeImg === 0 ? '🥇' : activeImg === 1 ? '🪙' : '✨'}
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full border border-[#D4A017]/30 text-[9px] font-bold text-[#F5C842]">
            Powered by AUGMONT
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2].map(i => (
            <button key={i} onClick={() => setActiveImg(i)} className={`w-2 h-2 rounded-full transition-all ${activeImg === i ? 'w-6 bg-[#F5C842]' : 'bg-[#333]'}`} />
          ))}
        </div>
      </motion.div>

      {/* Title & Info */}
      <motion.div {...fadeUp(0.1)} className="space-y-3">
        <h2 className="text-xl font-bold">Augmont 0.1Gm Gold Coin (999 Purity)</h2>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-space font-black text-[#F5C842]">₹{basePrice.toLocaleString('en-IN', {minimumFractionDigits:2})}</p>
          <span className="text-[10px] text-gray-400 mt-1 uppercase">MRP inclusive of all taxes</span>
        </div>
        
        <button onClick={() => setModalOpen(true)} className="text-[#F5C842] text-[12px] font-bold underline decoration-[#F5C842]/50 underline-offset-4">
          View Authenticity Certificate
        </button>
      </motion.div>

      {/* Properties Table */}
      <motion.div {...fadeUp(0.2)} className="bg-[#1A1A1A] border border-[#333] rounded-xl p-4">
        <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3">Product Details</h3>
        <div className="space-y-3 text-[12px] divide-y divide-[#333]">
          <div className="flex justify-between pt-1">
            <span className="text-gray-400">SKU</span>
            <span className="font-bold">AU999GC001G</span>
          </div>
          <div className="flex justify-between pt-3">
            <span className="text-gray-400">Metal Type</span>
            <span className="font-bold">Gold</span>
          </div>
          <div className="flex justify-between pt-3">
            <span className="text-gray-400">Metal Purity</span>
            <span className="font-bold">999 (24K)</span>
          </div>
        </div>
      </motion.div>

      {/* Delivery Check */}
      <motion.div {...fadeUp(0.3)} className="bg-[#1A1A1A] border border-[#333] rounded-xl p-4">
        <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3">Delivery to</h3>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Enter Pincode" 
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="flex-1 bg-[#0A0A0A] border border-[#333] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5C842]" 
          />
          <button className="bg-[#333] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#444] transition-colors">
            Check
          </button>
        </div>
      </motion.div>

      {/* Bottom Sticky Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-[#333] z-50 flex gap-3">
        <button className="w-14 h-[48px] bg-[#1A1A1A] border border-[#333] rounded-[12px] flex items-center justify-center text-xl active:scale-95 transition-transform">
          🛒
        </button>
        <button onClick={() => navigate('/checkout')} className="flex-1 h-[48px] bg-[#F5C842] text-[#0A0A0A] rounded-[12px] font-bold text-[15px] shadow-[0_4px_15px_rgba(245,200,66,0.3)] active:scale-95 transition-transform">
          Buy Now
        </button>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#1A1A1A] w-full max-w-sm rounded-2xl border border-[#D4A017] p-6 relative">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 w-8 h-8 bg-[#333] rounded-full flex items-center justify-center">✕</button>
            <div className="text-center mb-6">
              <h2 className="text-[#F5C842] text-xl font-black tracking-widest uppercase">Augmont Gold</h2>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Certificate of Authenticity</p>
            </div>
            <div className="space-y-4 text-sm bg-[#111] border border-[#333] p-4 rounded-xl">
              <div className="flex justify-between border-b border-[#333] pb-2">
                <span className="text-gray-400">Metal Type:</span>
                <span className="font-bold text-[#F5C842]">Gold - 24K</span>
              </div>
              <div className="flex justify-between border-b border-[#333] pb-2">
                <span className="text-gray-400">Metal Fineness:</span>
                <span className="font-bold">999</span>
              </div>
              <div className="pt-2 text-center flex justify-around">
                <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center text-[8px] font-bold">BIS</div>
                <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center text-[8px] font-bold">IGD</div>
              </div>
            </div>
            <div className="mt-6 text-center text-[9px] text-gray-500 uppercase tracking-wider space-y-1">
              <p>✓ 4+ Crore Customers</p>
              <p>✓ 5000+ Jewellers</p>
              <p>✓ 150+ Partner Brands</p>
              <p>✓ BIS Certified Refineries</p>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  )
}
