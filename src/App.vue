<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import BottomNav from './components/BottomNav.vue'
import { initSeedData } from './mock'
import { useSettingsStore } from './stores/settings'
import { useMessagesStore } from './stores/messages'
import { useUserStore } from './stores/user'

initSeedData()
const settings = useSettingsStore()
const messages = useMessagesStore()
const user = useUserStore()

// 初始化时应用主题
settings.applyTheme()

// 定时检查新留言提醒（每 60 秒）
let notificationInterval: ReturnType<typeof setInterval> | null = null

function checkNotifications() {
  // 仅在页面可见时检查
  if (document.visibilityState !== 'visible') return
  // 仅在 9:00-23:00 之间提醒
  const hour = new Date().getHours()
  if (hour < 9 || hour >= 23) return

  const newMsgs = messages.checkNewMessages()
  if (newMsgs.length > 0 && 'Notification' in window && Notification.permission === 'granted') {
    const otherNick = user.currentRole === 'him'
      ? settings.settings.nickname.her
      : settings.settings.nickname.him
    newMsgs.forEach(msg => {
      new Notification(`💌 ${otherNick} 的新留言`, {
        body: msg.content.slice(0, 40),
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💌</text></svg>',
        silent: true,
      })
    })
    messages.markAllRead()
  }
}

onMounted(() => {
  // 请求通知权限
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission()
  }
  notificationInterval = setInterval(checkNotifications, 60000)
})

onUnmounted(() => {
  if (notificationInterval) clearInterval(notificationInterval)
})
</script>

<template>
  <div class="app-layout">
    <NavBar />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>
    <BottomNav />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}
.main-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 56px; /* BottomNav 高度 */
}

/* 页面切换动画 */
.page-enter-active {
  transition: opacity 0.2s ease-out, transform 0.2s ease-out;
}
.page-leave-active {
  transition: opacity 0.15s ease-in, transform 0.15s ease-in;
}
.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
