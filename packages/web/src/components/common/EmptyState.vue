<script setup lang="ts">
withDefaults(defineProps<{ message?: string; image?: string }>(), {
  message: '暂无内容，去看看别的吧~',
})
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__image">{{ image || '📭' }}</div>
    <p class="empty-state__text">{{ message }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}
.empty-state__image { font-size: 48px; margin-bottom: 12px; }
.empty-state__text { font-size: 14px; color: #999; }
</style>
