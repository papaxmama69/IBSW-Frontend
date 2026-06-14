<script setup lang="ts">
defineProps<{ name: string; size?: string }>()
</script>

<template>
  <svg class="svg-icon" :style="{ width: size || '1em', height: size || '1em' }">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
.svg-icon { fill: currentColor; vertical-align: middle; }
</style>
