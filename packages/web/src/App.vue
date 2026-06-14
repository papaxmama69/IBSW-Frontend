<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div id="app-shell">
    <RouterView />
  </div>
</template>

<style scoped>
#app-shell {
  min-height: 100vh;
  max-width: 750px;
  margin: 0 auto;
  background: #fff;
}
</style>
