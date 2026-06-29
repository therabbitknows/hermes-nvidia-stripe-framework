# Guardrails

## Non-Negotiables

Do not:

- put live Stripe keys in a sandbox or worker
- let a worker approve its own proposal
- deploy the operator dashboard publicly
- mutate production inventory from worker hosts
- run unattended third-party purchase automation
- bypass paywalls, MFA, rate limits, or platform terms
- expose provider API keys in logs, artifacts, Stream Deck configs, Discord, or browser bundles

## Allowed By Default

- read-only research
- proposal-only artifacts
- test-mode Stripe actions
- local-only dashboard
- model benchmark runs
- worker smoke checks
- approval queue creation

## Approval Required

- live Stripe mode
- production domain/DNS changes
- model route promotion
- OCR hot-path changes
- provider credential changes
- paid purchase/spend action
- public deploy promotion
- inventory mutation

## Environment Boundary

`.env.example` may include key names only.

Local files such as `.env.local` must stay ignored and must never be copied into:

- GitHub
- Vercel
- Cloudflare Pages public bundle
- Discord
- Stream Deck settings
- worker artifacts
- screenshots

