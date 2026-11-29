import { House, ShoppingBag, Utensils, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useApp } from '../hooks/AppContext'

const links = [
  { to: '/', label: 'Главная', Icon: House },
  { to: '/menu', label: 'Меню', Icon: Utensils },
  { to: '/cart', label: 'Корзина', Icon: ShoppingBag },
  { to: '/profile', label: 'Профиль', Icon: UserRound },
]

export function BottomNav() {
  const { cart } = useApp()
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  return <nav className="bottom-nav" aria-label="Основная навигация">{links.map(({ to, label, Icon }) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><span className="nav-icon"><Icon size={20}/>{to === '/cart' && count > 0 && <i>{count}</i>}</span><span>{label}</span></NavLink>)}</nav>
}
