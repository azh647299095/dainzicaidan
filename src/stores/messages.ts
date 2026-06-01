import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storage } from '../utils/storage'
import { uid } from '../utils/fakeDelay'
import { useUserStore } from './user'
import type { Message } from '../mock'

export const useMessagesStore = defineStore('messages', () => {
  const messages = ref<Message[]>(storage.get<Message[]>('messages') || [])

  function persist() {
    storage.set('messages', messages.value)
  }

  const unreadCount = computed(() =>
    messages.value.filter(m => !m.read).length
  )

  /** 获取当前角色视角的留言列表（自己发的在右，对方在左） */
  const displayMessages = computed(() => {
    const user = useUserStore()
    return messages.value.map(m => ({
      ...m,
      isMine: m.role === user.currentRole,
    }))
  })

  function send(content: string) {
    const user = useUserStore()
    const msg: Message = {
      id: uid('msg'),
      role: user.currentRole,
      content,
      time: new Date().toLocaleString('zh-CN', { hour12: false }),
      read: false,
    }
    messages.value.push(msg)
    persist()
  }

  function markAllRead() {
    messages.value.forEach(m => { m.read = true })
    persist()
  }

  /** 检查对方是否有新留言（用于通知提醒） */
  function checkNewMessages(): Message[] {
    const user = useUserStore()
    const otherRole = user.currentRole === 'him' ? 'her' : 'him'
    return messages.value.filter(m => m.role === otherRole && !m.read)
  }

  return {
    messages, unreadCount, displayMessages,
    send, markAllRead, checkNewMessages,
  }
})
