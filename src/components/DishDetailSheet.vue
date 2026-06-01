<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCartStore } from '../stores/cart'
import type { Dish } from '../mock/menuData'

const props = defineProps<{
  dish: Dish | null
  visible: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const cart = useCartStore()
const qty = ref(1)
const note = ref('')

watch(() => props.visible, (v) => {
  if (v) {
    qty.value = 1
    note.value = ''
  }
})

function addToCart() {
  if (!props.dish) return
  cart.addItem(
    { id: props.dish.id, name: props.dish.name, emoji: props.dish.emoji, price: props.dish.price },
    qty.value,
    note.value || undefined
  )
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="visible && dish" class="sheet-overlay" @click.self="emit('close')">
        <div class="sheet-panel" @click.stop>
          <div class="sheet-handle" />
          <div class="sheet-header">
            <span class="detail-emoji">{{ dish.emoji }}</span>
            <h2 class="detail-name">{{ dish.name }}</h2>
            <span class="detail-price">¥{{ dish.price }}</span>
          </div>
          <p class="detail-desc">{{ dish.description }}</p>
          <div class="detail-tags" v-if="dish.tags?.length">
            <span v-for="tag in dish.tags" :key="tag" class="detail-tag">{{ tag }}</span>
          </div>

          <div class="divider" />

          <div class="qty-section">
            <span class="section-label">数量</span>
            <div class="qty-control">
              <button class="qty-btn" @click="qty > 1 && qty--" :disabled="qty <= 1">−</button>
              <span class="qty-value">{{ qty }}</span>
              <button class="qty-btn" @click="qty++">+</button>
            </div>
          </div>

          <div class="note-section">
            <span class="section-label">备注</span>
            <input
              v-model="note"
              class="note-input"
              placeholder="口味要求、忌口等..."
              maxlength="50"
            />
          </div>

          <button class="add-btn" @click="addToCart">
            🛒 加入购物车 · ¥{{ (dish.price * qty).toFixed(0) }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sheet-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: flex-end;
  z-index: 200;
  backdrop-filter: blur(4px);
}
.sheet-panel {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  background: var(--color-bg-card);
  border-radius: 20px 20px 0 0;
  padding: 12px 24px 32px;
  max-height: 85vh;
  overflow-y: auto;
  transition: background-color 0.3s ease;
}
.sheet-handle {
  width: 40px;
  height: 4px;
  background: var(--color-text-muted);
  border-radius: 2px;
  margin: 0 auto 16px;
  opacity: 0.4;
}
.sheet-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.detail-emoji {
  font-size: 48px;
}
.detail-name {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  flex: 1;
}
.detail-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary);
}
.detail-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 10px;
}
.detail-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.detail-tag {
  font-size: 11px;
  color: var(--color-primary);
  background: var(--color-primary-light);
  padding: 3px 10px;
  border-radius: 8px;
  opacity: 0.8;
}
.divider {
  height: 1px;
  background: rgba(0,0,0,0.06);
  margin: 16px 0;
}
.section-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
}
.qty-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.qty-control {
  display: flex;
  align-items: center;
  gap: 12px;
}
.qty-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--color-primary);
  background: none;
  color: var(--color-primary);
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  -webkit-tap-highlight-color: transparent;
}
.qty-btn:active {
  background: var(--color-primary);
  color: white;
}
.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
.qty-value {
  font-size: 20px;
  font-weight:700;
  min-width: 24px;
  text-align: center;
}
.note-section {
  margin-bottom: 20px;
}
.note-input {
  width: 100%;
  margin-top: 8px;
  padding: 10px 14px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  font-size: 14px;
  background: var(--color-bg-page);
  color: var(--color-text-primary);
  outline: none;
  font-family: var(--font-family);
  transition: border-color 0.2s;
}
.note-input:focus {
  border-color: var(--color-primary);
}
.add-btn {
  width: 100%;
  padding: 14px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-family);
}
.add-btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}

/* Transition */
.sheet-enter-active { transition: all 0.3s ease-out; }
.sheet-leave-active { transition: all 0.25s ease-in; }
.sheet-enter-from { opacity: 0; }
.sheet-leave-to { opacity: 0; }
.sheet-enter-from .sheet-panel { transform: translateY(100%); }
.sheet-leave-to .sheet-panel { transform: translateY(100%); }
.sheet-enter-active .sheet-panel { transition: transform 0.3s ease-out; }
.sheet-leave-active .sheet-panel { transition: transform 0.25s ease-in; }
</style>
