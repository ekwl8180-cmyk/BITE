import { ArrowRight, ArrowUpRight, Flame, MapPin, Sparkles, Truck, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FoodArt } from '../components/FoodArt'
import { ProductCard } from '../components/ProductCard'
import { useApp } from '../hooks/AppContext'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { formatPrice } from '../utils/format'

export default function HomeScreen() {
  const { profileName, stamps, freeComboAvailable } = useApp()
  const [showDeliveryNote, setShowDeliveryNote] = useState(false)
  const popular = [PRODUCTS[0], PRODUCTS[5], PRODUCTS[10]]
  const ordersLeft = Math.max(0, 6 - stamps)
  const orderWord = ordersLeft === 1 ? 'заказ' : ordersLeft >= 2 && ordersLeft <= 4 ? 'заказа' : 'заказов'
  return <main className="screen home-screen">
    <header className="topbar"><Link to="/" className="brand-lockup"><span className="brand-mark">B</span><span>BITE<span className="brand-dot">.</span></span></Link><div className="fulfillment-switch"><button className="fulfillment-option selected" aria-pressed="true"><MapPin size={13}/> Самовывоз</button><button className="fulfillment-option delivery" aria-expanded={showDeliveryNote} onClick={() => setShowDeliveryNote((visible) => !visible)}><Truck size={13}/> Доставка <span>скоро</span></button></div></header>
    {showDeliveryNote && <div className="delivery-note"><span>Доставка пока в разработке — скоро появится!</span><button aria-label="Закрыть" onClick={() => setShowDeliveryNote(false)}><X size={14}/></button></div>}
    <section className="greeting"><p>Привет, <span>{profileName}</span> <span className="wave">✳</span></p><h1>Что сегодня<br/>вкусного?</h1><p className="subheading">Закажи заранее — забери без очереди</p></section>
    <section className="weekly-card">
      <div className="weekly-copy"><span className="weekly-kicker"><Sparkles size={13}/> ВЫБОР НЕДЕЛИ</span><h2>Комбо<br/>недели</h2><p>Дабл чизбургер<br/>+ фри</p><div className="weekly-price">{formatPrice(499)} <span>вместо 628 ₽</span></div><Link className="weekly-cta" to="/product/week-combo">Попробовать <ArrowRight size={15}/></Link></div>
      <div className="weekly-art"><span className="sunburst">BITE<br/>MORE</span><FoodArt type="combo"/></div>
      <span className="weekly-number">01 / 04</span>
    </section>
    <section className="section-block category-section"><div className="section-heading"><div><p className="eyebrow">СОБЕРИ СВОЁ</p><h2>Что хочется?</h2></div><Link className="text-link" to="/menu">Всё меню <ArrowUpRight size={15}/></Link></div><div className="category-row">{CATEGORIES.map((category, i) => <Link key={category} to="/menu" state={{ category }} className={`category-pill category-${i}`}><span className="category-emoji">{['🍔', '🍟', '🍗', '🥤'][i]}</span><span>{category}</span><ArrowRight size={14}/></Link>)}</div></section>
    <section className="section-block"><div className="section-heading"><div><p className="eyebrow"><Flame size={13}/> БЕРУТ ЧАЩЕ</p><h2>Популярное</h2></div><Link className="text-link" to="/menu">В меню <ArrowUpRight size={15}/></Link></div><div className="product-grid home-products">{popular.map((product) => <ProductCard product={product} key={product.id}/>)}</div></section>
    <section className="club-card"><div className="club-top"><span className="club-icon">✳</span><span>BITE CLUB</span><span className="club-level">ТВОЙ УРОВЕНЬ</span></div><h2>{freeComboAvailable ? <>Поздравляем!<br/>Комбо уже в меню</> : ordersLeft ? <>Ещё {ordersLeft} {orderWord}<br/>до бесплатного комбо</> : <>Бесплатное комбо<br/>уже ждёт тебя</>}</h2><div className="stamp-track">{Array.from({ length: 6 }, (_, i) => <span className={i < stamps ? 'filled' : ''} key={i}>{i < stamps ? 'B' : ''}</span>)}</div><p>{freeComboAvailable ? 'Забери подарок в разделе «Комбо»' : 'Каждый заказ — ближе к подарку'}</p></section>
    <Link to="/menu" className="button button-primary home-cta">Собрать заказ <ArrowRight size={18}/></Link>
    <footer className="home-footer"><span>СДЕЛАНО С АППЕТИТОМ</span><span>МОСКВА · 2026</span></footer>
  </main>
}
