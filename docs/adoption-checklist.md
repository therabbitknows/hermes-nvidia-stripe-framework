# Adoption Checklist

Use this checklist before adapting the framework to a real business.

## Required Decisions

- What actions are read-only?
- What actions create proposals?
- What actions require approval?
- What actions are forbidden?
- Which host owns payment secrets?
- Which host runs sandboxed agent work?
- Which public surfaces are safe to expose?

## Payment Readiness

- test-mode keys only during development
- webhook signature verification
- duplicate listing prevention
- idempotency keys
- sold/paid state transitions
- failed/expired state transitions
- refund/manual review path

## Model Readiness

- route health checks
- benchmark freshness
- model cost/latency visibility
- fallback policy
- no silent OCR/provider swaps
- promotion requires approval

## Deployment Readiness

- no secrets in public bundle
- no private artifacts in deploy source
- staging noindex headers
- production domain approval
- rollback plan

