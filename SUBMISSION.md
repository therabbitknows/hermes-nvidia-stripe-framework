# Hackathon Submission

## Project Title

OddCor Agent Operations Framework

## Builder

Ricardo "TheRabbit"  
X: [@rabbitknows](https://x.com/rabbitknows)  
GitHub: [therabbitknows](https://github.com/therabbitknows)

## Submission Links

- X post: <https://x.com/rabbitknows/status/2072226218179748131?s=20>
- Framework repo: <https://github.com/therabbitknows/hermes-nvidia-stripe-framework>
- Applied case study storefront: <https://oddcor-collectibles.vercel.app>
- Live store implementation repo: <https://github.com/therabbitknows/oddcor-collectibles>

## Summary

OddCor Collectibles already existed as a collector-run business. The hackathon build created the agent-assisted operating framework around it.

The framework demonstrates governed autonomy for real business operations:

- Hermes Agent coordinates tasks, recommendations, and approvals.
- NVIDIA Nemotron supports reasoning-heavy work.
- NemoClaw/OpenShell defines sandboxed worker lanes.
- Stripe handles checkout and payment lifecycle.
- The operator controls what actually goes live.

## Problem

Idle inventory is expensive for a small collectibles business. Scanning, pricing, approving, listing, selling, and fulfilling inventory all take time. The system was built to help catch selling windows without giving agents blind financial authority.

## What The Demo Shows

- Public storefront with only approved listings.
- Protected operator console.
- Agent pricing recommendations.
- Operator challenge/hold/list workflow.
- Live Stripe Checkout for low-risk listings.
- Sandboxed worker-lane architecture for research, validation, and proposals.

## Safety Position

This is not an agent running loose with money.

The framework separates:

- proposal generation from execution
- worker artifacts from production state
- payment processing from model reasoning
- public storefront from operator controls
- live checkout from private inventory and customer data

Agents propose. The operator controls what goes live.

## Repository Scope

This repository is intentionally framework-only. It does not include:

- live Stripe keys
- customer records
- private inventory data
- local machine hostnames
- private Discord IDs
- worker artifacts
- store ledgers
- `.env.local` files

The live OddCor store repo is linked only as the applied case study.
