# The Challenge: Refactor the God Component

## What's Wrong?

The `UserCheckout.vue` component demonstrates every anti-pattern we fight against at Arcanum:

### 1. Implicit Coupling
- Component directly imports and uses `useUserStore`
- No abstraction layer between UI and state management
- Other components can't reuse this logic

### 2. Type Safety Violations
- Using `any` types throughout
- No runtime validation of API responses
- TypeScript compiler can't catch runtime errors

### 3. Logic Pollution
- Business logic (purchase flow, balance calculation) mixed with UI
- API calls directly in component
- Data transformation in component methods

### 4. No Runtime Validation
- Trusting API responses completely
- No Zod schemas to validate data at boundaries
- Silent failures when data structure changes

### 5. Fat Component
- 500+ lines in a single file
- Multiple responsibilities
- Hard to test, hard to maintain

## Your Mission

Refactor this component to demonstrate:

### ✅ Decoupling
Extract business logic into a **Composable** (`useUserCheckout.ts` or similar) that:
- Handles all API calls
- Manages state
- Can be tested independently
- Can be reused in other components

### ✅ Security
Implement **Zod schemas** at the network boundary:
- Validate `/api/user` response
- Validate `/api/users/:id/purchases` response
- Validate purchase creation response
- Fail gracefully when validation fails

### ✅ Verification
Write **one meaningful Unit Test** using Vitest:
- Test the extracted Composable logic
- Test business rules (e.g., "can purchase" calculation)
- **NOT** testing UI rendering
- **NOT** testing Vue component mounting

### ✅ Strictness
- Remove all `any` types
- Use explicit types everywhere
- No implicit `ref()` calls
- Strict TypeScript mode enabled

## Example Structure

After refactoring, your code should look something like:

```
src/
├── components/
│   └── UserCheckout.vue          # Thin UI layer only
├── composables/
│   └── useUserCheckout.ts        # Business logic
├── services/
│   └── userService.ts            # API calls
├── schemas/
│   └── userSchemas.ts            # Zod validation
└── stores/
    └── userStore.ts              # Refactored store (if needed)
```

## Evaluation

We're looking for:
- **Architectural decisions** - Why did you structure it this way?
- **Type safety** - Can the code handle bad API responses?
- **Testability** - Can logic be tested without mounting components?
- **Separation of concerns** - Is UI separate from business logic?

## Submission

1. Fork this repository
2. Refactor according to requirements
3. Add your test file
4. Update README with your architectural decisions
5. Submit via [arcanumvue.com/join](https://arcanumvue.com/join)

Good luck. Prove you understand governance.
