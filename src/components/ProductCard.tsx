import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { FoodArt } from './FoodArt'
import { useApp } from '../hooks/AppContext'

export function ProductCard({ product }: { product: Product }) {
  const { addItem, cart } = useApp()
  const rewardInCart = product.id === 'club-combo' && cart.some((item) => item.productId === 'club-combo')
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className={`product-visual art-${product.art}`} aria-label={`Подробнее: ${product.name}`}>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <FoodArt type={product.art} variant={product.id} className="food-art"/><span className="visual-arrow"><ArrowUpRight size={15}/></span>
    </Link>
    <div className="product-info"><div className="product-title-row"><h3>{product.name}</h3><strong className={product.price === 0 ? 'reward-price' : ''}>{product.price === 0 ? 'БЕСПЛАТНО' : formatPrice(product.price)}</strong></div><p>{product.description}</p><div className="product-bottom"><span>{product.price === 0 ? 'Подарок клуба' : `${product.calories} ккал`}</span><button disabled={rewardInCart} aria-label={rewardInCart ? `${product.name} уже в корзине` : `Добавить ${product.name}`} className={`add-button ${rewardInCart ? 'added' : ''}`} onClick={() => addItem({ productId: product.id, name: product.name, quantity: 1, unitPrice: product.price, options: [], size: 'Стандарт' })}>{rewardInCart ? <Check size={18}/> : <Plus size={18}/>}</button></div></div>
  </article>
}
