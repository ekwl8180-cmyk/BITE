import { ArrowRight, ArrowUpRight, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FoodArt } from '../components/FoodArt'
import { QuantityControl, ScreenHeading } from '../components/Ui'
import { useApp } from '../hooks/AppContext'
import { findProduct } from '../data/products'
import { formatPrice } from '../utils/format'

export default function CartScreen() {
  const { cart, total, updateQuantity, removeItem } = useApp()
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  return <main className="screen">
    <div className="topbar"><span className="brand-lockup"><span className="brand-mark">B</span><span>BITE<span className="brand-dot">.</span></span></span><span className="menu-count">ВАШ ЗАКАЗ</span></div>
    <ScreenHeading eyebrow={itemCount ? `${itemCount} ПОЗИЦИЙ В ЗАКАЗЕ` : 'ПОКА ПУСТО'} title="Корзина">Всё самое вкусное — здесь</ScreenHeading>
    {cart.length ? <>
      <div className="cart-list">{cart.map((item) => {
        const product = findProduct(item.productId)
        return <article className="cart-item" key={item.key}><Link to={`/product/${item.productId}`} className="cart-art"><FoodArt type={product?.art || 'burger'} variant={item.productId}/></Link><div className="cart-item-info"><div className="cart-item-title"><h3>{item.name}</h3><button className="remove-button" aria-label={`Удалить ${item.name}`} onClick={() => removeItem(item.key)}><Trash2 size={16}/></button></div><p>{item.size}{item.options.length ? ` · ${item.options.join(', ')}` : ''}</p><div className="cart-item-bottom"><strong>{formatPrice(item.unitPrice * item.quantity)}</strong><QuantityControl value={item.quantity} onChange={(value) => updateQuantity(item.key, value)}/></div></div></article>
      })}</div>
      <div className="pickup-note"><span>✳</span><div><strong>Самовывоз без очереди</strong><small>Приготовим к выбранному времени</small></div><ArrowUpRight size={17}/></div>
      <div className="total-card"><div><span>Промежуточный итог</span><strong>{formatPrice(total)}</strong></div><div><span>Самовывоз</span><strong className="free-label">Бесплатно</strong></div><div className="total-line"><span>Итого</span><strong>{formatPrice(total)}</strong></div></div>
      <Link to="/checkout" className="button button-primary cart-checkout">Перейти к оформлению <ArrowRight size={18}/></Link>
      <Link to="/menu" className="continue-link">Добавить что-нибудь ещё <ArrowUpRight size={15}/></Link>
    </> : <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={28}/></span><h2>Корзина ждёт вкусного</h2><p>Добавь бургер, фри или холодный лимонад — собери комбо по настроению.</p><Link to="/menu" className="button button-primary">Открыть меню <ArrowRight size={17}/></Link><div className="empty-suggestion"><span>НАШ ХИТ</span><div><strong>Дабл чизбургер</strong><small>Сочно, сырно, как надо</small></div><strong>{formatPrice(389)}</strong></div></div>}
  </main>
}
