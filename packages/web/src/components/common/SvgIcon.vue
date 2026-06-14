<script setup lang="ts">
defineProps<{ name: string; size?: string }>()
</script>

<template>
  <svg class="svg-icon" :style="{ width: size || '0.32rem', height: size || '0.32rem' }">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
.svg-icon { fill: currentColor; display: inline-block; vertical-align: middle; }
</style>
