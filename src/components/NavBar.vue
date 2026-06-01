<script setup lang="ts">
import { useUserStore } from '../stores/user'
import { useSettingsStore } from '../stores/settings'

const user = useUserStore()
const settings = useSettingsStore()
</script>

<template>
  <header class="navbar">
    <div class="navbar-left">
      <button class="role-toggle" @click="user.toggleRole()" :title="'当前：' + settings.settings.nickname[user.currentRole]">
        <span class="role-avatar" :class="user.currentRole">
          {{ user.currentRole === 'him' ? '👦' : '👧' }}
        </span>
        <span class="role-name">{{ settings.settings.nickname[user.currentRole] }}</span>
        <span class="switch-hint">切换</span>
      </button>
    </div>
    <div class="navbar-center">
      <h1 class="menu-title">{{ settings.settings.menuName }}</h1>
    </div>
    <div class="navbar-right">
      <span class="tagline">❤️ 属于我们的味道</span>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: var(--color-bg-card);
  position: sticky;
  top: 0;
  z-index: 50;
  transition: background-color 0.3s ease;
}
.navbar-left {
  flex-shrink: 0;
}
.role-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 2px solid transparent;
  border-radius: 20px;
  padding: 4px 10px 4px 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}
.role-toggle:hover {
  background: rgba(0,0,0,0.03);
}
.role-toggle:active {
  transform: scale(0.95);
}
.role-avatar {
  font-size: 24px;
  line-height: 1;
  transition: transform 0.3s;
}
.role-avatar.her {
  order: 1;
}
.role-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
}
.switch-hint {
  font-size: 10px;
  color: var(--color-text-muted);
  background: var(--color-bg-page);
  padding: 1px 6px;
  border-radius: 6px;
}
.navbar-center {
  text-align: center;
}
.menu-title {
  font-family: var(--font-family-title);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 2px;
}
.navbar-right {
  flex-shrink: 0;
}
.tagline {
  font-size: 11px;
  color: var(--color-primary);
  white-space: nowrap;
}
</style>
