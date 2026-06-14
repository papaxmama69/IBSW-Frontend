<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
}>(), {
  title: '提示',
  confirmText: '确定',
  cancelText: '取消',
})

const emit = defineEmits<{ confirm: [] }>()

const visible = ref(false)
const loading = ref(false)

function open() { visible.value = true }
function close() { visible.value = false }

async function handleConfirm() {
  loading.value = true
  try {
    emit('confirm')
  } finally {
    loading.value = false
    visible.value = false
  }
}

defineExpose({ open, close })
</script>

<template>
  <el-dialog v-model="visible" :title="title" width="420px" :close-on-click-modal="false">
    <p>{{ message }}</p>
    <template #footer>
      <el-button @click="close">{{ cancelText }}</el-button>
      <el-button type="primary" :loading="loading" @click="handleConfirm">
        {{ confirmText }}
      </el-button>
    </template>
  </el-dialog>
</template>
