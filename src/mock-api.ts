// Mock API responses for testing
// This simulates an API that sometimes returns unexpected data

export const mockUserResponse = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  isActive: true,
  balance: 150.00,
  // Sometimes includes extra fields
  metadata: {
    lastLogin: '2025-01-15'
  }
}

export const mockPurchasesResponse = [
  {
    id: 1,
    item: 'Premium Subscription',
    amount: 99.99,
    date: '2025-01-10T10:00:00Z'
  },
  {
    id: 2,
    item: 'Add-on Feature',
    amount: 29.99,
    date: '2025-01-12T14:30:00Z'
  }
]

// Simulate API that might return bad data
export const mockBadUserResponse = {
  // Missing required fields
  id: '1',  // String instead of number
  name: null,  // Null value
  // Missing email
  isActive: 'true',  // String instead of boolean
  balance: '150.00'  // String instead of number
}
