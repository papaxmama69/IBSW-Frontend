import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const loading = ref(false)
  const pageTitle = ref('IBSW 灵感购物')

  function setLoading(val: boolean) {
    loading.value = val
  }

  function setPageTitle(title: string) {
    pageTitle.value = title
    document.title = `${title} - IBSW`
  }

  return { loading, pageTitle, setLoading, setPageTitle }
})
