/**
 * localStorage 工具封装
 * 所有键名统一前缀，支持 JSON 序列化/反序列化
 */
const PREFIX = 'couple-menu:'

export const storage = {
  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch (e) {
      console.warn('localStorage write failed:', e)
    }
  },

  remove(key: string): void {
    localStorage.removeItem(PREFIX + key)
  },

  /** 导出所有情侣菜单相关的数据 */
  exportAll(): Record<string, unknown> {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX))
    const data: Record<string, unknown> = {}
    keys.forEach(k => {
      try {
        data[k.replace(PREFIX, '')] = JSON.parse(localStorage.getItem(k)!)
      } catch {
        data[k.replace(PREFIX, '')] = localStorage.getItem(k)
      }
    })
    return data
  },

  /** 导入数据 */
  importAll(data: Record<string, unknown>): void {
    Object.entries(data).forEach(([key, value]) => {
      this.set(key, value)
    })
  },
}
