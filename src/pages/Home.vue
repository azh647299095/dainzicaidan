<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMenuStore } from '../stores/menu'
import { useOrdersStore } from '../stores/orders'
import CategoryTabs from '../components/CategoryTabs.vue'
import MenuCard from '../components/MenuCard.vue'
import SkeletonCard from '../components/SkeletonCard.vue'
import DishDetailSheet from '../components/DishDetailSheet.vue'
import CartFloatingButton from '../components/CartFloatingButton.vue'
import CartDrawer from '../components/CartDrawer.vue'
import type { Dish } from '../mock/menuData'

const menu = useMenuStore()
const orders = useOrdersStore()

const selectedDish = ref<Dish | null>(null)
const showSheet = ref(false)

onMounted(() => {
  menu.loadMenu()
  orders.refresh()
})

function openDish(dish: Dish) {
  selectedDish.value = dish
  showSheet.value = true
}
</script>

<template>
  <div class="home-page">
    <!-- 引导语 -->
    <div class="hero-banner">
      <div class="hero-text">
        <p class="hero-greeting">今天想吃点什么呢？💕</p>
        <p class="hero-sub" v-if="orders.totalOrders > 0">
          已一起吃过 <strong>{{ orders.totalOrders }}</strong> 次 · 花了 <strong>¥{{ orders.totalSpent.toFixed(0) }}</strong>
        </p>
      </div>
    </div>

    <!-- 分类导航 -->
    <CategoryTabs />

    <!-- 菜品网格 -->
    <div class="menu-section">
      <SkeletonCard v-if="menu.loading" />
      <TransitionGroup
        v-else
        name="stagger"
        tag="div"
        class="menu-grid"
      >
        <MenuCard
          v-for="(dish, idx) in menu.filteredDishes"
          :key="dish.id"
          :dish="dish"
          :index="idx"
          @click="openDish(dish)"
        />
      </TransitionGroup>

      <div v-if="!menu.loading && menu.filteredDishes.length === 0" class="empty">
        <span class="empty-icon">🍽️</span>
        <p>这个分类还没有菜品哦</p>
      </div>
    </div>

    <!-- 底部留白给导航栏 -->
    <div class="bottom-spacer" />

    <!-- 菜品详情面板 -->
    <DishDetailSheet
      :dish="selectedDish"
      :visible="showSheet"
      @close="showSheet = false"
    />

    <!-- 购物车浮球 -->
    <CartFloatingButton />

    <!-- 购物车抽屉 -->
    <CartDrawer />
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
}
.hero-banner {
  padding: 12px 20px 4px;
}
.hero-text {
  text-align: center;
}
.hero-greeting {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}
.hero-sub {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin: 4px 0 0;
}
.hero-sub strong {
  color: var(--color-primary);
}
.menu-section {
  padding-bottom: 20px;
}
.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  gap: 8px;
}
.empty-icon { font-size: 40px; }
.empty p { font-size: 14px; color: var(--color-text-muted); }

.bottom-spacer {
  height: 120px;
}

/* TransitionGroup */
.stagger-enter-active {
  transition: all 0.35s ease-out;
}
.stagger-leave-active {
  transition: all 0.25s ease-in;
}
.stagger-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.stagger-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}
.stagger-move {
  transition: transform 0.35s ease;
}
</style>
