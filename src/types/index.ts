export type Category = 'Бургеры' | 'Комбо' | 'Закуски' | 'Напитки'

export interface Product {
  id: string
  name: string
  category: Category
  price: number
  description: string
  calories: number
  art: 'burger' | 'combo' | 'fries' | 'wings' | 'drink' | 'dessert'
  tag?: string
}

export interface CartItem {
  key: string
  productId: string
  name: string
  quantity: number
  unitPrice: number
  options: string[]
  size: string
}

export interface LocalOrder {
  id: string
  items: CartItem[]
  total: number
  pickupTime: string
  customerName: string
  createdAt: string
  status: 'Готовится'
}
