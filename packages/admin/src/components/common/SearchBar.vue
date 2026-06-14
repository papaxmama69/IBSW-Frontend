<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

const emit = defineEmits<{ search: [keyword: string] }>()
const keyword = ref('')

function onSearch() {
  emit('search', keyword.value.trim())
}
</script>

<template>
  <div class="search-bar">
    <el-input
      v-model="keyword"
      placeholder="请输入搜索关键词"
      clearable
      :prefix-icon="Search"
      @keyup.enter="onSearch"
      @clear="onSearch"
    />
    <el-button type="primary" @click="onSearch">搜索</el-button>
  </div>
</template>

<style scoped>
.search-bar { display: flex; gap: 8px; margin-bottom: 16px; }
.search-bar .el-input { max-width: 320px; }
</style>
