<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { useOrdersStore } from '../stores/orders'
import OrderSuccessToast from '../components/OrderSuccessToast.vue'

const cart = useCartStore()
const user = useUserStore()
const orders = useOrdersStore()
const router = useRouter()
const orderNote = ref('')
const submitting = ref(false)

async function submitOrder() {
  if (cart.items.length === 0) return
  submitting.value = true
  await cart.checkout(user.currentRole, orderNote.value || undefined)
  submitting.value = false
  orders.refresh()
}
</script>

<template>
  <div class="cart-page">
    <div class="page-header">
      <button class="back-btn" @click="router.push('/')">← 返回</button>
      <h2>确认订单</h2>
      <button class="clear-btn" @click="cart.clearCart()" v-if="cart.items.length">清空</button>
    </div>

    <!-- 角色提示 -->
    <div class="role-banner">
      <span class="role-tag" :class="user.currentRole">
        {{ user.currentRole === 'him' ? '👦' : '👧' }}
        {{ user.currentRole === 'him' ? '他在点单' : '她在点单' }}
      </span>
      <button class="switch-role" @click="user.toggleRole()">
        切换为{{ user.otherRole === 'him' ? '他' : '她' }}
      </button>
    </div>

    <!-- 购物车列表 -->
    <div class="cart-items" v-if="cart.items.length > 0">
      <div v-for="item in cart.items" :key="item.dishId" class="cart-item">
        <div class="item-left">
          <span class="item-emoji">{{ item.emoji }}</span>
          <div class="item-detail">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-price">¥{{ item.price }}</span>
            <input
              v-model="item.note"
              class="item-note"
              placeholder="添加备注..."
              maxlength="30"
              @change="cart.updateNote(item.dishId, item.note || '')"
            />
          </div>
        </div>
        <div class="item-right">
          <div class="qty-control">
            <button @click="cart.updateQty(item.dishId, item.qty - 1)" class="qty-btn">−</button>
            <span class="qty-val">{{ item.qty }}</span>
            <button @click="cart.updateQty(item.dishId, item.qty + 1)" class="qty-btn">+</button>
          </div>
          <span class="item-subtotal">¥{{ (item.price * item.qty).toFixed(0) }}</span>
          <button class="remove-btn" @click="cart.removeItem(item.dishId)">✕</button>
        </div>
      </div>
    </div>

    <div v-else class="empty-cart">
      <span class="empty-icon">🛒</span>
      <p>购物车是空的</p>
      <button class="btn-primary" @click="router.push('/')">去点餐</button>
    </div>

    <!-- 整单备注 -->
    <div class="order-section" v-if="cart.items.length > 0">
      <label>订单备注</label>
      <input v-model="orderNote" class="order-note" placeholder="有什么需要一起说的吗？" maxlength="100" />
    </div>

    <!-- 底部结算 -->
    <div class="cart-footer" v-if="cart.items.length > 0">
      <div class="footer-total">
        <span class="total-label">合计</span>
        <span class="total-price">¥{{ cart.totalPrice.toFixed(0) }}</span>
      </div>
      <button
        class="submit-btn"
        :disabled="submitting"
        @click="submitOrder"
      >
        {{ submitting ? '提交中...' : '💕 确认下单' }}
      </button>
    </div>

    <OrderSuccessToast />
  </div>
</template>

<style scoped>
.cart-page {
  min-height: 100vh;
  padding-bottom: 100px;
}
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: var(--color-bg-card);
  position: sticky;
  top: 0;
  z-index: 10;
}
.page-header h2 {
  margin: 0;
  font-size: 18px;
}
.back-btn, .clear-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-family: var(--font-family);
  color: var(--color-text-secondary);
  padding: 4px 8px;
}
.role-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: var(--color-bg-page);
  border-bottom: 1px solid rgba(0,0,0,0.04);
}
.role-tag {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 12px;
  font-weight: 500;
}
.role-tag.him {
  background: var(--color-bubble-him);
  color: white;
}
.role-tag.her {
  background: var(--color-bubble-her);
  color: white;
}
.switch-role {
  font-size: 12px;
  color: var(--color-text-muted);
  background: none;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  padding: 4px 10px;
  cursor: pointer;
  font-family: var(--font-family);
}
.cart-items {
  padding: 8px 16px;
}
.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid rgba(0,0,0,0.04);
}
.item-left {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1;
}
.item-emoji { font-size: 28px; }
.item-detail {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.item-name { font-size: 14px; font-weight: 600; }
.item-price { font-size: 12px; color: var(--color-text-muted); }
.item-note {
  font-size: 12px;
  border: none;
  background: var(--color-bg-page);
  padding: 4px 8px;
  border-radius: 6px;
  width: 140px;
  color: var(--color-text-primary);
  font-family: var(--font-family);
  margin-top: 4px;
}
.item-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.qty-control {
  display: flex;
  align-items: center;
  gap: 4px;
}
.qty-btn {
  width: 26px; height: 26px;
  border-radius: 50%;
  border: 1.5px solid var(--color-primary);
  background: none;
  color: var(--color-primary);
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-family);
}
.qty-val {
  min-width: 18px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}
.item-subtotal {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary);
  min-width: 44px;
  text-align: right;
}
.remove-btn {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 14px;
  cursor: pointer;
  padding: 4px;
}
.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 12px;
}
.empty-icon { font-size: 56px; }
.empty-cart p { font-size: 15px; color: var(--color-text-muted); }
.order-section {
  padding: 16px;
}
.order-section label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
  display: block;
  margin-bottom: 8px;
}
.order-note {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  font-size: 14px;
  background: var(--color-bg-page);
  color: var(--color-text-primary);
  font-family: var(--font-family);
}
.cart-footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
  background: var(--color-bg-card);
  border-top: 1px solid rgba(0,0,0,0.06);
  z-index: 20;
}
.total-label { font-size: 13px; color: var(--color-text-secondary); }
.total-price {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-primary);
}
.submit-btn {
  padding: 12px 28px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-family);
}
.submit-btn:active { transform: scale(0.96); }
.submit-btn:disabled { opacity: 0.5; }
</style>
