# Hermes NVIDIA Stripe Framework

Governed autonomy for real business operations.

This repo is the reusable framework extracted from the OddCor hackathon build. It is intentionally not a store repo and contains no inventory, customer data, payment secrets, worker artifacts, or private operator state.

## What It Demonstrates

The framework shows how to compose:

- **Hermes Agent** for orchestration, skills, memory, cron, kanban, and sub-agent workflows.
- **NVIDIA / Nemotron** for model-heavy reasoning, research, OCR-adjacent evaluation, planning, and tool use.
- **NemoClaw / OpenShell** for sandboxed execution, network/filesystem policy, and provider boundary enforcement.
- **Stripe** for payment lifecycle actions with explicit mode guards and webhook-first state transitions.
- **Worker specialization** for separating control-plane decisions from GPU/CV/OCR/validation/monitor tasks.
- **Approval-first governance** for any production, payment, deployment, model-route, OCR, or inventory mutation.

## Core Idea

Most businesses do not need a reckless agent with a credit card.

They need an agent operations framework that can:

1. Observe work.
2. Produce proposals.
3. Route specialized tasks.
4. Preserve audit artifacts.
5. Ask for approval.
6. Execute only within policy.
7. Report what happened.

That is the pattern in this repo.

## Architecture

```text
operator / dashboard / stream deck
            |
            v
      control plane
  approvals, payments, routing
            |
    proposal-only workers
            |
  model / research / OCR / QA lanes
            |
  NemoClaw / OpenShell policy boundary
            |
 Stripe lifecycle and audit artifacts
```

Read:

- [Authors](AUTHORS.md)
- [Hackathon Submission](SUBMISSION.md)
- [Architecture](docs/architecture.md)
- [Guardrails](docs/guardrails.md)
- [Hackathon Demo Script](docs/hackathon-demo.md)
- [Adoption Checklist](docs/adoption-checklist.md)

## Quick Start

```bash
npm test
node src/workers/worker-routing.js status
node src/workers/worker-routing.js recommend sourcing_scoring
node src/governance/approval-queue.js demo
node src/payments/stripe-mode-guard.js
```

## What This Repo Does Not Include

- No live Stripe keys.
- No product inventory.
- No customer records.
- No browser automation for third-party purchases.
- No private Discord IDs or tokens.
- No local worker hostnames from the original business.
- No `.env.local`, `.oddcor-private`, ledgers, Vercel generated bundles, or private artifacts.

## Hackathon Positioning

This is an enterprise-style framework built from a real small-business operations need: pricing, listing, approvals, promotion, and payment lifecycle are too manual to keep current. The interesting part is not unchecked autonomy. It is governed autonomy with enterprise controls: separation of duties, audit artifacts, approvals, model governance, sandboxing, and payment boundaries.

## Builder

Built by Ricardo "TheRabbit", owner/operator of OddCor Collectibles.

- X: [@rabbitknows](https://x.com/rabbitknows)
- GitHub: [therabbitknows](https://github.com/therabbitknows)
