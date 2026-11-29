import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { CartItem, LocalOrder } from '../types'

interface AppState {
  cart: CartItem[]
  orders: LocalOrder[]
  stamps: number
  freeComboAvailable: boolean
  rewardDialogOpen: boolean
  profileName: string
  total: number
  addItem: (item: Omit<CartItem, 'key'>) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  placeOrder: (input: Omit<LocalOrder, 'id' | 'items' | 'total' | 'createdAt' | 'status'>) => LocalOrder
  resetDemo: () => void
  closeRewardDialog: () => void
}

const Context = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartItem[]>('bite.cart', [])
  const [orders, setOrders] = useLocalStorage<LocalOrder[]>('bite.orders', [])
  const [stamps, setStamps] = useLocalStorage<number>('bite.stamps', 0)
  const [freeComboAvailable, setFreeComboAvailable] = useLocalStorage<boolean>('bite.freeComboAvailable', false)
  const [rewardDialogOpen, setRewardDialogOpen] = useState(false)
  const [profileName] = useState(() => {
    try { return window.Telegram?.WebApp?.initDataUnsafe?.user?.first_name || 'Алекс' } catch { return 'Алекс' }
  })
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), [cart])

  const value: AppState = {
    cart, orders, stamps, freeComboAvailable, rewardDialogOpen, profileName, total,
    addItem: (item) => setCart((current) => {
      if (item.productId === 'club-combo' && current.some((existing) => existing.productId === 'club-combo')) return current
      return [...current, { ...item, key: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` }]
    }),
    updateQuantity: (key, quantity) => setCart((current) => quantity < 1 ? current.filter((item) => item.key !== key) : current.map((item) => item.key === key ? { ...item, quantity } : item)),
    removeItem: (key) => setCart((current) => current.filter((item) => item.key !== key)),
    placeOrder: (input) => {
      const order: LocalOrder = { ...input, id: Math.random().toString(36).slice(2, 8).toUpperCase(), items: cart, total, createdAt: new Date().toISOString(), status: 'Готовится' }
      setOrders((current) => [order, ...current])
      const usedReward = cart.some((item) => item.productId === 'club-combo')
      if (usedReward) {
        setFreeComboAvailable(false)
        setStamps(0)
      } else if (!freeComboAvailable && stamps === 5) {
        setStamps(6)
        setFreeComboAvailable(true)
        setRewardDialogOpen(true)
      } else {
        setStamps((current) => Math.min(6, current + 1))
      }
      setCart([])
      try { window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred?.('success') } catch { /* Optional Telegram feature. */ }
      return order
    },
    resetDemo: () => { setCart([]); setOrders([]); setStamps(0); setFreeComboAvailable(false); setRewardDialogOpen(false) },
    closeRewardDialog: () => setRewardDialogOpen(false),
  }

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useApp() {
  const context = useContext(Context)
  if (!context) throw new Error('useApp должен вызываться внутри AppProvider')
  return context
}
