import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTenantStore = defineStore('tenant', () => {
  const currentTenantId = ref<number | null>(null)
  const currentTenantName = ref('')

  function setCurrentTenant(id: number, name: string) {
    currentTenantId.value = id
    currentTenantName.value = name
  }

  return { currentTenantId, currentTenantName, setCurrentTenant }
})
