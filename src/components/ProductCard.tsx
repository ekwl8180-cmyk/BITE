import { ArrowUpRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { FoodArt } from './FoodArt'
import { useApp } from '../hooks/AppContext'

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useApp()
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-visual" aria-label={`Подробнее: ${product.name}`}>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <FoodArt type={product.art} className="food-art"/><span className="visual-arrow"><ArrowUpRight size={15}/></span>
    </Link>
    <div className="product-info"><div className="product-title-row"><h3>{product.name}</h3><strong>{formatPrice(product.price)}</strong></div><p>{product.description}</p><div className="product-bottom"><span>{product.calories} ккал</span><button aria-label={`Добавить ${product.name}`} className="add-button" onClick={() => addItem({ productId: product.id, name: product.name, quantity: 1, unitPrice: product.price, options: [], size: 'Стандарт' })}><Plus size={18}/></button></div></div>
  </article>
}
