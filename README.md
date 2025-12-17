# The "God Component" Refactor Challenge

## The Problem

We have created a purposefully broken Vue 3 component. It suffers from:

- **Implicit Coupling**: Direct dependencies on global state
- **Logic Pollution**: Business logic mixed with UI code
- **Type Safety Violations**: Loose types and `any` usage
- **No Runtime Validation**: Trusting API responses blindly
- **Fat Component**: Everything in one 500+ line file

## Your Task

**Do not "fix the bugs."** Your task is to **architect a solution** that demonstrates:

1. **Decoupling**: Extract business logic into a testable Composable
2. **Security**: Implement a Zod Schema at the network boundary
3. **Verification**: Write one meaningful Unit Test (Vitest) that tests logic, not UI
4. **Strictness**: No `any`. No implicit `refs`.

## Getting Started

```bash
npm install
npm run dev
```

## Submission

1. Fork this repository
2. Refactor the component according to the requirements
3. Submit your solution URL via the [application form](https://arcanumvue.com/join)

## Evaluation Criteria

We review:
- **Architectural decisions**, not just working code
- **Type safety** at runtime boundaries
- **Testability** of extracted logic
- **Separation of concerns**

Good luck. Prove you understand governance.
