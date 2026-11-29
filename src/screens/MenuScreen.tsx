import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ScreenHeading } from '../components/Ui'
import { CATEGORIES, CLUB_REWARD_PRODUCT, PRODUCTS } from '../data/products'
import type { Category } from '../types'
import { useApp } from '../hooks/AppContext'

export default function MenuScreen() {
  const location = useLocation()
  const { freeComboAvailable } = useApp()
  const initial = (location.state as { category?: Category } | null)?.category || 'Все'
  const [category, setCategory] = useState<string>(initial)
  const [query, setQuery] = useState('')
  const menuProducts = useMemo(() => freeComboAvailable ? [...PRODUCTS, CLUB_REWARD_PRODUCT] : PRODUCTS, [freeComboAvailable])
  const filtered = useMemo(() => menuProducts.filter((item) => (category === 'Все' || item.category === category) && `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase().trim())), [category, menuProducts, query])
  return <main className="screen">
    <div className="topbar"><span className="brand-lockup"><span className="brand-mark">B</span><span>BITE<span className="brand-dot">.</span></span></span><span className="menu-count">{menuProducts.length} ПОЗИЦИЙ</span></div>
    <ScreenHeading eyebrow="ВСЁ СВЕЖЕЕ И ВКУСНОЕ" title="Меню" >Собери свой идеальный заказ</ScreenHeading>
    <label className="search-field"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти любимое…"/>{query ? <button aria-label="Очистить поиск" onClick={() => setQuery('')}><X size={17}/></button> : <SlidersHorizontal size={17} className="search-filter"/>}</label>
    <div className="filter-row"><button className={`filter-chip ${category === 'Все' ? 'selected' : ''}`} onClick={() => setCategory('Все')}>Всё меню <span>{menuProducts.length}</span></button>{CATEGORIES.map((name) => <button key={name} className={`filter-chip ${category === name ? 'selected' : ''}`} onClick={() => setCategory(name)}>{name}</button>)}</div>
    <div className="menu-result-label"><span>{category === 'Все' ? 'ХОРОШИЙ ВЫБОР' : category.toUpperCase()}</span><span>{filtered.length} блюд</span></div>
    {filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard product={product} key={product.id}/>)}</div> : <div className="empty-search"><span>⌕</span><h2>Ничего не нашли</h2><p>Попробуй другое название или категорию.</p></div>}
  </main>
}
