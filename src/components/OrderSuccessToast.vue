<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import { watch } from 'vue'

const cart = useCartStore()

watch(() => cart.orderSuccess, (val) => {
  if (val) {
    setTimeout(() => cart.dismissSuccess(), 3000)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="cart.orderSuccess" class="toast-overlay">
        <div class="toast-card">
          <div class="toast-icon">✅</div>
          <h3>下单成功！</h3>
          <p class="toast-id">订单号: {{ cart.lastOrderId }}</p>
          <p class="toast-hint">等待对方确认中...</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.toast-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 300;
  background: rgba(0,0,0,0.3);
  backdrop-filter: blur(4px);
}
.toast-card {
  background: var(--color-bg-card);
  border-radius: 20px;
  padding: 32px 40px;
  text-align: center;
  box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  animation: bounceIn 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
.toast-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.toast-card h3 {
  margin: 0 0 8px;
  font-size: 20px;
}
.toast-id {
  font-size: 12px;
  color: var(--color-text-muted);
  margin: 0;
}
.toast-hint {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--color-primary);
  font-weight: 500;
}

.toast-enter-active { transition: opacity 0.2s; }
.toast-leave-active { transition: opacity 0.3s; }
.toast-enter-from, .toast-leave-to { opacity: 0; }
</style>
