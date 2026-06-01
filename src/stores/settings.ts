import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { storage } from '../utils/storage'
import { DEFAULT_SETTINGS } from '../mock'
import type { UserSettings } from '../mock'

export const useSettingsStore = defineStore('settings', () => {
  const saved = storage.get<UserSettings>('settings')
  const settings = ref<UserSettings>(saved || { ...DEFAULT_SETTINGS })

  /** 将 CSS 变量应用到 :root */
  function applyTheme() {
    const s = settings.value
    const root = document.documentElement
    root.style.setProperty('--color-primary', s.primaryColor)
    root.style.setProperty('--color-primary-light', s.primaryColor + 'CC')
    root.style.setProperty('--color-primary-dark', s.primaryColor + '99')
    root.style.setProperty('--font-family', s.fontFamily)
    if (s.bgImage) {
      root.style.setProperty('--bg-image', `url(${s.bgImage})`)
    } else {
      root.style.removeProperty('--bg-image')
    }
    // 暗色模式
    document.documentElement.classList.toggle('dark', s.darkMode)
  }

  function updateSetting<K extends keyof UserSettings>(key: K, value: UserSettings[K]) {
    settings.value[key] = value
    persist()
    applyTheme()
  }

  function persist() {
    storage.set('settings', settings.value)
  }

  // 初始化时应用主题
  applyTheme()

  // 自动持久化
  watch(settings, persist, { deep: true })

  /** 导出所有数据 */
  function exportData(): string {
    const data = storage.exportAll()
    return JSON.stringify(data, null, 2)
  }

  /** 导入数据 */
  function importData(json: string): boolean {
    try {
      const data = JSON.parse(json)
      storage.importAll(data)
      // 重新加载
      const saved = storage.get<UserSettings>('settings')
      if (saved) {
        settings.value = { ...saved }
        applyTheme()
      }
      return true
    } catch {
      return false
    }
  }

  function resetSettings() {
    settings.value = { ...DEFAULT_SETTINGS }
    applyTheme()
  }

  return {
    settings,
    updateSetting,
    applyTheme,
    exportData,
    importData,
    resetSettings,
  }
})
