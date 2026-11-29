import type { Category, Product } from '../types'

export const CATEGORIES: Category[] = ['Бургеры', 'Комбо', 'Закуски', 'Напитки']

export const CLUB_REWARD_PRODUCT: Product = {
  id: 'club-combo', name: 'Комбо за штампы', category: 'Комбо', price: 0,
  description: 'Твой подарок за 6 штампов BITE CLUB. Забирай!', calories: 990, art: 'combo', tag: 'Подарок',
}

export const PRODUCTS: Product[] = [
  { id: 'double-cheese', name: 'Дабл чизбургер', category: 'Бургеры', price: 389, description: 'Две сочные котлеты, чеддер, маринованный огурец и фирменный соус.', calories: 640, art: 'burger', tag: 'Хит' },
  { id: 'smash-classic', name: 'Смэш классик', category: 'Бургеры', price: 329, description: 'Хрустящие края, расплавленный сыр, лук и соус BITE.', calories: 520, art: 'burger' },
  { id: 'bbq-bacon', name: 'Бекон BBQ', category: 'Бургеры', price: 419, description: 'Копчёный бекон, чеддер и густой соус барбекю.', calories: 710, art: 'burger', tag: 'Новинка' },
  { id: 'chicken-crunch', name: 'Чикен краш', category: 'Бургеры', price: 359, description: 'Хрустящая курица, салат айсберг и сливочный соус.', calories: 590, art: 'burger' },
  { id: 'green-bite', name: 'Грин байт', category: 'Бургеры', price: 349, description: 'Растительная котлета, свежий салат и томатная сальса.', calories: 470, art: 'burger' },
  { id: 'week-combo', name: 'Комбо недели', category: 'Комбо', price: 499, description: 'Дабл чизбургер, картофель фри и напиток на выбор.', calories: 990, art: 'combo', tag: '−20%' },
  { id: 'smash-combo', name: 'Смэш-комбо', category: 'Комбо', price: 549, description: 'Смэш классик, фри и холодный лимонад.', calories: 870, art: 'combo' },
  { id: 'chicken-combo', name: 'Чикен-комбо', category: 'Комбо', price: 569, description: 'Чикен краш, фри и напиток 0,4 л.', calories: 940, art: 'combo' },
  { id: 'lunch-for-two', name: 'На двоих', category: 'Комбо', price: 899, description: 'Два классических бургера, большая фри и два напитка.', calories: 1840, art: 'combo', tag: 'Выгодно' },
  { id: 'fries', name: 'Картофель фри', category: 'Закуски', price: 149, description: 'Золотистые хрустящие ломтики с морской солью.', calories: 320, art: 'fries' },
  { id: 'cheese-fries', name: 'Сырная фри', category: 'Закуски', price: 219, description: 'Картофель фри под тёплым соусом из чеддера.', calories: 410, art: 'fries' },
  { id: 'wings', name: 'Крылышки BBQ', category: 'Закуски', price: 289, description: 'Пять сочных крылышек в дымной глазури BBQ.', calories: 460, art: 'wings' },
  { id: 'nuggets', name: 'Наггетсы', category: 'Закуски', price: 199, description: 'Шесть нежных куриных кусочков в хрустящей панировке.', calories: 360, art: 'wings' },
  { id: 'cola', name: 'Кола', category: 'Напитки', price: 129, description: 'Освежающая классика со льдом.', calories: 168, art: 'drink' },
  { id: 'lemonade', name: 'Лимонад цитрус', category: 'Напитки', price: 169, description: 'Домашний лимонад с лимоном и апельсином.', calories: 120, art: 'drink', tag: 'Освежает' },
  { id: 'iced-tea', name: 'Холодный чай', category: 'Напитки', price: 149, description: 'Чёрный чай, персик и немного лимона.', calories: 96, art: 'drink' },
  { id: 'milkshake', name: 'Молочный коктейль', category: 'Напитки', price: 229, description: 'Густой ванильный коктейль из настоящего молока.', calories: 310, art: 'drink' },
]

export const findProduct = (id: string | undefined) => id === CLUB_REWARD_PRODUCT.id ? CLUB_REWARD_PRODUCT : PRODUCTS.find((product) => product.id === id)
