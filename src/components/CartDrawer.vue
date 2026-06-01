<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const router = useRouter()

function goCart() {
  cart.showDrawer = false
  router.push('/cart')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="cart.showDrawer" class="drawer-overlay" @click.self="cart.showDrawer = false">
        <div class="drawer-panel" @click.stop>
          <div class="drawer-header">
            <h3>🛒 购物车</h3>
            <button class="clear-btn" @click="cart.clearCart()">清空</button>
          </div>

          <div class="drawer-items" v-if="cart.items.length > 0">
            <div v-for="item in cart.items" :key="item.dishId" class="drawer-item">
              <span class="item-emoji">{{ item.emoji }}</span>
              <div class="item-info">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-note" v-if="item.note">📝 {{ item.note }}</span>
              </div>
              <span class="item-price">¥{{ (item.price * item.qty).toFixed(0) }}</span>
              <div class="item-qty">
                <button class="qty-btn" @click="cart.updateQty(item.dishId, item.qty - 1)">−</button>
                <span class="qty-val">{{ item.qty }}</span>
                <button class="qty-btn" @click="cart.updateQty(item.dishId, item.qty + 1)">+</button>
              </div>
            </div>
          </div>

          <div v-else class="drawer-empty">
            <span class="empty-icon">🛒</span>
            <p>购物车是空的</p>
          </div>

          <div class="drawer-footer" v-if="cart.items.length > 0">
            <div class="footer-total">
              <span>合计</span>
              <span class="total-price">¥{{ cart.totalPrice.toFixed(0) }}</span>
            </div>
            <button class="checkout-btn" @click="goCart">去结算</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.35);
  z-index: 150;
  display: flex;
  align-items: flex-end;
  backdrop-filter: blur(3px);
}
.drawer-panel {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  background: var(--color-bg-card);
  border-radius: 20px 20px 0 0;
  max-height: 60vh;
  display: flex;
  flex-direction: column;
  transition: background-color 0.3s ease;
}
.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px 12px;
}
.drawer-header h3 {
  margin: 0;
  font-size: 18px;
}
.clear-btn {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font-family);
  padding: 4px 8px;
}
.drawer-items {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px;
}
.drawer-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(0,0,0,0.04);
}
.item-emoji { font-size: 24px; }
.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.item-name { font-size: 14px; font-weight: 500; }
.item-note { font-size: 11px; color: var(--color-text-muted); }
.item-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-primary);
  min-width: 50px;
  text-align: right;
}
.qty-btn {
  width: 28px; height: 28px;
  border-radius: 50%;
  border: 1.5px solid var(--color-primary);
  background: none;
  color: var(--color-primary);
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-family);
}
.qty-val {
  min-width: 20px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}
.item-qty {
  display: flex;
  align-items: center;
  gap: 6px;
}
.drawer-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  gap: 8px;
}
.empty-icon { font-size: 40px; }
.drawer-empty p {
  font-size: 14px;
  color: var(--color-text-muted);
}
.drawer-footer {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(0,0,0,0.06);
}
.footer-total {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
.total-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary);
}
.checkout-btn {
  padding: 10px 24px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-family);
  transition: all 0.2s;
}
.checkout-btn:active {
  transform: scale(0.96);
}

.drawer-enter-active { transition: all 0.3s ease-out; }
.drawer-leave-active { transition: all 0.2s ease-in; }
.drawer-enter-from { opacity: 0; }
.drawer-leave-to { opacity: 0; }
.drawer-enter-from .drawer-panel { transform: translateY(100%); }
.drawer-leave-to .drawer-panel { transform: translateY(100%); }
</style>
