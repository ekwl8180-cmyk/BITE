import { ArrowRight, CalendarPlus, Check, Clock3, Copy, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ScreenHeading } from '../components/Ui'
import { useApp } from '../hooks/AppContext'
import { formatPrice, createCalendarFile } from '../utils/format'

export default function OrderScreen() {
  const { orderId } = useParams()
  const { orders } = useApp()
  const order = orders.find((item) => item.id === orderId)
  if (!order) return <main className="screen order-missing"><span className="success-icon"><Check size={27}/></span><ScreenHeading title="Заказ не найден">Похоже, этот демо-заказ уже сбросили.</ScreenHeading><Link to="/menu" className="button button-primary">Собрать новый <ArrowRight size={17}/></Link></main>
  return <main className="screen order-screen">
    <div className="success-hero"><span className="success-icon"><Check size={26}/></span><p className="eyebrow">ЗАКАЗ ПРИНЯТ В ДЕМО</p><h1>Всё, готовим!</h1><p>Твой заказ уже в пути к нашей воображаемой кухне.</p><div className="order-number"><span>НОМЕР ЗАКАЗА</span><strong>#{order.id}</strong><button aria-label="Скопировать номер" onClick={() => { try { void navigator.clipboard?.writeText(order.id) } catch { /* Clipboard is optional. */ } }}><Copy size={15}/></button></div></div>
    <div className="order-status"><div className="status-graphic"><span className="status-pulse"/><span>✳</span></div><div><strong>Готовится</strong><small>Примерно 15–20 минут</small></div><span className="status-live">СЕЙЧАС</span></div>
    <section className="order-info-card"><div className="order-detail-heading"><h2>Детали заказа</h2><span>{new Date(order.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}</span></div><div className="order-items">{order.items.map((item, i) => <div key={`${item.key}-${i}`}><span>{item.quantity} × {item.name}<small>{item.options.join(', ')}</small></span><strong>{formatPrice(item.quantity * item.unitPrice)}</strong></div>)}</div><div className="order-total-row"><span>Итого · самовывоз бесплатный</span><strong>{formatPrice(order.total)}</strong></div><div className="pickup-time-row"><span className="pickup-time-icon"><Clock3 size={17}/></span><div><small>ЗАБЕРИ ЗАКАЗ</small><strong>{order.pickupTime}</strong></div><MapPin size={18}/></div></section>
    <button className="button button-secondary calendar-button" onClick={() => createCalendarFile(order)}><CalendarPlus size={18}/> Добавить в календарь <span>.ics</span></button>
    <Link to="/menu" className="button button-primary new-order-button">Сделать ещё заказ <ArrowRight size={18}/></Link>
    <p className="demo-caption">Спасибо, что тестируешь BITE. В этой версии заказ сохраняется только на твоём устройстве.</p>
  </main>
}
