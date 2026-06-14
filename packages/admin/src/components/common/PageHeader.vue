<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="page-header">
    <h2 class="page-header__title">{{ title }}</h2>
    <p v-if="description" class="page-header__desc">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.page-header { margin-bottom: 16px; }
.page-header__title { font-size: 18px; font-weight: 600; color: #303133; }
.page-header__desc { margin-top: 4px; font-size: 14px; color: #909399; }
</style>
