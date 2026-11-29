import { ArrowLeft, ArrowRight, Clock3, MapPin, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button, ScreenHeading } from '../components/Ui'
import { useApp } from '../hooks/AppContext'
import { pickupOptions, formatPrice } from '../utils/format'

export default function CheckoutScreen() {
  const { cart, total, profileName, placeOrder } = useApp()
  const navigate = useNavigate()
  const times = pickupOptions()
  const [pickupTime, setPickupTime] = useState(times[0])
  const [name, setName] = useState(profileName)
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  if (!cart.length) return <Navigate to="/cart" replace/>
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10) { setPhoneError('Проверь номер — нужно не меньше 10 цифр.'); return }
    const order = placeOrder({ pickupTime, customerName: name.trim() || profileName })
    navigate(`/order/${order.id}`, { replace: true })
  }
  return <main className="screen checkout-screen">
    <Link to="/cart" className="back-link"><ArrowLeft size={17}/> Корзина</Link>
    <ScreenHeading eyebrow="ПОСЛЕДНИЙ ШАГ" title="Оформление">Пара деталей — и заказ уже готовится</ScreenHeading>
    <form onSubmit={submit}>
      <section className="checkout-section"><div className="form-section-title"><span className="form-icon"><Clock3 size={17}/></span><div><h2>Когда заберёшь?</h2><p>Уже упакуем к твоему приходу</p></div></div><div className="time-options">{times.map((time, i) => <button type="button" key={`${time}-${i}`} onClick={() => setPickupTime(time)} className={`time-option ${pickupTime === time ? 'selected' : ''}`}>{i === 0 ? <><strong>Как можно скорее</strong><span>~ 15–20 минут</span></> : <><strong>{time.split(', ')[1]}</strong><span>{time.split(', ')[0]}</span></>}{pickupTime === time && <span className="time-check">✓</span>}</button>)}</div></section>
      <section className="checkout-section"><div className="form-section-title"><span className="form-icon"><MapPin size={17}/></span><div><h2>Кто забирает?</h2><p>На всякий случай — чтобы узнать тебя</p></div></div><label className="form-field"><span>Имя</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Как к тебе обращаться" required/></label><label className="form-field"><span>Номер телефона</span><input type="tel" inputMode="tel" value={phone} onChange={(event) => { setPhone(event.target.value); setPhoneError('') }} placeholder="+7 900 000-00-00" required aria-invalid={!!phoneError}/>{phoneError && <small className="field-error">{phoneError}</small>}</label></section>
      <section className="checkout-total"><div><span>{cart.reduce((sum, item) => sum + item.quantity, 0)} позиции</span><strong>{formatPrice(total)}</strong></div><div><span>Самовывоз</span><strong>Бесплатно</strong></div><div className="total-line"><span>К оплате</span><strong>{formatPrice(total)}</strong></div></section>
      <div className="demo-warning"><ShieldCheck size={18}/><p><strong>Это демо-версия</strong><br/>Оплата и отправка заказа в ресторан не выполняются.</p></div>
      <Button className="checkout-submit" type="submit">Подтвердить заказ <ArrowRight size={18}/></Button>
    </form>
  </main>
}
