<script setup lang="ts">
import type { Dish } from '../mock/menuData'

const props = defineProps<{
  dish: Dish
  index: number
}>()

const emit = defineEmits<{
  click: [dish: Dish]
}>()
</script>

<template>
  <button
    class="menu-card"
    :style="{ animationDelay: `${index * 50}ms` }"
    @click="emit('click', dish)"
  >
    <div class="card-emoji">{{ dish.emoji }}</div>
    <h3 class="card-name">{{ dish.name }}</h3>
    <div class="card-tags" v-if="dish.tags?.length">
      <span v-for="tag in dish.tags.slice(0, 2)" :key="tag" class="tag">{{ tag }}</span>
    </div>
    <div class="card-price">
      <span class="price-symbol">¥</span>
      <span class="price-value">{{ dish.price }}</span>
    </div>
  </button>
</template>

<style scoped>
.menu-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 10px;
  background: var(--color-bg-card);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--shadow-card);
  animation: slideUp 0.35s ease-out both;
  -webkit-tap-highlight-color: transparent;
  position: relative;
  overflow: hidden;
}
.menu-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-primary);
  opacity: 0;
  transition: opacity 0.2s;
}
.menu-card:active::after {
  opacity: 0.05;
}
.menu-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
}
.card-emoji {
  font-size: 36px;
  line-height: 1;
  transition: transform 0.3s;
}
.menu-card:hover .card-emoji {
  transform: scale(1.15) rotate(-5deg);
}
.card-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  text-align: center;
}
.card-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: center;
}
.tag {
  font-size: 10px;
  color: var(--color-primary);
  background: var(--color-primary-light);
  padding: 2px 8px;
  border-radius: 8px;
  opacity: 0.8;
}
.card-price {
  display: flex;
  align-items: baseline;
  gap: 1px;
}
.price-symbol {
  font-size: 12px;
  color: var(--color-primary);
  font-weight: 600;
}
.price-value {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-primary);
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
