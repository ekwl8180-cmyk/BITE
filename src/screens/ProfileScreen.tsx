import { ArrowUpRight, Clock3, LogOut, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FoodArt } from '../components/FoodArt'
import { ScreenHeading } from '../components/Ui'
import { useApp } from '../hooks/AppContext'
import { findProduct } from '../data/products'
import { formatPrice } from '../utils/format'

export default function ProfileScreen() {
  const { orders, profileName, stamps, freeComboAvailable, resetDemo } = useApp()
  let user: { photo_url?: string; username?: string; last_name?: string } | undefined
  try { user = window.Telegram?.WebApp?.initDataUnsafe?.user } catch { user = undefined }
  const reset = () => { if (window.confirm('Сбросить корзину, историю заказов и штампы на этом устройстве?')) resetDemo() }
  return <main className="screen profile-screen">
    <div className="topbar"><span className="brand-lockup"><span className="brand-mark">B</span><span>BITE<span className="brand-dot">.</span></span></span><span className="menu-count">ЛИЧНЫЙ КАБИНЕТ</span></div>
    <ScreenHeading eyebrow="ТВОЙ BITE" title="Профиль"/>
    <section className="profile-card"><div className="profile-avatar">{user?.photo_url ? <img src={user.photo_url} alt="Фото профиля Telegram"/> : <span>{profileName.slice(0, 1).toUpperCase()}</span>}<i><Sparkles size={11}/></i></div><div><h2>{profileName}{user?.last_name ? ` ${user.last_name}` : ''}</h2><p>{user?.username ? `@${user.username}` : 'Демо-профиль'}</p><span className="profile-tag">{orders.length ? 'УЖЕ С НАМИ' : 'УЧАСТНИК BITE CLUB'}</span></div></section>
    <div className="stats-row"><div className="stat-card"><strong>{orders.length}</strong><span>заказов</span></div><div className="stat-card"><strong>{stamps}</strong><span>штампов</span></div><div className="stat-card"><strong>{stamps >= 6 ? 'BITE+' : 'Старт'}</strong><span>уровень</span></div></div>
    <section className="profile-loyalty"><div className="profile-section-head"><div><p className="eyebrow">BITE CLUB</p><h2>Копи вкусное</h2></div><Sparkles size={19}/></div><p>{freeComboAvailable ? <>Бесплатное комбо уже доступно в <Link to="/menu" state={{ category: 'Комбо' }}>меню</Link>.</> : <>До бесплатного комбо осталось <strong>{Math.max(0, 6 - stamps)} {Math.max(0, 6 - stamps) === 1 ? 'заказ' : 'заказа'}</strong></>}</p><div className="stamp-track">{Array.from({ length: 6 }, (_, i) => <span className={i < stamps ? 'filled' : ''} key={i}>{i < stamps ? 'B' : ''}</span>)}</div></section>
    <section className="history-section"><div className="profile-section-head"><div><p className="eyebrow">ТВОИ ПОКУПКИ</p><h2>История заказов</h2></div><Clock3 size={18}/></div>
      {orders.length ? <div className="history-list">{orders.map((order) => <article className="history-item" key={order.id}><div className="history-art"><FoodArt type={findProduct(order.items[0]?.productId)?.art || 'burger'} variant={order.items[0]?.productId}/></div><div className="history-copy"><div><strong>Заказ #{order.id}</strong><span>{formatPrice(order.total)}</span></div><p>{new Date(order.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })} · {order.items.reduce((sum, item) => sum + item.quantity, 0)} поз.</p><small><i/> {order.status}</small></div><Link aria-label={`Открыть заказ ${order.id}`} to={`/order/${order.id}`}><ArrowUpRight size={16}/></Link></article>)}</div> : <div className="history-empty"><span>🍟</span><p>Первый заказ — начало вкусной истории.</p><Link to="/menu">Посмотреть меню <ArrowUpRight size={15}/></Link></div>}
    </section>
    <button className="reset-button" onClick={reset}><LogOut size={17}/> Сбросить демо-данные</button>
    <div className="privacy-note"><ShieldCheck size={17}/><span>Данные хранятся только на этом устройстве</span></div>
  </main>
}
