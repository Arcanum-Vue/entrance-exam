import { defineStore } from 'pinia'
import { ref } from 'vue'

// ============================================
// PROBLEM: GOD STORE
// ============================================
// This store contains everything:
// - User session state
// - UI state (isLoggedIn)
// - Business logic
// All mixed together

export const useUserStore = defineStore('user', () => {
  // ❌ PROBLEM: Mixing UI state with business state
  const isLoggedIn = ref(false)
  const currentUser = ref<any>(null)  // ❌ PROBLEM: Using 'any'
  const sessionToken = ref<string | null>(null)
  
  // ❌ PROBLEM: UI state in store
  const showLoginModal = ref(false)
  
  // ❌ PROBLEM: Business logic in store
  const setUser = (user: any) => {  // ❌ PROBLEM: No type safety
    currentUser.value = user
    isLoggedIn.value = true
  }
  
  const updateBalance = (balance: number) => {
    if (currentUser.value) {
      currentUser.value.balance = balance  // ❌ PROBLEM: Direct mutation
    }
  }
  
  const logout = () => {
    currentUser.value = null
    isLoggedIn.value = false
    sessionToken.value = null
  }
  
  return {
    isLoggedIn,
    currentUser,
    sessionToken,
    showLoginModal,
    setUser,
    updateBalance,
    logout
  }
})
