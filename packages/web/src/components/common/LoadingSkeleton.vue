<script setup lang="ts">
withDefaults(defineProps<{ rows?: number }>(), { rows: 3 })
</script>

<template>
  <div class="skeleton">
    <div
      v-for="i in rows"
      :key="i"
      class="skeleton__row"
      :style="{ animationDelay: `${i * 0.1}s` }"
    >
      <div class="skeleton__row-image" />
      <div class="skeleton__row-lines">
        <div class="skeleton__row-line skeleton__row-line--short" />
        <div class="skeleton__row-line" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton__row {
  display: flex;
  padding: 12px;
  animation: skeleton-pulse 1.5s ease-in-out infinite;
}
.skeleton__row-image {
  width: 100px;
  height: 100px;
  background: #f0f0f0;
  border-radius: 8px;
  flex-shrink: 0;
}
.skeleton__row-lines { flex: 1; margin-left: 12px; display: flex; flex-direction: column; gap: 8px; }
.skeleton__row-line { height: 14px; background: #f0f0f0; border-radius: 4px; }
.skeleton__row-line--short { width: 60%; }
@keyframes skeleton-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
