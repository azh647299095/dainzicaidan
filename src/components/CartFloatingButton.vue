<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <Transition name="float">
    <button
      v-if="cart.totalCount > 0"
      class="cart-float"
      @click="cart.showDrawer = true"
    >
      <div class="cart-icon">🛒</div>
      <div class="cart-summary">
        <span class="cart-count">{{ cart.totalCount }} 项</span>
        <span class="cart-total">¥{{ cart.totalPrice.toFixed(0) }}</span>
      </div>
      <div class="cart-badge">{{ cart.totalCount }}</div>
    </button>
  </Transition>
</template>

<style scoped>
.cart-float {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  max-width: 480px;
  width: calc(100% - 48px);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  background: var(--color-text-primary);
  color: var(--color-bg-page);
  border: none;
  border-radius: 18px;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25);
  z-index: 50;
  transition: all 0.2s ease;
  font-family: var(--font-family);
  -webkit-tap-highlight-color: transparent;
}
.cart-float:active {
  transform: translateX(-50%) scale(0.97);
}
.cart-icon {
  font-size: 22px;
}
.cart-summary {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}
.cart-count {
  font-size: 12px;
  opacity: 0.7;
}
.cart-total {
  font-size: 16px;
  font-weight: 700;
}
.cart-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: bounceIn 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

.float-enter-active { transition: all 0.3s ease-out; }
.float-leave-active { transition: all 0.2s ease-in; }
.float-enter-from { opacity: 0; transform: translateX(-50%) translateY(20px); }
.float-leave-to { opacity: 0; transform: translateX(-50%) translateY(20px); }
</style>
