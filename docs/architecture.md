# Architecture

## Roles

| Layer | Responsibility | Example |
|---|---|---|
| Control plane | Approvals, Stripe, routing, final writes | `src/governance`, `src/payments` |
| Worker plane | Proposal-only specialized execution | `src/workers` |
| Model plane | Route selection and model metadata | `src/models` |
| Research plane | Source manifests and attribution | `src/research` |
| Security plane | NemoClaw/OpenShell policies and sandbox boundary | `docs/guardrails.md` |

## Control Plane / Worker Plane

The control plane owns anything that can mutate money, customers, production config, or public state.

Workers do not receive secrets and do not perform production mutations. Workers generate artifacts such as:

```json
{
  "task_type": "sourcing_scoring",
  "worker": "gpu_reasoning_worker",
  "production_effect": "none",
  "approval_required": false,
  "artifact_type": "proposal"
}
```

## Approval Lifecycle

```text
candidate signal
  -> proposal artifact
  -> policy evaluation
  -> approval request
  -> operator approve / deny
  -> execution on control plane
  -> audit event
```

## Payment Lifecycle

Stripe state changes must be webhook-first:

```text
proposal
  -> test listing
  -> checkout session
  -> webhook verified
  -> paid/sold state update
  -> fulfillment/reporting
```

Never mark a sale complete from a client redirect alone.

## NemoClaw Boundary

NemoClaw/OpenShell is the hardening layer for agent execution:

- host-managed provider credentials
- sandbox receives inference proxy path, not raw provider keys
- policy-scoped network and filesystem
- no Stripe secrets in sandbox
- no production mutation without operator approval

