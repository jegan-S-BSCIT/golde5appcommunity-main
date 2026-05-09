import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { PriceTick, ChangeIndicator } from '../components/SkeletonLoader'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const categories = ['All', 'Gold', 'Silver']

function BuyModal({ product, onClose }) {
  const { getProductPrice, addToCart, buyGold, buySilver, holdings, prices } = useAppStore()
  const livePrice = getProductPrice(product)
  const [qty, setQty] = useState(1)
  const [mode, setMode] = useState('cart') // 'cart' | 'instant'
  const total = Math.round(livePrice * qty * 100) / 100
  const canInstant = holdings.cashBalance >= total

  const handleInstant = () => {
    if (!canInstant) { toast.error('Insufficient wallet balance. Add funds first.'); return }
    if (product.category === 'gold')   buyGold(total)
    else                               buySilver(total)
    toast.success(`${qty}× ${product.name} purchased instantly!`, { icon: '✅' })
    onClose()
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="w-full max-w-sm bg-bg-card rounded-2xl border border-border-default p-5 space-y-4"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-text-primary">{product.img} {product.name}</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 text-text-muted">✕</button>
        </div>
        <div className="p-3 rounded-xl bg-bg-surface border border-border-default space-y-1.5">
          <div className="flex justify-between text-xs"><span className="text-text-muted">Live Price</span><PriceTick value={livePrice} prevValue={livePrice} size="text-sm" /></div>
          <div className="flex justify-between text-xs"><span className="text-text-muted">Purity</span><span className="font-semibold text-text-primary">{product.desc}</span></div>
          <div className="flex justify-between text-xs"><span className="text-text-muted">Stock</span><span className={`font-semibold ${product.stock < 10 ? 'text-warning' : 'text-success'}`}>{product.stock} units</span></div>
        </div>
        <div>
          <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-2">Quantity</label>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 rounded-xl border border-border-default hover:border-primary text-text-secondary hover:text-primary font-bold text-lg transition-all">−</button>
            <span className="flex-1 text-center text-xl font-bold text-text-primary">{qty}</span>
            <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-10 h-10 rounded-xl border border-border-default hover:border-primary text-text-secondary hover:text-primary font-bold text-lg transition-all">+</button>
          </div>
          <p className="text-center mt-2 text-sm font-bold text-primary">Total: ₹{total.toLocaleString('en-IN')}</p>
          {!canInstant && <p className="text-center text-[10px] text-warning mt-1">Wallet: ₹{holdings.cashBalance.toLocaleString('en-IN')} (insufficient)</p>}
        </div>
        <div className="flex gap-2">
          <button onClick={() => { addToCart(product); toast.success(`${product.name} added to cart`, { icon: '🛒' }); onClose() }}
            className="flex-1 py-3 rounded-xl border border-border-default hover:border-primary hover:text-primary text-text-secondary font-bold text-sm transition-all">
            🛒 Cart
          </button>
          <button onClick={handleInstant} disabled={!canInstant}
            className="flex-1 py-3 rounded-xl bg-primary text-bg-primary font-bold text-sm hover:bg-primary-dark transition-all shadow-md shadow-primary/20 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed">
            ⚡ Buy Now
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ShopPage() {
  const { products, prices, addToCart, cart, getProductPrice, getGoldChange, getSilverChange } = useAppStore()
  const navigate = useNavigate()
  const [category, setCategory] = useState('All')
  const [search, setSearch]     = useState('')
  const [sortBy, setSortBy]     = useState('default')
  const [selected, setSelected] = useState(null)
  const goldChange   = getGoldChange()
  const silverChange = getSilverChange()

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const matchCat    = category === 'All' || p.category === category.toLowerCase()
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
    if (sortBy === 'low')  list = [...list].sort((a, b) => getProductPrice(a) - getProductPrice(b))
    if (sortBy === 'high') list = [...list].sort((a, b) => getProductPrice(b) - getProductPrice(a))
    return list
  }, [products, category, search, sortBy, prices])

  const getCartQty = (id) => cart.find(c => c.id === id)?.qty || 0
  const cartCount  = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <div className="space-y-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-text-primary">Gold & Silver Shop</h1>
              <p className="text-xs text-text-muted mt-0.5">BIS Hallmarked · 100% Pure · Insured Delivery</p>
            </div>
            {cartCount > 0 && (
              <button onClick={() => navigate('/checkout')} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/15 border border-primary/30 text-primary text-xs font-bold hover:bg-primary/25 transition-all">
                🛒 Cart ({cartCount})
              </button>
            )}
          </div>
          {/* Live Prices Banner */}
          <div className="mt-3 p-3 rounded-xl bg-bg-card border border-border-default flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">Gold 24K</span>
              <PriceTick value={prices.gold24k} prevValue={prices.gold24kPrev} size="text-xs" prefix="₹" />
              <ChangeIndicator change={goldChange.change} pct={goldChange.pct} size="text-[9px]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">Silver</span>
              <PriceTick value={prices.silver} prevValue={prices.silverPrev} size="text-xs" prefix="₹" />
              <ChangeIndicator change={silverChange.change} pct={silverChange.pct} size="text-[9px]" />
            </div>
            <div className="flex items-center gap-1 text-[9px] text-text-muted ml-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />Prices update live
            </div>
          </div>
        </motion.div>

        {/* Search + Sort */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex gap-2">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gold, silver, coins..."
              className="w-full bg-bg-input border border-border-default rounded-xl pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 outline-none focus:border-primary transition-all" />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="bg-bg-input border border-border-default rounded-xl px-3 py-2.5 text-xs text-text-secondary outline-none focus:border-primary transition-all">
            <option value="default">Sort</option>
            <option value="low">Price ↑</option>
            <option value="high">Price ↓</option>
          </select>
        </motion.div>

        {/* Category Filters */}
        <div className="flex gap-2">
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${c === category ? 'border-primary bg-primary/10 text-primary' : 'border-border-default text-text-muted hover:border-border-hover'}`}>{c}</button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const livePrice = getProductPrice(product)
              const qty = getCartQty(product.id)
              return (
                <motion.div key={product.id} layout
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.02 }}
                  className="group p-3.5 rounded-2xl bg-bg-card border border-border-default hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 flex flex-col cursor-pointer"
                  onClick={() => setSelected(product)}>
                  {product.badge && (
                    <span className="self-start text-[8px] font-bold bg-primary/15 text-primary px-2 py-0.5 rounded-full mb-2 uppercase tracking-wider">{product.badge}</span>
                  )}
                  <div className="w-full aspect-square rounded-xl bg-bg-surface flex items-center justify-center text-4xl sm:text-5xl mb-2.5 group-hover:scale-105 transition-transform duration-200">
                    {product.img}
                  </div>
                  <h4 className="text-[13px] font-bold text-text-primary mb-0.5 truncate">{product.name}</h4>
                  <p className="text-[10px] text-text-muted mb-1 truncate">{product.desc}</p>
                  <p className={`text-[9px] font-semibold mb-2 ${product.stock < 10 ? 'text-warning' : 'text-text-muted'}`}>
                    {product.stock < 10 ? `⚠ Only ${product.stock} left` : `${product.stock} in stock`}
                  </p>
                  <div className="mt-auto">
                    <div className="flex items-baseline gap-1 mb-2">
                      <PriceTick value={livePrice} prevValue={livePrice} size="text-sm" />
                      <span className="text-[9px] text-text-muted">/{product.unit === 'per gram' ? 'g' : 'pc'}</span>
                    </div>
                    {qty > 0 ? (
                      <div className="flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 border border-primary/30">
                        <span className="text-[11px] font-bold text-primary">✓ In Cart ({qty})</span>
                      </div>
                    ) : (
                      <div className="py-2 rounded-lg bg-bg-surface border border-border-default hover:border-primary hover:bg-primary/10 text-text-secondary hover:text-primary text-[11px] font-bold text-center transition-all">
                        View & Buy
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm text-text-muted">No products found matching "{search}"</p>
            <button onClick={() => { setSearch(''); setCategory('All') }} className="text-xs text-primary font-bold mt-2 hover:underline">Clear filters</button>
          </div>
        )}

        {/* Trust Badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-2 pt-2">
          {[['🛡️','BIS Hallmarked'],['📦','Free Delivery'],['🔒','Insured']].map(([icon, label]) => (
            <div key={label} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-bg-card border border-border-default text-center">
              <span className="text-lg">{icon}</span>
              <span className="text-[9px] font-semibold text-text-muted">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Product Buy Modal */}
      <AnimatePresence>
        {selected && <BuyModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  )
}
