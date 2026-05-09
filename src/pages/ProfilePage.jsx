import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, updateUser, logout, holdings, portfolio, transactions, activeSIPs, referrals, goals } = useAppStore()
  const navigate  = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm]       = useState({ name: user.name, email: user.email, phone: user.phone })
  const [activeSection, setActiveSection] = useState('profile') // profile | referral | security

  const handleSave = () => {
    updateUser({ name: form.name, email: form.email })
    setEditing(false)
    toast.success('Profile updated ✅')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
    toast('Logged out', { icon: '👋' })
  }

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(user.referralCode || 'G5-USER-0000')
    toast.success('Referral code copied!', { icon: '📋' })
  }

  const handleShareReferral = () => {
    const text = `Join GOLDe5 and get 0.1g free gold! Use my code: ${user.referralCode}\nhttps://golde5.app/ref/${user.referralCode}`
    if (navigator.share) {
      navigator.share({ title: 'GOLDe5 Referral', text })
    } else {
      navigator.clipboard?.writeText(text)
      toast.success('Referral link copied!')
    }
  }

  const completedRefs = referrals.filter(r => r.status === 'completed').length
  const totalBonus    = referrals.filter(r => r.status === 'completed').reduce((s, r) => s + r.bonus, 0)

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: '👤', label: 'Edit Profile',         action: () => setEditing(!editing) },
        { icon: '🛡️', label: 'KYC Verification',     badge: user.kycStatus === 'verified' ? '✓ Verified' : 'Pending', badgeColor: 'success' },
        { icon: '🏦', label: 'Bank & UPI Accounts',  action: () => toast('Bank management coming soon', { icon: '🏦' }) },
        { icon: '📊', label: 'Transaction History',   action: () => navigate('/portfolio'), badge: `${transactions.length}`, badgeColor: 'primary' },
        { icon: '📄', label: 'Download Statement',   action: () => toast.success('Statement downloaded', { icon: '📄' }) },
      ],
    },
    {
      title: 'Investment',
      items: [
        { icon: '🔄', label: 'My SIP Plans',         action: () => navigate('/sip'), badge: `${activeSIPs.length} active`, badgeColor: 'success' },
        { icon: '🎯', label: 'Investment Goals',      action: () => navigate('/sip'), badge: `${goals.length}`, badgeColor: 'primary' },
        { icon: '💰', label: 'Rewards & Cashback',    action: () => toast('Rewards coming soon', { icon: '💰' }) },
        { icon: '📈', label: 'Gold Price Alerts',     action: () => toast('Price alerts coming soon', { icon: '📈' }) },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: '🔔', label: 'Notification Settings', action: () => toast('Notification settings', { icon: '🔔' }) },
        { icon: '🔒', label: 'Security & 2FA',        action: () => toast('Security settings', { icon: '🔒' }) },
        { icon: '🌙', label: 'Appearance',             action: () => toast('Dark mode active', { icon: '🌙' }) },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: '❓', label: 'Help & FAQ',             action: () => toast('Help center opening...', { icon: '❓' }) },
        { icon: '💬', label: 'Chat with Support',      action: () => toast('Connecting to support...', { icon: '💬' }) },
        { icon: '📋', label: 'Terms & Conditions',     action: () => toast('Opening terms...', { icon: '📋' }) },
        { icon: '📄', label: 'Privacy Policy',         action: () => toast('Opening privacy policy...', { icon: '📄' }) },
      ],
    },
  ]

  return (
    <div className="space-y-5">
      {/* Profile Card */}
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-bg-card border border-border-default">
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-2xl font-bold text-primary border border-primary/20">
              {user.name.split(' ').map(n => n[0]).join('').slice(0,2)}
            </div>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-bg-card flex items-center justify-center text-[8px]">✓</span>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-text-primary">{user.name}</h2>
            <p className="text-xs text-text-muted">{user.phone}</p>
            {user.email && <p className="text-xs text-text-muted">{user.email}</p>}
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[10px] font-bold bg-success/15 text-success px-2 py-0.5 rounded-full">KYC Verified</span>
              <span className="text-[10px] text-text-muted">· Member since {user.joinedDate || 'Jan 2024'}</span>
            </div>
          </div>
          <button onClick={() => setEditing(!editing)} className="w-8 h-8 rounded-xl border border-border-default flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
        </div>

        <AnimatePresence>
          {editing && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="space-y-3 pt-4 border-t border-border-default overflow-hidden">
              {[
                { key: 'name',  label: 'Full Name',  type: 'text' },
                { key: 'email', label: 'Email',       type: 'email' },
                { key: 'phone', label: 'Phone',       type: 'tel', disabled: true },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs text-text-muted font-semibold mb-1">{f.label}</label>
                  <input type={f.type} value={form[f.key]} disabled={f.disabled}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary transition-all disabled:opacity-40" />
                </div>
              ))}
              <div className="flex gap-2">
                <button onClick={() => setEditing(false)} className="flex-1 py-2.5 rounded-xl border border-border-default text-text-muted text-sm font-semibold hover:border-border-hover transition-all">Cancel</button>
                <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all">Save</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Portfolio Stats */}
        <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-border-default">
          {[
            { label: 'Gold', value: `${holdings.goldGrams.toFixed(2)}g` },
            { label: 'Portfolio', value: `₹${(portfolio.totalValue / 1000).toFixed(1)}K` },
            { label: 'SIPs', value: `${activeSIPs.length}` },
            { label: 'Referrals', value: `${completedRefs}` },
          ].map(s => (
            <div key={s.label} className="text-center p-2 rounded-xl bg-bg-surface border border-border-default">
              <p className="text-sm font-bold text-text-primary tabular-nums">{s.value}</p>
              <p className="text-[9px] text-text-muted font-semibold mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Referral Section */}
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="p-5 rounded-2xl bg-gradient-to-br from-primary/8 to-primary/3 border border-primary/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎁</span>
            <div>
              <h4 className="text-sm font-bold text-text-primary">Invite & Earn</h4>
              <p className="text-xs text-text-muted">Get 0.1g free gold per referral · {completedRefs} completed · {totalBonus.toFixed(1)}g earned</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          <div className="flex-1 bg-bg-input border border-primary/30 rounded-xl px-3 py-2.5 text-sm text-primary font-mono font-bold tracking-wider">
            {user.referralCode || 'G5-USER-0000'}
          </div>
          <button onClick={handleCopyCode} className="px-4 rounded-xl bg-primary/15 text-primary font-bold text-xs hover:bg-primary/25 transition-colors border border-primary/20">Copy</button>
        </div>
        <button onClick={handleShareReferral}
          className="w-full py-2.5 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/20">
          📤 Share Referral Link
        </button>

        {/* Referral History */}
        {referrals.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Recent Referrals</p>
            {referrals.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center justify-between py-2 border-t border-border-default/50">
                <div>
                  <p className="text-xs font-semibold text-text-primary">{r.name}</p>
                  <p className="text-[10px] text-text-muted">{r.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-primary">+{r.bonus}g</p>
                  <span className={`text-[9px] font-bold ${r.status === 'completed' ? 'text-success' : 'text-warning'}`}>
                    {r.status === 'completed' ? '✓ Credited' : '⏳ Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Menu Sections */}
      {menuSections.map((section, si) => (
        <motion.section key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * (si + 1) }}>
          <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.15em] mb-2 px-1">{section.title}</h3>
          <div className="rounded-2xl bg-bg-card border border-border-default overflow-hidden">
            {section.items.map((item, i) => (
              <button key={item.label} onClick={item.action}
                className={`w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.02] active:bg-white/[0.04] transition-colors ${i < section.items.length - 1 ? 'border-b border-border-default/50' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-sm font-medium text-text-primary">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.badgeColor === 'success' ? 'bg-success/10 text-success' :
                      item.badgeColor === 'primary' ? 'bg-primary/10 text-primary' :
                      'bg-bg-surface text-text-muted'
                    }`}>{item.badge}</span>
                  )}
                  <svg className="w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </div>
              </button>
            ))}
          </div>
        </motion.section>
      ))}

      {/* Logout */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <button onClick={handleLogout} className="w-full py-3.5 rounded-xl border border-error/30 text-error font-bold text-sm hover:bg-error/5 transition-colors active:scale-[0.98]">
          Log Out
        </button>
        <p className="text-center text-[10px] text-text-muted py-4">GOLDe5 v3.0.0 · SpixCapital · RBI Compliant</p>
      </motion.div>
    </div>
  )
}
