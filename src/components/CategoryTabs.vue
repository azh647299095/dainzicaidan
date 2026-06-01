<script setup lang="ts">
import { ref } from 'vue'
import { useMenuStore } from '../stores/menu'

const menu = useMenuStore()
const scrollRef = ref<HTMLElement | null>(null)

function select(catId: string) {
  menu.setCategory(catId)
}

function onTouchStart(e: TouchEvent) {
  let startX = e.touches[0].clientX
  const el = scrollRef.value!
  const onMove = (ev: TouchEvent) => {
    const diff = startX - ev.touches[0].clientX
    el.scrollLeft += diff * 0.5
    startX = ev.touches[0].clientX
  }
  const onEnd = () => {
    document.removeEventListener('touchmove', onMove)
    document.removeEventListener('touchend', onEnd)
  }
  document.addEventListener('touchmove', onMove, { passive: true })
  document.addEventListener('touchend', onEnd)
}
</script>

<template>
  <div
    ref="scrollRef"
    class="category-tabs"
    @touchstart.prevent="onTouchStart"
  >
    <button
      v-for="cat in menu.categories"
      :key="cat.id"
      class="tab-btn"
      :class="{ active: menu.currentCategory === cat.id }"
      @click="select(cat.id)"
    >
      <span class="tab-icon">{{ cat.icon }}</span>
      <span class="tab-label">{{ cat.name }}</span>
    </button>
  </div>
</template>

<style scoped>
.category-tabs {
  display: flex;
  gap: 8px;
  padding: 8px 16px 12px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
}
.category-tabs::-webkit-scrollbar {
  display: none;
}
.tab-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background: var(--color-bg-card);
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  font-family: var(--font-family);
  -webkit-tap-highlight-color: transparent;
}
.tab-btn:active {
  transform: scale(0.95);
}
.tab-btn.active {
  background: var(--color-primary);
  color: white;
  box-shadow: 0 2px 10px var(--color-primary-light);
}
.tab-icon {
  font-size: 16px;
}
.tab-label {
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}
</style>
