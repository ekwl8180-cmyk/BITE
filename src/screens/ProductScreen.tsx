import { ArrowLeft, Check, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FoodArt } from '../components/FoodArt'
import { Button, QuantityControl } from '../components/Ui'
import { useApp } from '../hooks/AppContext'
import { findProduct } from '../data/products'
import { formatPrice } from '../utils/format'

const extras = [{ name: 'Сыр', price: 49 }, { name: 'Бекон', price: 69 }, { name: 'Халапеньо', price: 39 }, { name: 'Дополнительный соус', price: 29 }]

export default function ProductScreen() {
  const { productId } = useParams()
  const product = findProduct(productId)
  const navigate = useNavigate()
  const { addItem } = useApp()
  const [size, setSize] = useState(product?.category === 'Напитки' ? '0,5 л' : 'Стандарт')
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [ice, setIce] = useState(true)
  const [syrup, setSyrup] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const isDrink = product?.category === 'Напитки'
  const isReward = product?.id === 'club-combo'
  const sizeOptions = isDrink ? [{ name: '0,3 л', add: 0 }, { name: '0,5 л', add: 50 }, { name: '0,7 л', add: 90 }] : [{ name: 'Мини', add: -60 }, { name: 'Стандарт', add: 0 }, { name: 'Макси', add: 80 }]
  const sizeLabel = sizeOptions.find((item) => item.name === size)?.name || sizeOptions[1].name
  const total = useMemo(() => isReward ? 0 : (product?.price || 0) + (sizeOptions.find((item) => item.name === size)?.add || 0) + selectedExtras.reduce((sum, name) => sum + (extras.find((item) => item.name === name)?.price || 0), 0) + (syrup && isDrink ? 30 : 0), [product, size, sizeOptions, selectedExtras, syrup, isDrink, isReward])
  if (!product) return <main className="screen"><Link to="/menu" className="back-link"><ArrowLeft size={17}/> В меню</Link><h1>Блюдо не найдено</h1></main>

  return <main className="screen product-screen">
    <Link to="/menu" className="back-link"><ArrowLeft size={17}/> Назад к меню</Link>
    <div className={`detail-art art-${product.art}`}><span className="detail-tag">{product.category}</span><FoodArt type={product.art} variant={product.id}/><span className="detail-sticker">BITE<br/>GOOD</span></div>
    <div className="detail-title"><div><p className="eyebrow">{isReward ? 'НАГРАДА BITE CLUB · 6 ИЗ 6 ШТАМПОВ' : `${product.calories} ККАЛ · СДЕЛАЕМ СРАЗУ ПОСЛЕ ЗАКАЗА`}</p><h1>{product.name}</h1></div><span>{isReward ? 'ТВОЁ' : formatPrice(product.price)}</span></div>
    <p className="detail-description">{product.description}</p>
    {!isReward && <><section className="option-section"><div className="option-heading"><h2>{isDrink ? 'Размер напитка' : 'Размер порции'}</h2><span>Выбери один</span></div><div className="size-options">{sizeOptions.map((item) => <button key={item.name} className={`size-option ${size === item.name ? 'selected' : ''}`} onClick={() => setSize(item.name)}><span>{item.name}</span><small>{item.add > 0 ? `+${formatPrice(item.add)}` : item.add < 0 ? `−${formatPrice(-item.add)}` : 'включено'}</small>{size === item.name && <Check size={14}/>}</button>)}</div></section>
    {isDrink ? <section className="option-section"><div className="option-heading"><h2>Настроить напиток</h2><span>по вкусу</span></div><label className="check-row"><span><strong>Лёд</strong><small>Освежающий, не перебивает вкус</small></span><input type="checkbox" checked={ice} onChange={(event) => setIce(event.target.checked)}/><i/></label><label className="check-row"><span><strong>Ванильный сироп</strong><small>Чуть больше сладости · +30 ₽</small></span><input type="checkbox" checked={syrup} onChange={(event) => setSyrup(event.target.checked)}/><i/></label></section> : <section className="option-section"><div className="option-heading"><h2>Добавить ещё?</h2><span>по желанию</span></div>{extras.map((item) => <label className="check-row" key={item.name}><span><strong>{item.name}</strong><small>+{formatPrice(item.price)}</small></span><input type="checkbox" checked={selectedExtras.includes(item.name)} onChange={() => setSelectedExtras((current) => current.includes(item.name) ? current.filter((name) => name !== item.name) : [...current, item.name])}/><i/></label>)}</section>}</>}
    <div className="detail-bottom">{isReward ? <span className="reward-quantity">1 подарок</span> : <QuantityControl value={quantity} onChange={(value) => setQuantity(Math.max(1, Math.min(20, value)))}/>}<Button className="detail-add" onClick={() => { const options = isDrink ? [ice ? 'Лёд' : 'Без льда', ...(syrup ? ['Ванильный сироп'] : [])] : selectedExtras; addItem({ productId: product.id, name: product.name, quantity: isReward ? 1 : quantity, unitPrice: total, options, size: sizeLabel }); navigate('/cart') }}>{isReward ? 'Забрать подарок' : 'Добавить'} · {formatPrice(total * quantity)} <Plus size={17}/></Button></div>
  </main>
}
