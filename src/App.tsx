import { lazy, Suspense, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Gift, X } from 'lucide-react'
import { BottomNav } from './components/BottomNav'
import { Loading } from './components/Ui'
import { useApp } from './hooks/AppContext'

const HomeScreen = lazy(() => import('./screens/HomeScreen'))
const MenuScreen = lazy(() => import('./screens/MenuScreen'))
const ProductScreen = lazy(() => import('./screens/ProductScreen'))
const CartScreen = lazy(() => import('./screens/CartScreen'))
const CheckoutScreen = lazy(() => import('./screens/CheckoutScreen'))
const OrderScreen = lazy(() => import('./screens/OrderScreen'))
const ProfileScreen = lazy(() => import('./screens/ProfileScreen'))

export function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const { rewardDialogOpen, closeRewardDialog } = useApp()
  const history = useRef<string[]>(['/'])
  const isPrimary = ['/', '/menu', '/cart', '/profile'].includes(location.pathname)

  useEffect(() => {
    const stack = history.current
    if (stack[stack.length - 1] !== location.pathname) stack.push(location.pathname)
  }, [location.pathname])

  useEffect(() => {
    let back: NonNullable<NonNullable<Window['Telegram']>['WebApp']>['BackButton'] | undefined
    try { back = window.Telegram?.WebApp?.BackButton } catch { /* Use browser navigation outside Telegram. */ }
    if (!back) return
    const onBack = () => {
      const stack = history.current
      if (stack.length > 1) {
        stack.pop()
        navigate(stack[stack.length - 1] || '/')
      } else navigate('/')
    }
    try {
      if (isPrimary) back.hide?.()
      else back.show?.()
      back.onClick?.(onBack)
    } catch { /* Telegram APIs are optional and may be unavailable in a browser. */ }
    return () => { try { back.offClick?.(onBack) } catch { /* Optional Telegram API. */ } }
  }, [isPrimary, navigate])

  return <div className="app-shell">
    <div className="app-content">
      <Suspense fallback={<Loading/>}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} className="route-screen" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.14 }}>
            <Routes location={location}>
              <Route path="/" element={<HomeScreen/>}/>
              <Route path="/menu" element={<MenuScreen/>}/>
              <Route path="/product/:productId" element={<ProductScreen/>}/>
              <Route path="/cart" element={<CartScreen/>}/>
              <Route path="/checkout" element={<CheckoutScreen/>}/>
              <Route path="/order/:orderId" element={<OrderScreen/>}/>
              <Route path="/profile" element={<ProfileScreen/>}/>
              <Route path="*" element={<HomeScreen/>}/>
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </div>
    {isPrimary && <BottomNav/>}
    <AnimatePresence>
      {rewardDialogOpen && <motion.div className="reward-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.section className="reward-dialog" role="dialog" aria-modal="true" aria-labelledby="reward-title" initial={{ y: 14, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 8, scale: .98 }} transition={{ duration: reduceMotion ? 0 : .18 }}>
          <button className="reward-close" aria-label="Закрыть" onClick={closeRewardDialog}><X size={17}/></button>
          <span className="reward-confetti">✳</span>
          <p className="eyebrow">BITE CLUB · 6 ИЗ 6</p>
          <h2 id="reward-title">Поздравляем!<br/>Ты собрал все штампы</h2>
          <p>Бесплатное комбо уже ждёт тебя в меню. Выбирай награду и добавляй в заказ.</p>
          <button className="button button-primary" onClick={() => { closeRewardDialog(); navigate('/menu', { state: { category: 'Комбо' } }) }}><Gift size={17}/> Забрать комбо</button>
          <button className="reward-later" onClick={closeRewardDialog}>Заберу позже</button>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  </div>
}
