import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storage } from '../utils/storage'
import { mockApi, uid } from '../utils/fakeDelay'
import type { CartItem, Order } from '../mock'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(storage.get<CartItem[]>('cart') || [])
  const showDrawer = ref(false)
  const orderSuccess = ref(false)
  const lastOrderId = ref('')

  // 持久化
  function persist() {
    storage.set('cart', items.value)
  }

  const totalCount = computed(() =>
    items.value.reduce((sum, i) => sum + i.qty, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.qty, 0)
  )

  function addItem(dish: { id: string; name: string; emoji: string; price: number }, qty: number = 1, note?: string) {
    const existing = items.value.find(i => i.dishId === dish.id)
    if (existing) {
      existing.qty += qty
      if (note) existing.note = note
    } else {
      items.value.push({ dishId: dish.id, name: dish.name, emoji: dish.emoji, price: dish.price, qty, note })
    }
    persist()
  }

  function updateQty(dishId: string, qty: number) {
    const item = items.value.find(i => i.dishId === dishId)
    if (!item) return
    if (qty <= 0) {
      removeItem(dishId)
      return
    }
    item.qty = qty
    persist()
  }

  function removeItem(dishId: string) {
    items.value = items.value.filter(i => i.dishId !== dishId)
    persist()
  }

  function updateNote(dishId: string, note: string) {
    const item = items.value.find(i => i.dishId === dishId)
    if (item) {
      item.note = note
      persist()
    }
  }

  function clearCart() {
    items.value = []
    persist()
  }

  /** 提交订单（模拟） */
  async function checkout(creator: 'him' | 'her', note?: string): Promise<string> {
    const order: Order = {
      id: uid('ORD'),
      items: JSON.parse(JSON.stringify(items.value)),
      total: totalPrice.value,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
      creator,
      note,
    }
    // 模拟 API
    await mockApi(order)
    // 保存到历史订单
    const orders = storage.get<Order[]>('orders') || []
    orders.unshift(order)
    storage.set('orders', orders)
    // 清空购物车
    clearCart()
    orderSuccess.value = true
    lastOrderId.value = order.id
    return order.id
  }

  function dismissSuccess() {
    orderSuccess.value = false
    lastOrderId.value = ''
  }

  return {
    items, showDrawer, orderSuccess, lastOrderId,
    totalCount, totalPrice,
    addItem, updateQty, removeItem, updateNote, clearCart,
    checkout, dismissSuccess,
  }
})
