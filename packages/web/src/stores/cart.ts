import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItemVO } from '@ibsw/shared'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref<CartItemVO[]>([])

  const cartCount = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  const selectedItems = computed(() =>
    cartItems.value.filter((item) => item.selected === 1 && item.isValid),
  )

  const selectedAmount = computed(() =>
    selectedItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  function setCartItems(items: CartItemVO[]) {
    cartItems.value = items
  }

  function clearCart() {
    cartItems.value = []
  }

  return { cartItems, cartCount, selectedItems, selectedAmount, setCartItems, clearCart }
})
