import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle, Minus, Plus } from 'lucide-react'

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}

export function QuantityControl({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return <div className="quantity-control"><button aria-label="Уменьшить количество" onClick={() => onChange(value - 1)}><Minus size={15}/></button><span>{value}</span><button aria-label="Увеличить количество" onClick={() => onChange(value + 1)}><Plus size={15}/></button></div>
}

export function Loading() { return <div className="loading"><LoaderCircle className="spin" size={25}/><span>Собираем заказ…</span></div> }

export function ScreenHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <div className="screen-heading">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{children && <p className="muted">{children}</p>}</div>
}
