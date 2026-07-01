# Hackathon Demo Script

## One-Liner

A governed autonomous operations framework that lets Hermes agents run business workflows with NVIDIA/Nemotron reasoning and Stripe payments, while NemoClaw/OpenShell and approval gates keep the system safe.

## Problem

Small businesses miss revenue windows because pricing, listing, research, payment follow-up, and reporting are too manual.

The goal is not to make an agent spend freely. The goal is to make the agent useful enough to operate continuously while still respecting enterprise controls.

## Demo Flow

1. Show a business signal: stale item, customer inquiry, pricing event, or market opportunity.
2. Hermes creates a task and routes it to a specialized worker.
3. NVIDIA/Nemotron lane produces a recommendation.
4. Worker writes an audit artifact with `production_effect: none`.
5. Approval queue shows the proposed action.
6. Operator approves.
7. Stripe action creates a test or explicitly approved live payment/listing flow.
8. Webhook-first lifecycle updates the ledger.
9. Report summarizes cost, action, result, and next recommendation.

## What Makes It Enterprise

- separation of duties
- proposal-first execution
- explicit payment boundaries
- model governance and route health
- audit artifacts
- sandbox-ready security
- reproducible deploy guardrails
