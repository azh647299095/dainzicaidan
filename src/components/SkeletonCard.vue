<script setup lang="ts">
defineProps<{ count?: number }>()
</script>

<template>
  <div class="skeleton-grid">
    <div v-for="i in (count || 6)" :key="i" class="skeleton-card">
      <div class="skeleton skeleton-emoji" />
      <div class="skeleton skeleton-name" />
      <div class="skeleton skeleton-price" />
    </div>
  </div>
</template>

<style scoped>
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px;
}
.skeleton-card {
  background: var(--color-bg-card);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.skeleton {
  background: linear-gradient(90deg, #e8e8e8 25%, #f0f0f0 50%, #e8e8e8 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}
.skeleton-emoji {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}
.skeleton-name {
  width: 70%;
  height: 14px;
}
.skeleton-price {
  width: 40%;
  height: 12px;
}
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

html.dark .skeleton {
  background: linear-gradient(90deg, #2a2a45 25%, #353555 50%, #2a2a45 75%);
  background-size: 200% 100%;
}
</style>
