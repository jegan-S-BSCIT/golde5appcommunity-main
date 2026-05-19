import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.3 } })

export default function ProfilePage() {
  const navigate = useNavigate()
  
  return (
    <div className="space-y-6 pb-6 font-sora text-white bg-[#0A0A0A] min-h-screen -m-4 p-4">
      
      {/* Ticker */}
      <div className="bg-[#111] border-b border-[#333] -mx-4 px-4 py-1.5 flex justify-center items-center text-[10px] font-space font-bold text-[#F5C842]">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse mr-2"></span>
        GOLD 24K: ₹9,403.00/g | SILVER: ₹103.93/g
      </div>

      {/* Header Info */}
      <motion.div {...fadeUp(0)} className="flex items-center gap-4 mt-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4A017] to-[#F5C842] flex items-center justify-center text-black font-bold text-2xl shadow-lg border-2 border-black">
          RS
        </div>
        <div className="flex-1">
          <h1 className="text-xl font-bold">Rahul Sharma</h1>
          <p className="text-[11px] text-gray-400 font-space mt-0.5">ID: 1232131323</p>
          <div className="flex items-center gap-2 mt-1.5 text-[10px]">
            <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-bold border border-green-500/30">✓ KYC Verified</span>
            <span className="text-gray-500">Member since Jan 2024</span>
          </div>
        </div>
      </motion.div>

      {/* 4 Column Mini Stats */}
      <motion.div {...fadeUp(0.1)} className="grid grid-cols-4 gap-2">
        {[
          { label: 'Gold', val: '8.42g' },
          { label: 'Portfolio', val: '₹2,42,741' },
          { label: 'SIPs', val: '0' },
          { label: 'Referrals', val: '2' }
        ].map(s => (
          <div key={s.label} className="bg-[#1A1A1A] border border-[#333] rounded-xl py-3 px-1 text-center">
            <p className="text-[13px] font-space font-bold text-[#F5C842] truncate px-1" title={s.val}>{s.val}</p>
            <p className="text-[9px] text-gray-400 uppercase mt-1">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Referral Card */}
      <motion.div {...fadeUp(0.2)} className="bg-[linear-gradient(135deg,#1A1200,#2A1E00)] border border-[#D4A017] p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] text-6xl opacity-20">🎁</div>
        <h3 className="text-[15px] font-bold text-[#F5C842] mb-1">Invite & Earn</h3>
        <p className="text-[11px] text-gray-300 mb-4">Get 0.1g free gold per referral</p>
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-[10px] text-gray-400 uppercase">Completed</p>
            <p className="font-space font-bold text-sm">2 Referrals</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase">Earned</p>
            <p className="font-space font-bold text-sm text-[#F5C842]">0.2g</p>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <div className="flex-1 bg-[#0A0A0A] border border-[#D4A017]/30 rounded-lg py-2 px-3 flex items-center justify-between font-space text-[12px] font-bold text-[#F5C842]">
            G5-RAHU-KJY0
            <button className="text-gray-400 hover:text-white active:scale-95">📋</button>
          </div>
        </div>

        <button className="w-full h-[48px] bg-[#F5C842] text-[#0A0A0A] rounded-[12px] font-bold text-[15px] shadow-[0_4px_15px_rgba(245,200,66,0.3)] mb-4 active:scale-95 transition-transform">
          Share Referral Link
        </button>

        <div className="space-y-2 pt-3 border-t border-[#D4A017]/20">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Recent Referrals</p>
          <div className="flex justify-between text-[11px]">
            <span>Karan M. <span className="text-gray-500">(Apr 02)</span></span>
            <span className="text-green-400">+0.1g Credited</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span>Anita R. <span className="text-gray-500">(Apr 28)</span></span>
            <span className="text-[#F5C842]">Pending</span>
          </div>
        </div>
      </motion.div>

      {/* Balance Card */}
      <motion.div {...fadeUp(0.3)} className="bg-[#1A1A1A] border border-[#333] p-4 rounded-xl">
        <h3 className="text-[12px] font-bold text-gray-400 uppercase mb-3">Balance Overview</h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <p className="text-[10px] text-gray-500">Saved Gold</p>
            <p className="font-space font-bold text-[#F5C842]">8.42g</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Saved Silver</p>
            <p className="font-space font-bold">0.00g</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Referral Bonus</p>
            <p className="font-space font-bold text-[#F5C842]">0.20g</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500">Total Vault</p>
            <p className="font-space font-bold text-[#F5C842]">8.62g</p>
          </div>
        </div>
        <button className="w-full h-[40px] border border-[#D4A017] text-[#F5C842] rounded-[10px] text-xs font-bold bg-[#1A1200] active:scale-95 transition-transform">
          Request Delivery
        </button>
      </motion.div>

      {/* Menu Sections */}
      <motion.div {...fadeUp(0.4)} className="space-y-6">
        
        {/* Account */}
        <div>
          <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Account</h3>
          <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden divide-y divide-[#333]">
            {['Edit Profile', 'KYC Verification (✓ Verified)', 'Bank & UPI Accounts'].map(item => (
              <div key={item} className="flex justify-between items-center px-4 py-3.5 active:bg-[#222]">
                <span className={`text-[13px] font-medium ${item.includes('Verified') ? 'text-green-400' : ''}`}>{item}</span>
                <span className="text-gray-600">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Investment & Shop */}
        <div>
          <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Investment & Shop</h3>
          <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden divide-y divide-[#333]">
            {['My Orders', 'Transaction History (1 new)', 'Download Statement', 'My SIP Plans (0 active)', 'Investment Goals (0)', 'Rewards & Cashback', 'Gold Price Alerts'].map(item => (
              <div key={item} className="flex justify-between items-center px-4 py-3.5 active:bg-[#222]">
                <span className="text-[13px] font-medium">{item}</span>
                <span className="text-gray-600">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div>
          <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Preferences</h3>
          <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden divide-y divide-[#333]">
            {[
              { n: 'Notification Settings', i: '🔔' },
              { n: 'Security & 2FA', i: '🔒' },
              { n: 'Appearance', i: '🌙' }
            ].map(item => (
              <div key={item.n} className="flex justify-between items-center px-4 py-3.5 active:bg-[#222]">
                <span className="text-[13px] font-medium flex items-center gap-2">{item.i} {item.n}</span>
                <span className="text-gray-600">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Support & Legal */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Support</h3>
            <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden divide-y divide-[#333]">
              {['Help & FAQ', 'Chat with Support', 'Terms & Conditions', 'Privacy Policy'].map(item => (
                <div key={item} className="px-3 py-2.5 active:bg-[#222] text-[12px] cursor-pointer hover:text-[#F5C842] transition-colors">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Legal</h3>
            <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden divide-y divide-[#333]">
              {['Proof of Safety →', 'Nominee Details →', 'Policies →'].map(item => (
                <div key={item} onClick={() => { if(item === 'Proof of Safety →') navigate('/proof') }} className="px-3 py-2.5 active:bg-[#222] text-[12px] cursor-pointer hover:text-[#F5C842] transition-colors">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

      </motion.div>

      {/* Socials & Logout */}
      <motion.div {...fadeUp(0.5)} className="pt-6 pb-4 text-center">
        <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Contact Details</h3>
        <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-400 mb-8 px-4">
          <a href="#" className="flex items-center gap-1.5 hover:text-[#F5C842]"><span className="text-lg">💬</span> WhatsApp</a>
          <a href="#" className="flex items-center gap-1.5 hover:text-[#F5C842]"><span className="text-lg">📷</span> Instagram</a>
          <a href="#" className="flex items-center gap-1.5 hover:text-[#F5C842]"><span className="text-lg">🐦</span> Twitter/X</a>
          <a href="#" className="flex items-center gap-1.5 hover:text-[#F5C842]"><span className="text-lg">▶️</span> YouTube</a>
        </div>
        <button onClick={() => navigate('/login')} className="text-red-500 font-bold text-sm hover:underline py-2">
          Log Out
        </button>
        <p className="text-[10px] text-gray-600 mt-6 font-space">GOLDe5 v3.0.0 · SpixCapital · RBI Compliant</p>
      </motion.div>

    </div>
  )
}
