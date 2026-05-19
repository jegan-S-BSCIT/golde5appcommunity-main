import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.3 } })

export default function CheckoutPage() {
  const navigate = useNavigate()
  const [breakdownOpen, setBreakdownOpen] = useState(false)

  const qtyGm = '0.1'
  const coins = 1
  const basePrice = 1937.00
  const gst = 58.11
  const makingCharges = 99.00
  const insurance = 19.37
  const total = 2113.48

  const handleProceed = () => {
    toast.success('Payment confirmed successfully!')
    setTimeout(() => {
      navigate('/portfolio')
    }, 1500)
  }

  return (
    <div className="space-y-6 pb-[100px] font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center text-xl active:scale-95 transition-transform">
          ←
        </button>
        <h1 className="flex-1 text-center font-bold text-lg mr-10 text-[#F5C842]">Your Cart Summary</h1>
      </div>

      <motion.div {...fadeUp(0)} className="bg-[#1A1A1A] border border-[#333] rounded-xl p-5 mb-4">
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#333]">
          <div className="w-16 h-16 bg-[#111] rounded-lg flex items-center justify-center text-3xl border border-[#222]">🥇</div>
          <div>
            <h3 className="font-bold text-[14px]">Augmont {qtyGm}Gm Gold Coin</h3>
            <p className="text-[11px] text-[#F5C842] font-space mt-1">24K 999.9 Purity</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-[#111] p-3 rounded-lg border border-[#222]">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Total Qty</p>
            <p className="font-space font-bold text-lg text-[#F5C842]">{qtyGm} gm</p>
          </div>
          <div className="bg-[#111] p-3 rounded-lg border border-[#222]">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Total Coins</p>
            <p className="font-space font-bold text-lg">{coins}</p>
          </div>
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.1)} className="bg-[#1A1A1A] border border-[#333] rounded-xl p-5">
        <h3 className="text-[13px] font-bold mb-4 flex justify-between items-center cursor-pointer" onClick={() => setBreakdownOpen(!breakdownOpen)}>
          Price Breakdown <span className="text-[#F5C842] font-bold text-[10px] bg-[#1A1200] px-2 py-1 rounded-md border border-[#D4A017]/30">{breakdownOpen ? 'Hide' : 'View'} Breakdown</span>
        </h3>

        <AnimatePresence>
          {breakdownOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="space-y-3 text-[12px] text-gray-400 font-space pb-4 border-b border-[#333] mb-4">
                <div className="flex justify-between">
                  <span>Base Amount</span>
                  <span>₹{basePrice.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (3%) for {qtyGm} gm</span>
                  <span>₹{gst.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>Making & Delivery Charges</span>
                  <span>₹{makingCharges.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance Fee</span>
                  <span>₹{insurance.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between items-end">
          <span className="font-bold uppercase tracking-widest text-[11px]">Net Amount</span>
          <span className="font-space font-black text-2xl text-[#F5C842]">₹{total.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
        </div>
      </motion.div>

      {/* Safety Proof Link */}
      <motion.div {...fadeUp(0.2)} onClick={() => navigate('/proof')} className="flex items-center gap-3 bg-[#111] border border-[#222] p-4 rounded-xl cursor-pointer active:scale-95 transition-transform mt-4">
        <span className="text-2xl">🛡️</span>
        <div className="flex-1">
          <p className="text-[11px] font-bold">100% Safe & Secure</p>
          <p className="text-[9px] text-gray-500">View our vaulting & insurance partners</p>
        </div>
        <span className="text-[#F5C842] text-[10px] font-bold">View →</span>
      </motion.div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-[#333] z-50">
        <button onClick={handleProceed} className="w-full h-[48px] bg-[#F5C842] text-[#0A0A0A] rounded-[12px] font-bold text-[15px] shadow-[0_4px_15px_rgba(245,200,66,0.3)] active:scale-95 transition-transform">
          Proceed
        </button>
      </div>

    </div>
  )
}
