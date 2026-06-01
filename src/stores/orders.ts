import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storage } from '../utils/storage'
import type { Order } from '../mock'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>(storage.get<Order[]>('orders') || [])

  function refresh() {
    orders.value = storage.get<Order[]>('orders') || []
  }

  const totalOrders = computed(() => orders.value.length)
  const totalSpent = computed(() =>
    orders.value.reduce((sum, o) => sum + o.total, 0)
  )

  /** 按菜品统计销量 */
  const dishRanking = computed(() => {
    const map = new Map<string, { name: string; emoji: string; qty: number; total: number }>()
    orders.value.forEach(order => {
      order.items.forEach(item => {
        const key = item.dishId
        const existing = map.get(key) || { name: item.name, emoji: item.emoji, qty: 0, total: 0 }
        existing.qty += item.qty
        existing.total += item.price * item.qty
        map.set(key, existing)
      })
    })
    return Array.from(map.entries())
      .sort((a, b) => b[1].qty - a[1].qty)
      .slice(0, 5)
  })

  /** 近 7 天每日点单次数 */
  const weeklyStats = computed(() => {
    const now = new Date()
    const days: { date: string; count: number }[] = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const dateStr = `${d.getMonth() + 1}/${d.getDate()}`
      const count = orders.value.filter(o => {
        const oDate = o.createdAt.split(' ')[0] // "2026/5/30" or "2026-05-30"
        // Normalize: support both / and - separators
        const normalized = oDate.replace(/-/g, '/')
        const target = `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`
        return normalized === target || o.createdAt.startsWith(dateStr)
      }).length
      days.push({ date: dateStr, count })
    }
    return days
  })

  return {
    orders, totalOrders, totalSpent, dishRanking, weeklyStats,
    refresh,
  }
})
