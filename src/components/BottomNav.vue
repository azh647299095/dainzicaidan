<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useMessagesStore } from '../stores/messages'

const router = useRouter()
const route = useRoute()
const cart = useCartStore()
const messages = useMessagesStore()

const tabs = [
  { path: '/', label: '点单', icon: '🍽️' },
  { path: '/cart', label: '购物车', icon: '🛒', badge: () => cart.totalCount },
  { path: '/messages', label: '留言', icon: '💌', badge: () => messages.unreadCount },
  { path: '/stats', label: '统计', icon: '📊' },
  { path: '/settings', label: '设置', icon: '⚙️' },
]
</script>

<template>
  <nav class="bottom-nav">
    <button
      v-for="tab in tabs"
      :key="tab.path"
      class="nav-item"
      :class="{ active: route.path === tab.path }"
      @click="router.push(tab.path)"
    >
      <span class="nav-icon">
        {{ tab.icon }}
        <span v-if="tab.badge && tab.badge() > 0" class="badge">
          {{ tab.badge() > 99 ? '99+' : tab.badge() }}
        </span>
      </span>
      <span class="nav-label">{{ tab.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  display: flex;
  background: var(--color-bg-card);
  border-top: 1px solid rgba(0,0,0,0.05);
  padding: 6px 0 env(safe-area-inset-bottom, 6px) 0;
  z-index: 100;
  box-shadow: 0 -2px 12px rgba(0,0,0,0.06);
  transition: background-color 0.3s ease;
}
.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 0;
  background: none;
  border: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  position: relative;
  transition: transform 0.2s;
}
.nav-item:active {
  transform: scale(0.92);
}
.nav-icon {
  font-size: 22px;
  position: relative;
  line-height: 1;
}
.nav-label {
  font-size: 11px;
  color: var(--color-text-secondary);
  transition: color 0.2s;
}
.nav-item.active .nav-label {
  color: var(--color-primary);
  font-weight: 600;
}
.badge {
  position: absolute;
  top: -6px;
  right: -12px;
  background: var(--color-primary);
  color: white;
  font-size: 10px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  animation: bounceIn 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
</style>
