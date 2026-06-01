import { storage } from '../utils/storage'
import { categories, dishes } from './menuData'

export type { Dish, Category } from './menuData'
export { categories, dishes }

export interface Order {
  id: string
  items: CartItem[]
  total: number
  createdAt: string
  creator: 'him' | 'her'
  note?: string
}

export interface CartItem {
  dishId: string
  name: string
  emoji: string
  price: number
  qty: number
  note?: string
}

export interface Message {
  id: string
  role: 'him' | 'her'
  content: string
  time: string
  read: boolean
}

export interface UserSettings {
  menuName: string
  primaryColor: string
  bgImage: string
  fontFamily: string
  nickname: { him: string; her: string }
  darkMode: boolean
}

export const DEFAULT_SETTINGS: UserSettings = {
  menuName: '我们的菜单',
  primaryColor: '#FF6B9D',
  bgImage: '',
  fontFamily: "'Noto Sans SC', system-ui, sans-serif",
  nickname: { him: '他', her: '她' },
  darkMode: false,
}

const SEED_MESSAGES: Message[] = [
  { id: 'msg-seed-1', role: 'him', content: '宝贝今晚想吃什么呀？😊', time: '2026-05-30 18:00', read: true },
  { id: 'msg-seed-2', role: 'her', content: '我想吃那个咖喱猪排饭！上次吃的超好吃 🍛', time: '2026-05-30 18:05', read: true },
  { id: 'msg-seed-3', role: 'him', content: '好呀，那再点一个抹茶提拉米苏？', time: '2026-05-30 18:06', read: true },
  { id: 'msg-seed-4', role: 'her', content: '好！再加一杯桂花拿铁 ☕', time: '2026-05-30 18:08', read: true },
]

const SEED_ORDERS: Order[] = [
  {
    id: 'ord-seed-1', creator: 'him', createdAt: '2026-05-28 12:30',
    items: [
      { dishId: 'd005', name: '日式豚骨拉面', emoji: '🍜', price: 35, qty: 1, note: '多葱' },
      { dishId: 'd012', name: '唐扬鸡块', emoji: '🍗', price: 22, qty: 1 },
      { dishId: 'd019', name: '招牌奶茶', emoji: '🧋', price: 18, qty: 2, note: '少糖' },
    ],
    total: 93,
  },
  {
    id: 'ord-seed-2', creator: 'her', createdAt: '2026-05-29 19:00',
    items: [
      { dishId: 'd003', name: '咖喱猪排饭', emoji: '🍛', price: 36, qty: 1 },
      { dishId: 'd027', name: '抹茶提拉米苏', emoji: '🍵', price: 32, qty: 1 },
      { dishId: 'd023', name: '桂花拿铁', emoji: '🌸', price: 26, qty: 1 },
    ],
    total: 94,
  },
  {
    id: 'ord-seed-3', creator: 'him', createdAt: '2026-05-30 12:00',
    items: [
      { dishId: 'd031', name: '情侣套餐 A', emoji: '💕', price: 128, qty: 1, note: '米饭要换成面' },
      { dishId: 'd020', name: '青柠莫吉托(无酒精)', emoji: '🍋', price: 22, qty: 1 },
    ],
    total: 150,
  },
]

/** 初始化种子数据（仅首次访问时写入） */
export function initSeedData(): void {
  if (!storage.get('menu')) {
    storage.set('menu', { categories, dishes })
  }
  if (!storage.get('messages')) {
    storage.set('messages', SEED_MESSAGES)
  }
  if (!storage.get('orders')) {
    storage.set('orders', SEED_ORDERS)
  }
  if (!storage.get('settings')) {
    storage.set('settings', DEFAULT_SETTINGS)
  }
  if (!storage.get('cart')) {
    storage.set('cart', [])
  }
}
