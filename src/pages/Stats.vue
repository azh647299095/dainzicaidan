<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useOrdersStore } from '../stores/orders'

const orders = useOrdersStore()
const chartReady = ref(false)

// 用纯 CSS 柱状图代替 Chart.js（更轻量，无额外依赖）
const maxCount = computed(() =>
  Math.max(...orders.weeklyStats.map(d => d.count), 1)
)

onMounted(() => {
  orders.refresh()
  setTimeout(() => { chartReady.value = true }, 200)
})

const ranking = computed(() => orders.dishRanking)
const totalOrders = computed(() => orders.totalOrders)
const totalSpent = computed(() => orders.totalSpent)
</script>

<template>
  <div class="stats-page">
    <div class="page-header">
      <h2>📊 我们的统计</h2>
      <span v-if="totalOrders > 0" class="header-sub">
        从第一顿饭开始
      </span>
    </div>

    <!-- 概览卡片 -->
    <div class="overview">
      <div class="overview-card">
        <span class="ov-icon">🍽️</span>
        <span class="ov-value">{{ totalOrders }}</span>
        <span class="ov-label">共点次数</span>
      </div>
      <div class="overview-card">
        <span class="ov-icon">💰</span>
        <span class="ov-value">¥{{ totalSpent.toFixed(0) }}</span>
        <span class="ov-label">总花费</span>
      </div>
      <div class="overview-card">
        <span class="ov-icon">📅</span>
        <span class="ov-value">{{ totalOrders > 0 ? Math.round(totalSpent / totalOrders) : 0 }}</span>
        <span class="ov-label">平均每单</span>
      </div>
    </div>

    <!-- 近一周点单 -> 纯 CSS 柱状图 -->
    <div class="chart-section">
      <h3 class="section-title">📈 近 7 天点单</h3>
      <div class="bar-chart">
        <div v-for="(day, idx) in orders.weeklyStats" :key="idx" class="bar-item">
          <div class="bar-wrapper">
            <div
              class="bar"
              :class="{ animate: chartReady }"
              :style="{
                height: chartReady ? (day.count / maxCount * 120) + 'px' : '0px',
                transitionDelay: idx * 80 + 'ms',
              }"
            />
          </div>
          <div class="bar-value">{{ day.count }}</div>
          <div class="bar-label">{{ day.date }}</div>
        </div>
      </div>
    </div>

    <!-- 菜品排行 -->
    <div class="ranking-section">
      <h3 class="section-title">🏆 最受欢迎 Top 5</h3>
      <div v-if="ranking.length === 0" class="empty-data">
        <p>还没有订单数据～</p>
      </div>
      <div v-else class="ranking-list">
        <div v-for="([id, item], idx) in ranking" :key="id" class="rank-item">
          <span class="rank-num" :class="{ gold: idx === 0, silver: idx === 1, bronze: idx === 2 }">
            {{ idx + 1 }}
          </span>
          <span class="rank-emoji">{{ item.emoji }}</span>
          <span class="rank-name">{{ item.name }}</span>
          <span class="rank-bar-wrapper">
            <span
              class="rank-bar"
              :style="{ width: chartReady ? ((item.qty / ranking[0][1].qty) * 100) + '%' : '0%' }"
            />
          </span>
          <span class="rank-qty">{{ item.qty }} 次</span>
        </div>
      </div>
    </div>

    <!-- 底部留白 -->
    <div class="bottom-spacer" />
  </div>
</template>

<style scoped>
.stats-page {
  padding: 0 0 20px;
}
.page-header {
  padding: 16px 20px 8px;
}
.page-header h2 { margin: 0; font-size: 20px; }
.header-sub { font-size: 12px; color: var(--color-text-muted); }

.overview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  padding: 12px 16px;
}
.overview-card {
  background: var(--color-bg-card);
  border-radius: var(--radius-md);
  padding: 16px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  box-shadow: var(--shadow-card);
}
.ov-icon { font-size: 24px; }
.ov-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary);
}
.ov-label { font-size: 11px; color: var(--color-text-muted); }

.section-title {
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 12px;
  padding: 0 16px;
}
.chart-section {
  padding: 16px 0;
}
.bar-chart {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  padding: 0 20px;
  height: 160px;
}
.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}
.bar-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: 120px;
}
.bar {
  width: 60%;
  max-width: 36px;
  background: linear-gradient(to top, var(--color-primary), var(--color-primary-light));
  border-radius: 6px 6px 2px 2px;
  transition: height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  min-height: 4px;
}
.bar-value {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-primary);
}
.bar-label {
  font-size: 11px;
  color: var(--color-text-muted);
}

.ranking-section {
  padding: 16px 0;
}
.ranking-list {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.rank-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--color-bg-card);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
}
.rank-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: var(--color-bg-page);
  color: var(--color-text-muted);
}
.rank-num.gold { background: #FFD700; color: white; }
.rank-num.silver { background: #C0C0C0; color: white; }
.rank-num.bronze { background: #CD7F32; color: white; }
.rank-emoji { font-size: 22px; }
.rank-name {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
}
.rank-bar-wrapper {
  width: 60px;
  height: 6px;
  background: var(--color-bg-page);
  border-radius: 3px;
  overflow: hidden;
}
.rank-bar {
  height: 100%;
  background: var(--color-primary);
  border-radius: 3px;
  transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.rank-qty {
  font-size: 12px;
  color: var(--color-text-muted);
  min-width: 36px;
  text-align: right;
}
.empty-data {
  padding: 20px;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 14px;
}
.bottom-spacer {
  height: 80px;
}
</style>
