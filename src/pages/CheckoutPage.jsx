import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateCartQty, clearCart, getCartTotal, getProductPrice, holdings } = useAppStore()
  const total     = getCartTotal()
  const delivery  = total > 10000 ? 0 : 99
  const gst       = Math.round(total * 0.03 * 100) / 100
  const grandTotal = Math.round((total + delivery + gst) * 100) / 100
  const [promoCode, setPromoCode]     = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const discount = promoApplied ? Math.round(total * 0.05 * 100) / 100 : 0
  const finalTotal = Math.round((grandTotal - discount) * 100) / 100

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'GOLD5SAVE') {
      setPromoApplied(true)
      toast.success('5% discount applied!', { icon: '🎉' })
    } else {
      toast.error('Invalid promo code')
    }
  }

  const handleProceed = () => {
    if (cart.length === 0) { toast.error('Cart is empty'); return }
    if (holdings.cashBalance < finalTotal) {
      toast.error(`Insufficient wallet balance. Add ₹${(finalTotal - holdings.cashBalance).toLocaleString('en-IN')} more.`)
      return
    }
    navigate('/payment')
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Your cart is empty</h2>
        <p className="text-sm text-text-muted mb-6">Add gold & silver products to your cart</p>
        <button onClick={() => navigate('/shop')} className="px-6 py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all shadow-md shadow-primary/20">
          Browse Shop
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-w-lg mx-auto">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold text-text-primary">Your Cart</h1>
        <p className="text-xs text-text-muted mt-0.5">{cart.length} item{cart.length !== 1 ? 's' : ''} · Wallet: ₹{holdings.cashBalance.toLocaleString('en-IN')}</p>
      </motion.div>

      {/* Cart Items */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {cart.map((item, i) => {
            const livePrice = getProductPrice(item)
            const itemTotal = Math.round(livePrice * item.qty * 100) / 100
            return (
              <motion.div key={item.id} layout
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10, height: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-bg-card border border-border-default">
                <div className="w-12 h-12 rounded-xl bg-bg-surface flex items-center justify-center text-2xl shrink-0">{item.img}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-text-primary truncate">{item.name}</p>
                  <p className="text-[10px] text-text-muted">{item.desc}</p>
                  <p className="text-xs font-bold text-primary mt-0.5">₹{livePrice.toLocaleString('en-IN')} / {item.unit === 'per gram' ? 'g' : 'pc'}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-sm font-bold text-text-primary tabular-nums">₹{itemTotal.toLocaleString('en-IN')}</p>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateCartQty(item.id, item.qty - 1)}
                      className="w-7 h-7 rounded-lg border border-border-default hover:border-primary text-text-muted hover:text-primary font-bold text-sm transition-all flex items-center justify-center">−</button>
                    <span className="w-6 text-center text-sm font-bold text-text-primary">{item.qty}</span>
                    <button onClick={() => updateCartQty(item.id, item.qty + 1)}
                      className="w-7 h-7 rounded-lg border border-border-default hover:border-primary text-text-muted hover:text-primary font-bold text-sm transition-all flex items-center justify-center">+</button>
                    <button onClick={() => { removeFromCart(item.id); toast('Item removed', { icon: '🗑️' }) }}
                      className="w-7 h-7 rounded-lg border border-error/20 text-error hover:bg-error/10 font-bold text-sm transition-all flex items-center justify-center ml-1">✕</button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Promo Code */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="p-4 rounded-xl bg-bg-card border border-border-default">
        <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Promo Code</p>
        <div className="flex gap-2">
          <input type="text" value={promoCode} onChange={e => setPromoCode(e.target.value.toUpperCase())}
            placeholder="Enter code e.g. GOLD5SAVE" disabled={promoApplied}
            className="flex-1 bg-bg-input border border-border-default rounded-xl px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary transition-all disabled:opacity-50 placeholder:text-text-muted/40" />
          <button onClick={handlePromo} disabled={promoApplied || !promoCode}
            className="px-4 rounded-xl bg-primary/15 text-primary font-bold text-xs hover:bg-primary/25 transition-all disabled:opacity-40 border border-primary/20">
            {promoApplied ? '✓ Applied' : 'Apply'}
          </button>
        </div>
      </motion.div>

      {/* Order Summary */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="p-4 rounded-xl bg-bg-card border border-border-default space-y-2">
        <p className="text-xs font-bold text-text-primary mb-3">Order Summary</p>
        {[
          { label: 'Subtotal',      value: `₹${total.toLocaleString('en-IN')}` },
          { label: 'Delivery',      value: delivery === 0 ? '🎁 Free' : `₹${delivery}` },
          { label: 'GST (3%)',      value: `₹${gst.toLocaleString('en-IN')}` },
          ...(promoApplied ? [{ label: 'Promo Discount', value: `-₹${discount.toLocaleString('en-IN')}`, color: 'text-success' }] : []),
        ].map(row => (
          <div key={row.label} className="flex justify-between text-sm">
            <span className="text-text-muted">{row.label}</span>
            <span className={`font-semibold ${row.color || 'text-text-primary'}`}>{row.value}</span>
          </div>
        ))}
        <div className="border-t border-border-default pt-2 flex justify-between">
          <span className="text-sm font-bold text-text-primary">Total</span>
          <span className="text-base font-extrabold text-primary">₹{finalTotal.toLocaleString('en-IN')}</span>
        </div>
        {delivery === 0 && <p className="text-[10px] text-success text-center">🎁 Free delivery on orders above ₹10,000</p>}
      </motion.div>

      {/* Wallet balance check */}
      {holdings.cashBalance < finalTotal && (
        <div className="p-3 rounded-xl bg-warning/10 border border-warning/20 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <div>
            <p className="text-xs font-bold text-warning">Insufficient wallet balance</p>
            <p className="text-[10px] text-text-muted">Need ₹{(finalTotal - holdings.cashBalance).toLocaleString('en-IN')} more</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pb-2">
        <button onClick={() => { clearCart(); toast('Cart cleared', { icon: '🗑️' }) }}
          className="px-4 py-3 rounded-xl border border-error/20 text-error text-sm font-bold hover:bg-error/5 transition-all">
          Clear
        </button>
        <button onClick={handleProceed}
          className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-dark text-bg-primary font-bold text-sm transition-all shadow-md shadow-primary/20 active:scale-[0.97] disabled:opacity-50"
          disabled={holdings.cashBalance < finalTotal}>
          Proceed to Payment →
        </button>
      </div>
    </div>
  )
}
