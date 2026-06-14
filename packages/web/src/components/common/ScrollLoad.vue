<script setup lang="ts">
defineProps<{ loading: boolean; finished: boolean }>()
</script>

<template>
  <div class="scroll-load">
    <p v-if="loading" class="scroll-load__text">加载中...</p>
    <p v-else-if="finished" class="scroll-load__text">— 没有更多了 —</p>
  </div>
</template>

<style scoped>
.scroll-load { padding: 16px; text-align: center; }
.scroll-load__text { font-size: 13px; color: #ccc; }
</style>
