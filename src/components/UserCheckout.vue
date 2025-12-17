<template>
  <div class="checkout-container">
    <!-- User Info Section -->
    <div class="user-section">
      <h2>Checkout</h2>
      
      <!-- Loading State -->
      <div v-if="loading" class="loading">
        Loading user data...
      </div>

      <!-- User Display -->
      <div v-else-if="user" class="user-info">
        <h3>{{ user.name }}</h3>
        <p>Email: {{ user.email }}</p>
        <p>Status: {{ user.isActive ? 'Active' : 'Inactive' }}</p>
        <p>Balance: ${{ user.balance || 0 }}</p>
        
        <!-- User Actions -->
        <div class="actions">
          <button @click="handlePurchase" :disabled="!canPurchase">
            Purchase Item (${{ itemPrice }})
          </button>
          <button @click="updateUserStatus">
            Toggle Status
          </button>
          <button @click="refreshUserData">
            Refresh Data
          </button>
        </div>

        <!-- Purchase History -->
        <div v-if="purchases && purchases.length > 0" class="purchases">
          <h4>Recent Purchases</h4>
          <ul>
            <li v-for="purchase in purchases" :key="purchase.id">
              {{ purchase.item }} - ${{ purchase.amount }} on {{ formatDate(purchase.date) }}
            </li>
          </ul>
        </div>

        <!-- Error Display -->
        <div v-if="error" class="error">
          {{ error }}
        </div>
      </div>
    </div>

    <!-- Cart Summary -->
    <div class="cart-section">
      <h3>Cart Summary</h3>
      <p>Items: {{ cartItems.length }}</p>
      <p>Total: ${{ calculateTotal() }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'

// ============================================
// PROBLEM 1: IMPLICIT COUPLING
// ============================================
// This component directly imports and uses a global store
// It has no idea what other components might depend on this data
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// ============================================
// PROBLEM 2: TYPE SAFETY VIOLATIONS
// ============================================
// Using 'any' types and loose interfaces
// No runtime validation of API responses

interface User {
  id?: number
  name?: string
  email?: string
  isActive?: boolean
  balance?: number
  [key: string]: any  // ❌ PROBLEM: Allows any properties
}

interface Purchase {
  id?: number
  item?: string
  amount?: number
  date?: string
  [key: string]: any  // ❌ PROBLEM: No strict typing
}

// ============================================
// PROBLEM 3: LOGIC POLLUTION
// ============================================
// Business logic mixed directly in component
// API calls, data transformation, validation all here

const user = ref<User | null>(null)
const purchases = ref<Purchase[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const cartItems = ref<any[]>([])  // ❌ PROBLEM: Using 'any'
const itemPrice = ref(99.99)

// Computed that depends on global store (implicit coupling)
const canPurchase = computed(() => {
  // ❌ PROBLEM: Direct access to store state
  // ❌ PROBLEM: No null checks
  return user.value && user.value.balance >= itemPrice.value && userStore.isLoggedIn
})

// ============================================
// PROBLEM 4: NO RUNTIME VALIDATION
// ============================================
// Trusting API responses completely
// No schema validation

const fetchUserData = async () => {
  loading.value = true
  error.value = null
  
  try {
    // ❌ PROBLEM: No type checking on response
    // ❌ PROBLEM: No validation schema
    const response = await axios.get('/api/user')
    
    // ❌ PROBLEM: Blindly assigning response data
    user.value = response.data
    
    // ❌ PROBLEM: Assuming structure exists
    if (user.value && user.value.id) {
      await fetchPurchases(user.value.id)
    }
    
    // ❌ PROBLEM: Also updating global store directly
    userStore.setUser(response.data)
    
  } catch (err: any) {  // ❌ PROBLEM: Using 'any' for error
    error.value = err.message || 'Failed to load user'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const fetchPurchases = async (userId: number) => {
  try {
    // ❌ PROBLEM: No validation
    const response = await axios.get(`/api/users/${userId}/purchases`)
    
    // ❌ PROBLEM: Assuming array structure
    purchases.value = response.data || []
    
  } catch (err: any) {
    console.error('Failed to fetch purchases:', err)
    // ❌ PROBLEM: Silent failure, no error handling
  }
}

// ============================================
// PROBLEM 5: BUSINESS LOGIC IN COMPONENT
// ============================================
// Purchase logic should be in a service/composable

const handlePurchase = async () => {
  if (!user.value || !canPurchase.value) {
    error.value = 'Cannot complete purchase'
    return
  }
  
  try {
    // ❌ PROBLEM: Direct API call in component
    const response = await axios.post('/api/purchases', {
      userId: user.value.id,
      item: 'Premium Item',
      amount: itemPrice.value
    })
    
    // ❌ PROBLEM: Mutating state directly
    if (user.value.balance !== undefined) {
      user.value.balance -= itemPrice.value
    }
    
    // ❌ PROBLEM: Also updating store
    userStore.updateBalance(user.value.balance)
    
    // ❌ PROBLEM: Adding to local array without validation
    purchases.value.push(response.data)
    
    // ❌ PROBLEM: Side effect - updating cart
    cartItems.value = []
    
    alert('Purchase successful!')  // ❌ PROBLEM: Using alert
    
  } catch (err: any) {
    error.value = 'Purchase failed: ' + (err.message || 'Unknown error')
  }
}

const updateUserStatus = async () => {
  if (!user.value) return
  
  try {
    // ❌ PROBLEM: Mutating state before API call
    user.value.isActive = !user.value.isActive
    
    // ❌ PROBLEM: No rollback on failure
    await axios.patch(`/api/users/${user.value.id}`, {
      isActive: user.value.isActive
    })
    
    // ❌ PROBLEM: Also updating store
    userStore.setUser(user.value)
    
  } catch (err: any) {
    // ❌ PROBLEM: State is already mutated, no rollback
    error.value = 'Failed to update status'
  }
}

const refreshUserData = () => {
  fetchUserData()
}

// ============================================
// PROBLEM 6: UTILITY FUNCTIONS IN COMPONENT
// ============================================
// Should be extracted to utilities

const formatDate = (date: any) => {  // ❌ PROBLEM: 'any' type
  if (!date) return 'Unknown'
  
  // ❌ PROBLEM: No validation of date format
  try {
    return new Date(date).toLocaleDateString()
  } catch {
    return 'Invalid Date'
  }
}

const calculateTotal = () => {
  // ❌ PROBLEM: Logic that should be in a composable
  let total = 0
  for (let i = 0; i < cartItems.value.length; i++) {
    total += cartItems.value[i].price || 0  // ❌ PROBLEM: No type safety
  }
  return total.toFixed(2)
}

// ============================================
// PROBLEM 7: WATCHERS WITH SIDE EFFECTS
// ============================================
// Watchers triggering API calls

watch(() => user.value?.id, (newId) => {
  if (newId) {
    fetchPurchases(newId)
  }
}, { immediate: true })

// ============================================
// LIFECYCLE
// ============================================

onMounted(() => {
  // ❌ PROBLEM: Assuming store is initialized
  if (userStore.isLoggedIn) {
    fetchUserData()
  } else {
    error.value = 'User not logged in'
  }
})
</script>

<style scoped>
.checkout-container {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.user-section {
  margin-bottom: 2rem;
}

.loading {
  color: #666;
}

.error {
  color: red;
  padding: 1rem;
  background: #fee;
  border-radius: 4px;
}

.actions {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
}

.actions button {
  padding: 0.5rem 1rem;
  cursor: pointer;
}

.actions button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.purchases {
  margin-top: 2rem;
}

.purchases ul {
  list-style: none;
  padding: 0;
}

.purchases li {
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}
</style>
